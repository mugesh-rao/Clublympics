import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { athleteAuthService } from '../services/firebase/athleteAuthService';
import { AthleteProfile } from '../services/firebase/athleteService';

interface AuthContextType {
  athlete: AthleteProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAthlete: (athlete: AthleteProfile | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ATHLETE_STORAGE_KEY = 'clublympics_athlete_profile';

const hasLocalStorage = (): boolean =>
  typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

const getStoredAthlete = (): AthleteProfile | null => {
  if (!hasLocalStorage()) return null;
  
  try {
    const stored = window.localStorage.getItem(ATHLETE_STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as AthleteProfile;
  } catch (error) {
    console.error('Error reading stored athlete:', error);
    return null;
  }
};

const setStoredAthlete = (athlete: AthleteProfile | null): void => {
  if (!hasLocalStorage()) return;
  
  try {
    if (athlete) {
      window.localStorage.setItem(ATHLETE_STORAGE_KEY, JSON.stringify(athlete));
    } else {
      window.localStorage.removeItem(ATHLETE_STORAGE_KEY);
    }
  } catch (error) {
    console.error('Error storing athlete:', error);
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [athlete, setAthleteState] = useState<AthleteProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize auth state on mount and listen for changes
  useEffect(() => {
    const initAuth = () => {
      // First check sessionStorage (from auth service)
      const sessionAthlete = athleteAuthService.getCurrentAthlete();
      
      if (sessionAthlete) {
        setAthleteState(sessionAthlete);
        setStoredAthlete(sessionAthlete);
      } else {
        // Fallback to localStorage
        const storedAthlete = getStoredAthlete();
        if (storedAthlete) {
          setAthleteState(storedAthlete);
        }
      }
      
      setIsLoading(false);
    };

    initAuth();

    // Listen for storage changes (when login happens in another tab/window)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === ATHLETE_STORAGE_KEY) {
        if (e.newValue) {
          try {
            const athlete = JSON.parse(e.newValue) as AthleteProfile;
            setAthleteState(athlete);
          } catch {
            setAthleteState(null);
          }
        } else {
          setAthleteState(null);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const setAthlete = (athlete: AthleteProfile | null) => {
    setAthleteState(athlete);
    setStoredAthlete(athlete);
  };

  const logout = () => {
    athleteAuthService.signOut();
    setAthleteState(null);
    setStoredAthlete(null);
  };

  return (
    <AuthContext.Provider
      value={{
        athlete,
        isAuthenticated: !!athlete,
        isLoading,
        setAthlete,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

