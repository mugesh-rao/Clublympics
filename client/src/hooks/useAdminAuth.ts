import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import authService, { AdminUser } from '../services/firebase/authService';

export interface UseAdminAuthReturn {
  user: AdminUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  loginWithWhatsApp: (phoneNumber: string, code: string) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  sendOTP: (phoneNumber: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates: Partial<AdminUser>) => Promise<void>;
}

export const useAdminAuth = (): UseAdminAuthReturn => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Initialize auth state
  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((authUser) => {
      setUser(authUser);
      setIsLoading(false);
    });

    // Check current user on mount
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }

    return unsubscribe;
  }, []);

  const loginWithWhatsApp = useCallback(async (phoneNumber: string, code: string) => {
    setIsLoading(true);
    try {
      const result = await authService.verifyWhatsAppOTP(phoneNumber, code);
      if (result.success && result.user) {
        setUser(result.user);
        navigate('/admin/dashboard');
      } else {
        alert(result.message || 'Login failed');
      }
    } catch (error: any) {
      alert(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const result = await authService.signInWithEmail(email, password);
      if (result.success && result.user) {
        setUser(result.user);
        navigate('/admin/dashboard');
      } else {
        alert(result.message || 'Login failed');
      }
    } catch (error: any) {
      alert(error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await authService.signOut();
      setUser(null);
      navigate('/admin/login');
    } catch (error: any) {
      alert(error.message || 'Logout failed');
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const sendOTP = useCallback(async (phoneNumber: string) => {
    setIsLoading(true);
    try {
      const result = await authService.sendWhatsAppOTP(phoneNumber);
      if (result.success) {
        alert('OTP sent successfully!');
      } else {
        alert(result.message || 'Failed to send OTP');
      }
    } catch (error: any) {
      alert(error.message || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setIsLoading(true);
    try {
      const result = await authService.resetPassword(email);
      alert(result.message || 'Password reset process completed');
    } catch (error: any) {
      alert(error.message || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (updates: Partial<AdminUser>) => {
    setIsLoading(true);
    try {
      const result = await authService.updateProfile(updates);
      if (result.success) {
        alert('Profile updated successfully!');
      } else {
        alert(result.message || 'Failed to update profile');
      }
    } catch (error: any) {
      alert(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: user !== null,
    loginWithWhatsApp,
    loginWithEmail,
    logout,
    sendOTP,
    resetPassword,
    updateProfile
  };
};

export default useAdminAuth;