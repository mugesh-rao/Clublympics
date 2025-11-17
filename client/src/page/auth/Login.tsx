import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Lock } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Logo3 } from '../../asset';
import athleteAuthService from '../../services/firebase/athleteAuthService';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../../components/ui/toaster';

const Login = () => {
  const navigate = useNavigate();
  const { setAthlete } = useAuth();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [targetPhone, setTargetPhone] = useState<string | null>(null);
  const [targetEmail, setTargetEmail] = useState<string | null>(null);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const normalizedPhone = phone.replace(/\D/g, '');
    if (normalizedPhone.length !== 10) {
      setErrorMessage('Please enter your registered 10-digit WhatsApp number.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await athleteAuthService.requestLoginOtp(normalizedPhone);
      if (result.success) {
        setStatusMessage(result.message);
        setTargetPhone(result.phone);
        setTargetEmail(result.email);
        setStep('otp');
        toast.info('OTP Sent', result.message);
      } else {
        setErrorMessage(result.message);
        toast.error('Access Denied', result.message);
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to send OTP. Please try again.';
      setErrorMessage(message);
      toast.error('Failed to send OTP', message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedOtp = otp.trim();
    if (trimmedOtp.length !== 6) {
      setErrorMessage('Please enter the 6-digit OTP.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await athleteAuthService.verifyLoginOtp(
        phone,
        trimmedOtp,
      );

      if (result.success && result.athlete) {
        setStatusMessage(result.message);
        setAthlete(result.athlete);
        toast.success('Athlete Authenticated', result.message);
        navigate('/athlete/dashboard');
      } else {
        setErrorMessage(result.message);
        toast.error('Verification Failed', result.message);
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to verify OTP. Please try again.';
      setErrorMessage(message);
      toast.error('Verification Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const result = await athleteAuthService.loginWithGoogle();
      if (result.success && result.athlete) {
        setAthlete(result.athlete);
        toast.success('Login Successful', 'Logged in with Google');
        navigate('/athlete/dashboard');
      } else {
        toast.error('Login Failed', result.message);
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to login with Google';
      toast.error('Login Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-md">
        {/* Premium Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-2xl border border-orange-400 flex items-center justify-center mb-4">
            <img
              src={Logo3}
              alt="Clublympics"
              className="w-12 h-12"
            />
          </div>
          <h1 className="font-black text-white text-2xl md:text-3xl tracking-tight mb-2">
            ATHLETE LOGIN
          </h1>
          <p className="font-medium text-gray-300 text-base tracking-wide opacity-70">
            Access your athlete dashboard
          </p>
        </div>

        {/* Premium Login Card */}
        <Card className="bg-black border border-orange-400 rounded-3xl">
          <CardContent className="p-8">
            {statusMessage && (
              <p className="mb-4 text-sm text-orange-300 text-center font-medium">
                {statusMessage}
              </p>
            )}
            {errorMessage && (
              <p className="mb-4 text-sm text-red-400 text-center font-medium">
                {errorMessage}
              </p>
            )}
            {step === 'phone' ? (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    WhatsApp Number
                  </label>
                  <p className="text-xs text-gray-400">
                    Enter the 10-digit WhatsApp number linked to your Clublympics account.
                  </p>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <Input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digitsOnly);
                      }}
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="10-digit WhatsApp number"
                      className="pl-12 h-12 rounded-2xl border border-orange-400 bg-black text-white focus:border-orange-400"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-orange-400 text-black rounded-2xl h-12 hover:bg-orange-500 font-black text-base tracking-wide transition-all hover:scale-[1.02]"
                >
                  {isLoading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    Enter OTP
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <Input
                      type="text"
                      required
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="pl-12 h-12 rounded-2xl border border-orange-400 bg-black text-white focus:border-orange-400 tracking-widest text-center text-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    OTP sent to WhatsApp number ending with {targetPhone?.slice(-4)}
                  </p>
                  {targetEmail && (
                    <p className="text-xs text-gray-500 text-center mt-1">
                      Linked email: {targetEmail}
                    </p>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep('phone')}
                    className="flex-1 rounded-2xl h-12 border-2 border-orange-400 text-orange-400 hover:bg-orange-400/10 font-black"
                  >
                    Change Number
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-orange-400 text-black rounded-2xl h-12 hover:bg-orange-500 font-black transition-all hover:scale-[1.02]"
                  >
                    {isLoading ? 'Verifying...' : 'Login'}
                  </Button>
                </div>
              </form>
            )}

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-black text-gray-400">OR</span>
              </div>
            </div>

            {/* Google Login Button */}
            <Button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full bg-white text-black rounded-2xl h-12 hover:bg-gray-100 font-bold text-base tracking-wide transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>

            <div className="mt-6 text-center">
              <p className="font-medium text-gray-300 text-sm tracking-wide opacity-70">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/auth/signup')}
                  className="text-orange-400 font-black hover:underline"
                >
                  Sign Up
                </button>
              </p>
            </div>

            <div className="mt-4 text-center">
              <button
                onClick={() => navigate('/')}
                className="font-medium text-gray-300 text-sm tracking-wide opacity-70 hover:opacity-100"
              >
                Continue as Guest
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="font-medium text-gray-300 text-sm tracking-wide opacity-70 hover:opacity-100 transition-opacity"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
