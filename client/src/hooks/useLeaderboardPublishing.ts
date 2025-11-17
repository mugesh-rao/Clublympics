import { useState, useEffect, useCallback } from 'react';
import leaderboardService, {
  PublishedLeaderboard,
  LeaderboardConfig,
  LeaderboardEntry,
  LeaderboardStats
} from '../services/firebase/leaderboardService';

export const useLeaderboardPublishing = () => {
  const [leaderboards, setLeaderboards] = useState<PublishedLeaderboard[]>([]);
  const [configs, setConfigs] = useState<LeaderboardConfig[]>([]);
  const [currentLeaderboard, setCurrentLeaderboard] = useState<PublishedLeaderboard | null>(null);
  const [currentConfig, setCurrentConfig] = useState<LeaderboardConfig | null>(null);
  const [stats, setStats] = useState<LeaderboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState<boolean>(false);

  // Fetch all published leaderboards
  const fetchLeaderboards = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await leaderboardService.getPublishedLeaderboards();
      setLeaderboards(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch leaderboards');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch leaderboard configurations
  const fetchConfigs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await leaderboardService.getLeaderboardConfigs();
      setConfigs(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch leaderboard configurations');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch leaderboard by ID
  const fetchLeaderboardById = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await leaderboardService.getLeaderboardById(id);
      setCurrentLeaderboard(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch leaderboard');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create leaderboard configuration
  const createConfig = useCallback(async (config: Omit<LeaderboardConfig, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newConfig = await leaderboardService.createLeaderboardConfig(config);
      setConfigs(prev => [newConfig, ...prev]);
      return newConfig;
    } catch (err: any) {
      setError(err.message || 'Failed to create leaderboard configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update leaderboard configuration
  const updateConfig = useCallback(async (id: string, updates: Partial<LeaderboardConfig>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedConfig = await leaderboardService.updateLeaderboardConfig(id, updates);
      setConfigs(prev => 
        prev.map(config => 
          config.id === id ? updatedConfig : config
        )
      );
      
      // Update current config if it's the one being updated
      if (currentConfig && currentConfig.id === id) {
        setCurrentConfig(updatedConfig);
      }
      
      return updatedConfig;
    } catch (err: any) {
      setError(err.message || 'Failed to update leaderboard configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentConfig]);

  // Delete leaderboard configuration
  const deleteConfig = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await leaderboardService.deleteLeaderboardConfig(id);
      setConfigs(prev => prev.filter(config => config.id !== id));
      
      // Clear current config if it's the one being deleted
      if (currentConfig && currentConfig.id === id) {
        setCurrentConfig(null);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete leaderboard configuration');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentConfig]);

  // Publish leaderboard
  const publishLeaderboard = useCallback(async (configId: string, entries: LeaderboardEntry[]) => {
    try {
      setIsPublishing(true);
      setError(null);
      const newLeaderboard = await leaderboardService.publishLeaderboard(configId, entries);
      setLeaderboards(prev => [newLeaderboard, ...prev]);
      return newLeaderboard;
    } catch (err: any) {
      setError(err.message || 'Failed to publish leaderboard');
      throw err;
    } finally {
      setIsPublishing(false);
    }
  }, []);

  // Unpublish leaderboard
  const unpublishLeaderboard = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await leaderboardService.unpublishLeaderboard(id);
      setLeaderboards(prev => prev.filter(leaderboard => leaderboard.id !== id));
      
      // Clear current leaderboard if it's the one being unpublished
      if (currentLeaderboard && currentLeaderboard.id === id) {
        setCurrentLeaderboard(null);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to unpublish leaderboard');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentLeaderboard]);

  // Get leaderboard statistics
  const fetchStats = useCallback(async (eventId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await leaderboardService.getLeaderboardStats(eventId);
      setStats(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get leaderboard statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get leaderboard entries for an event
  const fetchLeaderboardEntries = useCallback(async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      const entries = await leaderboardService.getLeaderboardEntries(eventId);
      return entries;
    } catch (err: any) {
      setError(err.message || 'Failed to get leaderboard entries');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update leaderboard visibility
  const updateLeaderboardVisibility = useCallback(async (id: string, isPublic: boolean) => {
    try {
      setLoading(true);
      setError(null);
      const updatedLeaderboard = await leaderboardService.updateLeaderboardVisibility(id, isPublic);
      setLeaderboards(prev => 
        prev.map(leaderboard => 
          leaderboard.id === id ? updatedLeaderboard : leaderboard
        )
      );
      
      // Update current leaderboard if it's the one being updated
      if (currentLeaderboard && currentLeaderboard.id === id) {
        setCurrentLeaderboard(updatedLeaderboard);
      }
      
      return updatedLeaderboard;
    } catch (err: any) {
      setError(err.message || 'Failed to update leaderboard visibility');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentLeaderboard]);

  // Set current configuration
  const setCurrentConfigById = useCallback((id: string) => {
    const config = configs.find(c => c.id === id);
    setCurrentConfig(config || null);
  }, [configs]);

  // Set current leaderboard
  const setCurrentLeaderboardById = useCallback((id: string) => {
    const leaderboard = leaderboards.find(lb => lb.id === id);
    setCurrentLeaderboard(leaderboard || null);
  }, [leaderboards]);

  // Get configurations by event ID
  const getConfigsByEventId = useCallback((eventId: string) => {
    return configs.filter(config => config.eventId === eventId);
  }, [configs]);

  // Get leaderboards by event ID
  const getLeaderboardsByEventId = useCallback((eventId: string) => {
    return leaderboards.filter(leaderboard => leaderboard.eventId === eventId);
  }, [leaderboards]);

  // Get public leaderboards
  const getPublicLeaderboards = useCallback(() => {
    return leaderboards.filter(leaderboard => leaderboard.isPublic);
  }, [leaderboards]);

  // Get private leaderboards
  const getPrivateLeaderboards = useCallback(() => {
    return leaderboards.filter(leaderboard => !leaderboard.isPublic);
  }, [leaderboards]);

  // Initialize data on mount
  useEffect(() => {
    fetchLeaderboards();
    fetchConfigs();
    fetchStats();
  }, [fetchLeaderboards, fetchConfigs, fetchStats]);

  return {
    // Data
    leaderboards,
    configs,
    currentLeaderboard,
    currentConfig,
    stats,
    
    // Loading states
    loading,
    isPublishing,
    error,
    
    // Actions
    fetchLeaderboards,
    fetchConfigs,
    fetchLeaderboardById,
    createConfig,
    updateConfig,
    deleteConfig,
    publishLeaderboard,
    unpublishLeaderboard,
    fetchStats,
    fetchLeaderboardEntries,
    updateLeaderboardVisibility,
    
    // Setters
    setCurrentLeaderboard,
    setCurrentConfig,
    setCurrentConfigById,
    setCurrentLeaderboardById,
    
    // Utilities
    getConfigsByEventId,
    getLeaderboardsByEventId,
    getPublicLeaderboards,
    getPrivateLeaderboards,
    
    // Clear error
    clearError: () => setError(null)
  };
};