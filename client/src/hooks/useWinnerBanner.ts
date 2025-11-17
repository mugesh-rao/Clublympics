import { useState, useEffect, useCallback } from 'react';
import winnerBannerService, {
  WinnerBanner,
  BannerTemplate,
  BannerStats,
  Winner
} from '../services/firebase/winnerBannerService';

export const useWinnerBanner = () => {
  const [banners, setBanners] = useState<WinnerBanner[]>([]);
  const [activeBanners, setActiveBanners] = useState<WinnerBanner[]>([]);
  const [templates, setTemplates] = useState<BannerTemplate[]>([]);
  const [currentBanner, setCurrentBanner] = useState<WinnerBanner | null>(null);
  const [currentTemplate, setCurrentTemplate] = useState<BannerTemplate | null>(null);
  const [stats, setStats] = useState<BannerStats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all winner banners
  const fetchBanners = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getWinnerBanners();
      setBanners(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch winner banners');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch active winner banners
  const fetchActiveBanners = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getActiveWinnerBanners();
      setActiveBanners(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch active winner banners');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch banner templates
  const fetchTemplates = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getBannerTemplates();
      setTemplates(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch banner templates');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch banner by ID
  const fetchBannerById = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getWinnerBannerById(id);
      setCurrentBanner(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch winner banner');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch template by ID
  const fetchTemplateById = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getBannerTemplateById(id);
      setCurrentTemplate(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch banner template');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create winner banner
  const createBanner = useCallback(async (banner: Omit<WinnerBanner, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newBanner = await winnerBannerService.createWinnerBanner(banner);
      setBanners(prev => [newBanner, ...prev]);
      
      // Update active banners if the new banner is active
      if (newBanner.isActive) {
        await fetchActiveBanners();
      }
      
      return newBanner;
    } catch (err: any) {
      setError(err.message || 'Failed to create winner banner');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchActiveBanners]);

  // Update winner banner
  const updateBanner = useCallback(async (id: string, updates: Partial<WinnerBanner>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedBanner = await winnerBannerService.updateWinnerBanner(id, updates);
      setBanners(prev => 
        prev.map(banner => 
          banner.id === id ? updatedBanner : banner
        )
      );
      
      // Update current banner if it's the one being updated
      if (currentBanner && currentBanner.id === id) {
        setCurrentBanner(updatedBanner);
      }
      
      // Update active banners if the banner status changed
      if (updates.isActive !== undefined) {
        await fetchActiveBanners();
      }
      
      return updatedBanner;
    } catch (err: any) {
      setError(err.message || 'Failed to update winner banner');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentBanner, fetchActiveBanners]);

  // Delete winner banner
  const deleteBanner = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await winnerBannerService.deleteWinnerBanner(id);
      setBanners(prev => prev.filter(banner => banner.id !== id));
      
      // Clear current banner if it's the one being deleted
      if (currentBanner && currentBanner.id === id) {
        setCurrentBanner(null);
      }
      
      // Update active banners
      await fetchActiveBanners();
    } catch (err: any) {
      setError(err.message || 'Failed to delete winner banner');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentBanner, fetchActiveBanners]);

  // Create banner from template
  const createBannerFromTemplate = useCallback(async (
    templateId: string, 
    bannerData: Omit<WinnerBanner, 'id' | 'createdAt' | 'updatedAt' | 'backgroundColor' | 'textColor' | 'accentColor'>
  ) => {
    try {
      setLoading(true);
      setError(null);
      const newBanner = await winnerBannerService.createBannerFromTemplate(templateId, bannerData);
      setBanners(prev => [newBanner, ...prev]);
      
      // Update active banners if the new banner is active
      if (newBanner.isActive) {
        await fetchActiveBanners();
      }
      
      return newBanner;
    } catch (err: any) {
      setError(err.message || 'Failed to create banner from template');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchActiveBanners]);

  // Update banner display order
  const updateBannerDisplayOrder = useCallback(async (bannerIds: string[]) => {
    try {
      setLoading(true);
      setError(null);
      await winnerBannerService.updateBannerDisplayOrder(bannerIds);
      
      // Refresh banners to get updated order
      await fetchBanners();
      await fetchActiveBanners();
    } catch (err: any) {
      setError(err.message || 'Failed to update banner display order');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchBanners, fetchActiveBanners]);

  // Get banners by event
  const getBannersByEvent = useCallback(async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getBannersByEvent(eventId);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get banners by event');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get banners by category
  const getBannersByCategory = useCallback(async (category: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getBannersByCategory(category);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get banners by category');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get banner statistics
  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await winnerBannerService.getBannerStats();
      setStats(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get banner statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Set current banner by ID
  const setCurrentBannerById = useCallback((id: string) => {
    const banner = banners.find(b => b.id === id);
    setCurrentBanner(banner || null);
  }, [banners]);

  // Set current template by ID
  const setCurrentTemplateById = useCallback((id: string) => {
    const template = templates.find(t => t.id === id);
    setCurrentTemplate(template || null);
  }, [templates]);

  // Get active banners only
  const getActiveBannersOnly = useCallback(() => {
    const now = new Date();
    return banners.filter(banner => 
      banner.isActive && 
      new Date(banner.startDate) <= now && 
      new Date(banner.endDate) >= now
    ).sort((a, b) => a.displayOrder - b.displayOrder);
  }, [banners]);

  // Get inactive banners
  const getInactiveBanners = useCallback(() => {
    return banners.filter(banner => !banner.isActive);
  }, [banners]);

  // Get upcoming banners
  const getUpcomingBanners = useCallback(() => {
    const now = new Date();
    return banners.filter(banner => 
      banner.isActive && 
      new Date(banner.startDate) > now
    );
  }, [banners]);

  // Get expired banners
  const getExpiredBanners = useCallback(() => {
    const now = new Date();
    return banners.filter(banner => 
      new Date(banner.endDate) < now
    );
  }, [banners]);

  // Search banners by title or event
  const searchBanners = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return banners.filter(banner => 
      banner.title.toLowerCase().includes(lowerQuery) ||
      banner.eventName.toLowerCase().includes(lowerQuery) ||
      banner.category.toLowerCase().includes(lowerQuery)
    );
  }, [banners]);

  // Add winner to current banner
  const addWinnerToCurrentBanner = useCallback((winner: Omit<Winner, 'id'>) => {
    if (!currentBanner) return;
    
    const newWinner: Winner = {
      ...winner,
      id: Date.now().toString()
    };
    
    const updatedBanner = {
      ...currentBanner,
      winners: [...currentBanner.winners, newWinner]
    };
    
    setCurrentBanner(updatedBanner);
    return updatedBanner;
  }, [currentBanner]);

  // Remove winner from current banner
  const removeWinnerFromCurrentBanner = useCallback((winnerId: string) => {
    if (!currentBanner) return;
    
    const updatedBanner = {
      ...currentBanner,
      winners: currentBanner.winners.filter(w => w.id !== winnerId)
    };
    
    setCurrentBanner(updatedBanner);
    return updatedBanner;
  }, [currentBanner]);

  // Update winner in current banner
  const updateWinnerInCurrentBanner = useCallback((winnerId: string, updates: Partial<Winner>) => {
    if (!currentBanner) return;
    
    const updatedBanner = {
      ...currentBanner,
      winners: currentBanner.winners.map(w => 
        w.id === winnerId ? { ...w, ...updates } : w
      )
    };
    
    setCurrentBanner(updatedBanner);
    return updatedBanner;
  }, [currentBanner]);

  // Initialize data on mount
  useEffect(() => {
    fetchBanners();
    fetchActiveBanners();
    fetchTemplates();
    fetchStats();
  }, [fetchBanners, fetchActiveBanners, fetchTemplates, fetchStats]);

  return {
    // Data
    banners,
    activeBanners,
    templates,
    currentBanner,
    currentTemplate,
    stats,
    
    // Loading states
    loading,
    error,
    
    // Actions
    fetchBanners,
    fetchActiveBanners,
    fetchTemplates,
    fetchBannerById,
    fetchTemplateById,
    createBanner,
    updateBanner,
    deleteBanner,
    createBannerFromTemplate,
    updateBannerDisplayOrder,
    getBannersByEvent,
    getBannersByCategory,
    fetchStats,
    
    // Setters
    setCurrentBanner,
    setCurrentTemplate,
    setCurrentBannerById,
    setCurrentTemplateById,
    
    // Winner management
    addWinnerToCurrentBanner,
    removeWinnerFromCurrentBanner,
    updateWinnerInCurrentBanner,
    
    // Utilities
    getActiveBannersOnly,
    getInactiveBanners,
    getUpcomingBanners,
    getExpiredBanners,
    searchBanners,
    
    // Clear error
    clearError: () => setError(null)
  };
};