import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Select } from '../../components/ui/select';
import { Logo3 } from '../../asset';
import athleteAuthService from '../../services/firebase/athleteAuthService';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../../components/ui/toaster';

const Signup = () => {
  const navigate = useNavigate();
  const { setAthlete } = useAuth();
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    gender: '',
  });
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedPhone = formData.phone.replace(/\D/g, "");

    if (!formData.name || !formData.email || !trimmedPhone || !formData.city || !formData.gender) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    if (trimmedPhone.length !== 10) {
      setErrorMessage('Please enter a 10-digit WhatsApp number.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await athleteAuthService.requestSignupOtp({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: trimmedPhone,
        city: formData.city,
        gender: formData.gender,
      });

      if (result.success) {
        setStatusMessage(result.message);
        toast.success('OTP Sent', result.message);
        setStep('otp');
      } else {
        setErrorMessage(result.message);
        toast.error('Failed to send OTP', result.message);
      }
    } catch (error: any) {
      const message = error?.message || 'Failed to send OTP. Please try again.';
      setErrorMessage(message);
      toast.error('Failed to send OTP', message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyAndCreate = async (e: React.FormEvent) => {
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
      const result = await athleteAuthService.verifySignupOtp(
        formData.email.trim().toLowerCase(),
        trimmedOtp,
      );

      if (result.success && result.athlete) {
        setStatusMessage(result.message);
        setAthlete(result.athlete);
        toast.success('Welcome to Clublympics!', result.message);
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
            CREATE ACCOUNT
          </h1>
          <p className="font-medium text-gray-300 text-base tracking-wide opacity-70">
            Join Clublympics community
          </p>
        </div>

        {/* Premium Signup Card */}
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
            {step === 'details' ? (
              <form onSubmit={handleSendOTP} className="space-y-5">
                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <User className="w-5 h-5" />
                    </div>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter your name"
                      className="pl-12 h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="Enter your email"
                      className="pl-12 h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    WhatsApp Number *
                  </label>
                  <p className="text-xs text-gray-400 mb-2">
                    WhatsApp number only — 10 digits. We’ll send the OTP here.
                  </p>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <Input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setFormData({ ...formData, phone: digitsOnly });
                      }}
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="10-digit WhatsApp number"
                      className="pl-12 h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    City *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <Select
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="pl-12 h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400"
                    >
                      <option value="">Select your city</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Bangalore">Bangalore</option>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-white text-sm tracking-wide mb-2">
                    Gender *
                  </label>
                  <Select
                    required
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400"
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </Select>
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
              <form onSubmit={handleVerifyAndCreate} className="space-y-6">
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
                      className="pl-12 h-12 rounded-2xl border-2 border-orange-400 bg-black text-white focus:border-orange-400 tracking-widest text-center text-lg"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    OTP sent to WhatsApp number ending with {formData.phone.slice(-4)}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep('details')}
                    className="flex-1 rounded-2xl h-12 border-2 border-orange-400 text-orange-400 hover:bg-orange-400/10 font-black"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-orange-400 text-black rounded-2xl h-12 hover:bg-orange-500 font-black transition-all hover:scale-[1.02]"
                  >
                    {isLoading ? 'Creating...' : 'Create Account'}
                  </Button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="font-medium text-gray-300 text-sm tracking-wide opacity-70">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/auth/login')}
                  className="text-orange-400 font-black hover:underline"
                >
                  Login
                </button>
              </p>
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

export default Signup;
