import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useSocket } from './SocketContext';

export interface LeaderboardEntry {
  rank: number;
  userId?: string;
  clubId?: string;
  name: string;
  club?: string;
  city?: string;
  time?: string;
  points?: number;
  gender?: string;
  positionChange?: number; // +1 for up, -1 for down, 0 for no change
}

interface LeaderboardData {
  type: string;
  subscriptionKey: string;
  data: LeaderboardEntry[];
  lastUpdated: Date;
}

interface LeaderboardContextType {
  leaderboards: Map<string, LeaderboardData>;
  subscribeToLeaderboard: (type: string, filters: LeaderboardFilters) => string;
  unsubscribeFromLeaderboard: (subscriptionKey: string) => void;
  getUserPosition: (userId: string, type: string, filters: LeaderboardFilters) => void;
  getLeaderboardStats: (type: string, filters: LeaderboardFilters) => void;
  getLeaderboard: (subscriptionKey: string) => LeaderboardData | null;
}

interface LeaderboardFilters {
  eventId?: string;
  category?: string;
  gender?: string;
  ageGroup?: string;
  period?: string;
}

const LeaderboardContext = createContext<LeaderboardContextType | undefined>(undefined);

export const LeaderboardProvider = ({ children }: { children: ReactNode }) => {
  const { socket, isConnected } = useSocket();
  const [leaderboards, setLeaderboards] = useState<Map<string, LeaderboardData>>(new Map());

  // Subscribe to leaderboard
  const subscribeToLeaderboard = useCallback((type: string, filters: LeaderboardFilters = {}) => {
    if (!socket || !isConnected) {
      console.error('Socket not connected');
      return '';
    }

    const subscriptionData = {
      type,
      ...filters,
    };

    socket.emit('subscribe-leaderboard', subscriptionData);

    // Create subscription key (will be returned by server)
    const key = `${type}:${filters.eventId || ''}:${filters.category || ''}:${filters.gender || ''}:${filters.ageGroup || ''}:${filters.period || 'all'}`.replace(/:+$/, '');
    return key;
  }, [socket, isConnected]);

  // Unsubscribe from leaderboard
  const unsubscribeFromLeaderboard = useCallback((subscriptionKey: string) => {
    if (!socket || !isConnected) {
      return;
    }

    socket.emit('unsubscribe-leaderboard', { subscriptionKey });
    
    setLeaderboards(prev => {
      const newMap = new Map(prev);
      newMap.delete(subscriptionKey);
      return newMap;
    });
  }, [socket, isConnected]);

  // Get user position
  const getUserPosition = useCallback((userId: string, type: string, filters: LeaderboardFilters = {}) => {
    if (!socket || !isConnected) {
      return;
    }

    socket.emit('get-user-position', {
      userId,
      type,
      ...filters,
    });
  }, [socket, isConnected]);

  // Get leaderboard stats
  const getLeaderboardStats = useCallback((type: string, filters: LeaderboardFilters = {}) => {
    if (!socket || !isConnected) {
      return;
    }

    socket.emit('get-leaderboard-stats', {
      type,
      ...filters,
    });
  }, [socket, isConnected]);

  // Get leaderboard by subscription key
  const getLeaderboard = useCallback((subscriptionKey: string): LeaderboardData | null => {
    return leaderboards.get(subscriptionKey) || null;
  }, [leaderboards]);

  // Socket event listeners
  useEffect(() => {
    if (!socket || !isConnected) return;

    // Leaderboard updated
    socket.on('leaderboard-updated', (data: any) => {
      console.log('Leaderboard updated:', data);
      
      setLeaderboards(prev => {
        const newMap = new Map(prev);
        const existing = prev.get(data.subscriptionKey);
        
        // Calculate position changes
        const updatedData = data.data.map((entry: LeaderboardEntry, index: number) => {
          const existingEntry = existing?.data.find((e: LeaderboardEntry) => 
            e.userId === entry.userId || e.clubId === entry.clubId || e.name === entry.name
          );
          
          let positionChange = 0;
          if (existingEntry && existingEntry.rank !== undefined) {
            positionChange = existingEntry.rank - (index + 1);
          }
          
          return {
            ...entry,
            rank: index + 1,
            positionChange,
          };
        });

        newMap.set(data.subscriptionKey, {
          type: data.type,
          subscriptionKey: data.subscriptionKey,
          data: updatedData,
          lastUpdated: new Date(data.lastUpdated || new Date()),
        });
        return newMap;
      });
    });

    // User position updated
    socket.on('user-position-updated', (data: any) => {
      console.log('User position updated:', data);
      // This could trigger a notification or update specific UI
    });

    // Leaderboard unsubscribed
    socket.on('leaderboard-unsubscribed', (data: any) => {
      console.log('Leaderboard unsubscribed:', data);
      setLeaderboards(prev => {
        const newMap = new Map(prev);
        newMap.delete(data.subscriptionKey);
        return newMap;
      });
    });

    // User position
    socket.on('user-position', (data: any) => {
      console.log('User position:', data);
      // Could be used to display user's rank
    });

    // Leaderboard stats
    socket.on('leaderboard-stats', (data: any) => {
      console.log('Leaderboard stats:', data);
      // Could be used to display statistics
    });

    return () => {
      socket.off('leaderboard-updated');
      socket.off('user-position-updated');
      socket.off('leaderboard-unsubscribed');
      socket.off('user-position');
      socket.off('leaderboard-stats');
    };
  }, [socket, isConnected]);

  return (
    <LeaderboardContext.Provider
      value={{
        leaderboards,
        subscribeToLeaderboard,
        unsubscribeFromLeaderboard,
        getUserPosition,
        getLeaderboardStats,
        getLeaderboard,
      }}
    >
      {children}
    </LeaderboardContext.Provider>
  );
};

export const useLeaderboard = () => {
  const context = useContext(LeaderboardContext);
  if (context === undefined) {
    throw new Error('useLeaderboard must be used within a LeaderboardProvider');
  }
  return context;
};
