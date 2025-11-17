import { athleteService, AthleteProfile } from "./athleteService";
import { sendMessage } from "../../lib/whatsapp";
import { delay } from "../../lib/queue";

const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RESEND_INTERVAL_MS = 5000;

type OtpContext = "signup" | "login";

interface PendingOtp {
  code: string;
  email: string;
  phone: string;
  expiresAt: number;
  lastSentAt: number;
  context: OtpContext;
  payload?: SignupPayload;
}

interface SignupPayload extends Omit<AthleteProfile, "id" | "createdAt" | "updatedAt"> {}

const sessionKey = (key: string) => `clublympics/otp/${key}`;

const hasSessionStorage = () =>
  typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";

const sessionGet = (key: string) => (hasSessionStorage() ? window.sessionStorage.getItem(key) : null);

const sessionSet = (key: string, value: string) => {
  if (hasSessionStorage()) {
    window.sessionStorage.setItem(key, value);
  }
};

const sessionRemove = (key: string) => {
  if (hasSessionStorage()) {
    window.sessionStorage.removeItem(key);
  }
};

const otpStore = new Map<string, PendingOtp>();

const getStoreKey = (context: OtpContext, identifier: string) =>
  `${context}:${identifier.trim().toLowerCase()}`;

const generateOtp = () =>
  Array.from({ length: OTP_LENGTH }, () => Math.floor(Math.random() * 10)).join("");

const persistOtp = (key: string, otp: PendingOtp) => {
  otpStore.set(key, otp);
  sessionSet(sessionKey(key), JSON.stringify(otp));
};

const removeOtp = (key: string) => {
  otpStore.delete(key);
  sessionRemove(sessionKey(key));
};

const loadOtp = (key: string): PendingOtp | null => {
  const inMemory = otpStore.get(key);
  if (inMemory) {
    return inMemory;
  }

  const raw = sessionGet(sessionKey(key));
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as PendingOtp;
    otpStore.set(key, parsed);
    return parsed;
  } catch (error) {
    console.error("Failed to parse stored OTP", error);
    sessionRemove(sessionKey(key));
    return null;
  }
};

const ensureResendInterval = async (pending: PendingOtp | null) => {
  if (!pending) return;
  const elapsed = Date.now() - pending.lastSentAt;
  if (elapsed < RESEND_INTERVAL_MS) {
    await delay(RESEND_INTERVAL_MS - elapsed);
  }
};

const sendOtpMessage = async (phone: string, code: string) => {
  const text = `*Welcome to Clublympics*

Your OTP is: *${code}* 🔒

Please enter this code to proceed. It is valid for 5 minutes.`;
  await sendMessage(phone, text, { retryAttempts: 1, retryDelayMs: RESEND_INTERVAL_MS });
};

export interface RequestSignupOtpResult {
  success: boolean;
  message: string;
}

export interface VerifyOtpSuccess {
  success: true;
  athlete: AthleteProfile;
  message: string;
}

export interface VerifyOtpFailure {
  success: false;
  message: string;
}

export type VerifyOtpResult = VerifyOtpSuccess | VerifyOtpFailure;

export interface RequestLoginOtpSuccess {
  success: true;
  message: string;
  phone: string;
  email: string;
}

export interface RequestLoginOtpFailure {
  success: false;
  message: string;
}

export type RequestLoginOtpResult = RequestLoginOtpSuccess | RequestLoginOtpFailure;

type ValidationResult =
  | { valid: true }
  | { valid: false; reason: string };

const validateOtp = (pending: PendingOtp | null, code: string): ValidationResult => {
  if (!pending) {
    return { valid: false, reason: "No OTP request found. Please request a new code." };
  }

  if (Date.now() > pending.expiresAt) {
    removeOtp(getStoreKey(pending.context, pending.email));
    return { valid: false, reason: "OTP expired. Please request a new code." };
  }

  if (pending.code !== code.trim()) {
    return { valid: false, reason: "Invalid OTP code. Please try again." };
  }

  return { valid: true };
};

