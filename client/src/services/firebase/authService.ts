// Firebase Authentication Service with WhatsApp OTP
// This is a mock implementation that can be easily replaced with actual Firebase SDK

export interface AdminUser {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'super_admin';
  isActive: boolean;
}

export interface WhatsAppOTPRequest {
  phoneNumber: string;
  recaptchaToken?: string;
}

export interface WhatsAppOTPVerification {
  phoneNumber: string;
  code: string;
}

class FirebaseAuthService {
  private currentUser: AdminUser | null = null;
  private authStateListeners: ((user: AdminUser | null) => void)[] = [];

  // Send WhatsApp OTP via Cloud Function
  async sendWhatsAppOTP(phoneNumber: string): Promise<{ success: boolean; message: string }> {
    try {
      // Mock implementation - replace with actual Firebase Cloud Function call
      console.log('Sending WhatsApp OTP to:', phoneNumber);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock success response
      return {
        success: true,
        message: 'OTP sent successfully'
      };
    } catch (error: any) {
      console.error('Error sending WhatsApp OTP:', error);
      return {
        success: false,
        message: error.message || 'Failed to send OTP'
      };
    }
  }

  // Verify WhatsApp OTP and sign in
  async verifyWhatsAppOTP(phoneNumber: string, code: string): Promise<{ success: boolean; user?: AdminUser; message: string }> {
    try {
      console.log('Verifying WhatsApp OTP for:', phoneNumber, 'Code:', code);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock verification - in real implementation, this would call your backend
      if (code === '123456') {
        const mockUser: AdminUser = {
          uid: 'admin-123',
          email: 'admin@clublympics.com',
          displayName: 'Admin User',
          role: 'admin',
          isActive: true
        };
        
        this.currentUser = mockUser;
        this.notifyAuthStateChange(mockUser);
        
        return {
          success: true,
          user: mockUser,
          message: 'Successfully authenticated'
        };
      } else {
        return {
          success: false,
          message: 'Invalid OTP code'
        };
      }
    } catch (error: any) {
      console.error('Error verifying WhatsApp OTP:', error);
      return {
        success: false,
        message: error.message || 'Failed to verify OTP'
      };
    }
  }

  // Sign in with email and password (fallback)
  async signInWithEmail(email: string, password: string): Promise<{ success: boolean; user?: AdminUser; message: string }> {
    try {
      console.log('Signing in with email:', email);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock verification - in real implementation, this would use Firebase Auth
      if (email === 'admin@clublympics.com' && password === 'admin123') {
        const mockUser: AdminUser = {
          uid: 'admin-123',
          email: email,
          displayName: 'Admin User',
          role: 'admin',
          isActive: true
        };
        
        this.currentUser = mockUser;
        this.notifyAuthStateChange(mockUser);
        
        return {
          success: true,
          user: mockUser,
          message: 'Successfully authenticated'
        };
      } else {
        return {
          success: false,
          message: 'Invalid email or password'
        };
      }
    } catch (error: any) {
      console.error('Error signing in with email:', error);
      return {
        success: false,
        message: error.message || 'Authentication failed'
      };
    }
  }

  // Sign out current user
  async signOut(): Promise<void> {
    try {
      console.log('Signing out current user');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      this.currentUser = null;
      this.notifyAuthStateChange(null);
    } catch (error: any) {
      console.error('Error signing out:', error);
      throw new Error(error.message || 'Sign out failed');
    }
  }

  // Get current authenticated user
  getCurrentUser(): AdminUser | null {
    return this.currentUser;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: AdminUser | null) => void): () => void {
    this.authStateListeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.authStateListeners.indexOf(callback);
      if (index > -1) {
        this.authStateListeners.splice(index, 1);
      }
    };
  }

  // Notify all auth state listeners
  private notifyAuthStateChange(user: AdminUser | null): void {
    this.authStateListeners.forEach(callback => callback(user));
  }

  // Check if current user is admin
  isAdmin(): boolean {
    return this.currentUser !== null && this.currentUser.isActive;
  }

  // Reset password via email (fallback)
  async resetPassword(email: string): Promise<{ success: boolean; message: string }> {
    try {
      console.log('Sending password reset email to:', email);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        message: 'Password reset email sent'
      };
    } catch (error: any) {
      console.error('Error sending password reset:', error);
      return {
        success: false,
        message: error.message || 'Failed to send password reset email'
      };
    }
  }

  // Update user profile
  async updateProfile(updates: Partial<AdminUser>): Promise<{ success: boolean; message: string }> {
    try {
      if (!this.currentUser) {
        throw new Error('No authenticated user');
      }
      
      console.log('Updating user profile:', updates);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update current user
      this.currentUser = { ...this.currentUser, ...updates };
      this.notifyAuthStateChange(this.currentUser);
      
      return {
        success: true,
        message: 'Profile updated successfully'
      };
    } catch (error: any) {
      console.error('Error updating profile:', error);
      return {
        success: false,
        message: error.message || 'Failed to update profile'
      };
    }
  }
}

export default new FirebaseAuthService();