import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Phone } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Logo3 } from '../../asset';
import adminAuthService from '../../services/firebase/adminAuthService';
import { toast } from '../../components/ui/toaster';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [targetPhone, setTargetPhone] = useState<string | null>(null);



  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const normalizedPhone = phone.replace(/\D/g, '');
    if (normalizedPhone.length !== 10) {
      setErrorMessage('Please enter one of the authorized 10-digit WhatsApp numbers.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await adminAuthService.requestLoginOtp(normalizedPhone);
      if (result.success) {
        setStatusMessage(result.message);
        setTargetPhone(result.phone);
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
      const result = await adminAuthService.verifyLoginOtp(phone, trimmedOtp);
      if (result.success) {
        setStatusMessage(result.message);
        toast.success('Admin Authenticated', result.message);
        navigate('/admin/dashboard');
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#144796]/10 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src={Logo3}
            alt="Clublympics"
            className="w-20 h-20 mx-auto rounded-xl mb-4"
          />
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Admin Login
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Clublympics Super Admin Panel
          </p>
        </div>

      

        {/* Login Card */}
        <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
          <CardContent className="p-8">
            {statusMessage && (
              <p className="mb-4 text-sm text-[#144796] text-center font-medium">{statusMessage}</p>
            )}
            {errorMessage && (
              <p className="mb-4 text-sm text-red-500 text-center font-medium">{errorMessage}</p>
            )}

            {step === 'phone' ? (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Authorized WhatsApp Number
                  </label>
                  <p className="text-xs text-gray-500 mb-2">
                    Only registered admin numbers can log in. Enter one of the authorized 10-digit
                    WhatsApp numbers.
                  </p>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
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
                      className="pl-12"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-black text-white rounded-[20px] h-12 hover:bg-black/90 font-medium text-base tracking-[-0.28px]"
                >
                  {isLoading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Enter OTP
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      required
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="Enter 6-digit OTP"
                      className="pl-12 text-center tracking-widest text-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    OTP sent to WhatsApp number ending with {targetPhone?.slice(-4)}.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setStep('phone');
                      setOtp('');
                      setStatusMessage(null);
                      setErrorMessage(null);
                    }}
                    className="flex-1 rounded-[20px] h-12 border border-solid border-[#144796] text-[#144796] hover:bg-[#144796]/10 font-medium"
                  >
                    Change Number
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-black text-white rounded-[20px] h-12 hover:bg-black/90 font-medium text-base tracking-[-0.28px]"
                  >
                    {isLoading ? 'Verifying...' : 'Login to Admin Panel'}
                  </Button>
                </div>
              </form>
            )}

          
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="font-medium text-black text-sm tracking-[-0.24px] opacity-60 hover:opacity-100 transition-opacity"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
