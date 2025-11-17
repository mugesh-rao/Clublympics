import { doc, getDoc } from "firebase/firestore";
import { db } from "./config";
import { sendMessage } from "../../lib/whatsapp";
import { delay,  } from "../../lib/queue";

const SETTINGS_COLLECTION = "settings";
const ADMIN_DOC_ID = "admins";
const OTP_LENGTH = 6;
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const RESEND_INTERVAL_MS = 5000;

interface AdminOtp {
  code: string;
  phone: string;
  expiresAt: number;
  lastSentAt: number;
}

interface RequestOtpSuccess {
  success: true;
  message: string;
  phone: string;
}

interface RequestOtpFailure {
  success: false;
  message: string;
}

export type RequestOtpResult = RequestOtpSuccess | RequestOtpFailure;

interface VerifyOtpSuccess {
  success: true;
  message: string;
  phone: string;
}

interface VerifyOtpFailure {
  success: false;
  message: string;
}

export type VerifyOtpResult = VerifyOtpSuccess | VerifyOtpFailure;

const sessionKey = (key: string) => `clublympics/admin/${key}`;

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

const otpStore = new Map<string, AdminOtp>();

const normalizePhone = (phone: string): string => phone.replace(/\D/g, "");

const getOtpStoreKey = (phone: string) => `otp:${phone}`;

const generateOtp = () =>
  Array.from({ length: OTP_LENGTH }, () => Math.floor(Math.random() * 10)).join("");

const loadOtp = (key: string): AdminOtp | null => {
  const existing = otpStore.get(key);
  if (existing) return existing;

  const raw = sessionGet(sessionKey(key));
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as AdminOtp;
    otpStore.set(key, parsed);
    return parsed;
  } catch (error) {
    console.error("Failed to parse admin OTP", error);
    sessionRemove(sessionKey(key));
    return null;
  }
};

const persistOtp = (key: string, otp: AdminOtp) => {
  otpStore.set(key, otp);
  sessionSet(sessionKey(key), JSON.stringify(otp));
};

const removeOtp = (key: string) => {
  otpStore.delete(key);
  sessionRemove(sessionKey(key));
};

const ensureResendInterval = async (otp: AdminOtp | null) => {
  if (!otp) return;
  const elapsed = Date.now() - otp.lastSentAt;
  if (elapsed < RESEND_INTERVAL_MS) {
    await delay(RESEND_INTERVAL_MS - elapsed);
  }
};

const sendOtpMessage = async (phone: string, code: string) => {
  const text = `Clublympics admin verification code: ${code}. It expires in 5 minutes.`;
  await sendMessage(phone, text, { retryAttempts: 1, retryDelayMs: RESEND_INTERVAL_MS });
};

const validateOtp = (
  pending: AdminOtp | null,
  code: string,
  key: string,
): { valid: true } | { valid: false; reason: string } => {
  if (!pending) {
    return { valid: false, reason: "No OTP request found for this number." };
  }

  if (Date.now() > pending.expiresAt) {
    removeOtp(key);
    return { valid: false, reason: "OTP expired. Please request a new code." };
  }

  if (pending.code !== code.trim()) {
    return { valid: false, reason: "Invalid OTP code. Please try again." };
  }

  return { valid: true };
};

const mapSnapshotToAllowedNumbers = (snapshot: any): string[] => {
  if (!snapshot.exists()) return [];
  const data = snapshot.data();
  const numbers: string[] = Array.isArray(data?.allowedNumbers) ? data.allowedNumbers : [];
  return numbers.map((num) => normalizePhone(String(num)));
};

export const adminAuthService = {
  async getAllowedNumbers(): Promise<string[]> {
    const snapshot = await getDoc(doc(db, SETTINGS_COLLECTION, ADMIN_DOC_ID));
    return mapSnapshotToAllowedNumbers(snapshot);
  },

  async requestLoginOtp(phone: string): Promise<RequestOtpResult> {
    const normalizedPhone = normalizePhone(phone);
    if (normalizedPhone.length !== 10) {
      return { success: false, message: "Please enter a valid 10-digit WhatsApp number." };
    }

    const allowedNumbers = await this.getAllowedNumbers();
    if (!allowedNumbers.includes(normalizedPhone)) {
      return {
        success: false,
        message: "This number is not authorized for admin access.",
      };
    }

    const key = getOtpStoreKey(normalizedPhone);
    const existingOtp = loadOtp(key);
    await ensureResendInterval(existingOtp);

    const code = generateOtp();
    const otpRecord: AdminOtp = {
      code,
      phone: normalizedPhone,
      expiresAt: Date.now() + OTP_TTL_MS,
      lastSentAt: Date.now(),
    };

    await sendOtpMessage(normalizedPhone, code);
    persistOtp(key, otpRecord);

    return {
      success: true,
      phone: normalizedPhone,
      message: `OTP sent to WhatsApp number ending with ${normalizedPhone.slice(-4)}`,
    };
  },

  async verifyLoginOtp(phone: string, code: string): Promise<VerifyOtpResult> {
    const normalizedPhone = normalizePhone(phone);
    const key = getOtpStoreKey(normalizedPhone);
    const pending = loadOtp(key);
    const validation = validateOtp(pending, code, key);

    if (!validation.valid) {
      return { success: false, message: validation.reason };
    }

    const allowedNumbers = await this.getAllowedNumbers();
    if (!allowedNumbers.includes(normalizedPhone)) {
      removeOtp(key);
      return { success: false, message: "This number is not authorized for admin access." };
    }

    removeOtp(key);
    sessionSet("clublympics/admin", normalizedPhone);

    return {
      success: true,
      phone: normalizedPhone,
      message: "Admin login successful!",
    };
  },

  signOut() {
    sessionRemove("clublympics/admin");
  },

  getCurrentAdmin(): string | null {
    return sessionGet("clublympics/admin");
  },
};

export default adminAuthService;