export const athleteAuthService = {
  async requestSignupOtp(payload: SignupPayload): Promise<RequestSignupOtpResult> {
    const key = getStoreKey("signup", payload.email);
    const existing = loadOtp(key);
    await ensureResendInterval(existing);

    const code = generateOtp();
    const otpRecord: PendingOtp = {
      code,
      email: payload.email,
      phone: payload.phone,
      expiresAt: Date.now() + OTP_TTL_MS,
      lastSentAt: Date.now(),
      context: "signup",
      payload,
    };

    await sendOtpMessage(payload.phone, code);
    persistOtp(key, otpRecord);

    return {
      success: true,
      message: `OTP sent to WhatsApp number ending with ${payload.phone.slice(-4)}`,
    };
  },

  async verifySignupOtp(email: string, code: string): Promise<VerifyOtpResult> {
    const key = getStoreKey("signup", email);
    const pending = loadOtp(key);
    const validation = validateOtp(pending, code);

    if (!validation.valid) {
      return { success: false, message: validation.reason };
    }

    const profileData = pending?.payload;
    if (!profileData) {
      return { success: false, message: "Sign-up data missing. Please try again." };
    }

    const athlete = await athleteService.upsertAthlete(profileData);
    removeOtp(key);

    sessionSet("clublympics/athlete", JSON.stringify(athlete));

    return {
      success: true,
      athlete,
      message: "Account created successfully!",
    };
  },

  async requestLoginOtp(phone: string): Promise<RequestLoginOtpResult> {
    const normalizedPhone = phone.replace(/\D/g, "");
    const athlete = await athleteService.getAthleteByPhone(normalizedPhone);
    if (!athlete) {
      return { success: false, message: "No athlete found with this WhatsApp number." };
    }

    const key = getStoreKey("login", normalizedPhone);
    const existing = loadOtp(key);
    await ensureResendInterval(existing);

    const code = generateOtp();
    const otpRecord: PendingOtp = {
      code,
      email: athlete.email,
      phone: normalizedPhone,
      expiresAt: Date.now() + OTP_TTL_MS,
      lastSentAt: Date.now(),
      context: "login",
    };

    await sendOtpMessage(normalizedPhone, code);
    persistOtp(key, otpRecord);

    return {
      success: true,
      phone: normalizedPhone,
      email: athlete.email,
      message: `OTP sent to WhatsApp number ending with ${normalizedPhone.slice(-4)}`,
    };
  },

  async verifyLoginOtp(phone: string, code: string): Promise<VerifyOtpResult> {
    const normalizedPhone = phone.replace(/\D/g, "");
    const key = getStoreKey("login", normalizedPhone);
    const pending = loadOtp(key);
    const validation = validateOtp(pending, code);

    if (!validation.valid) {
      return { success: false, message: validation.reason };
    }

    const athlete = await athleteService.getAthleteByPhone(normalizedPhone);
    removeOtp(key);

    if (!athlete) {
      return { success: false, message: "Athlete profile not found. Please sign up." };
    }

    sessionSet("clublympics/athlete", JSON.stringify(athlete));

    return {
      success: true,
      athlete,
      message: "Login successful!",
    };
  },

  signOut() {
    sessionRemove("clublympics/athlete");
  },

  getCurrentAthlete(): AthleteProfile | null {
    const raw = sessionGet("clublympics/athlete");
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AthleteProfile;
    } catch {
      sessionRemove("clublympics/athlete");
      return null;
    }
  },

  async loginWithGoogle(): Promise<VerifyOtpResult> {
    try {
      // Note: Google OAuth requires Firebase configuration
      // This is a placeholder implementation
      // TODO: Configure Firebase and implement actual Google sign-in
      
      // For now, return an error message indicating setup is needed
      return {
        success: false,
        message: 'Google OAuth is not configured yet. Please use WhatsApp OTP login.'
      };
      
      /* Actual implementation (requires Firebase setup):
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if athlete exists or create new profile
      let athlete = await athleteService.getAthleteByEmail(user.email!);
      
      if (!athlete) {
        // Create new athlete profile from Google data
        athlete = await athleteService.upsertAthlete({
          name: user.displayName || 'Unknown',
          email: user.email!,
          phone: user.phoneNumber || '',
          city: 'Not Specified',
          gender: 'Not Specified',
          dateOfBirth: null,
          club: null,
          emergencyContact: null,
          registrationSource: 'Google OAuth'
        });
      }
      
      sessionSet('clublympics/athlete', JSON.stringify(athlete));
      
      return {
        success: true,
        athlete,
        message: 'Login successful with Google!'
      };
      */
    } catch (error: any) {
      console.error('Google login error:', error);
      return {
        success: false,
        message: error.message || 'Google login failed'
      };
    }
  }
};

export default athleteAuthService;

