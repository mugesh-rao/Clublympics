import { useState, useEffect, useCallback } from 'react';
import sponsorService, { Sponsor, SponsorFormData, SponsorFilters } from '../services/firebase/sponsorService';

export interface UseSponsorManagementReturn {
  sponsors: Sponsor[];
  loading: boolean;
  error: string | null;
  totalSponsors: number;
  currentPage: number;
  totalPages: number;
  filters: SponsorFilters;
  createSponsor: (sponsorData: SponsorFormData) => Promise<void>;
  updateSponsor: (id: string, sponsorData: Partial<SponsorFormData>) => Promise<void>;
  deleteSponsor: (id: string) => Promise<void>;
  getSponsorById: (id: string) => Promise<Sponsor | null>;
  setFilters: (filters: SponsorFilters) => void;
  refreshSponsors: () => Promise<void>;
  updateSponsorStatus: (id: string, status: 'Active' | 'Inactive') => Promise<void>;
  statistics: any;
}

export const useSponsorManagement = (initialFilters: SponsorFilters = {}): UseSponsorManagementReturn => {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalSponsors, setTotalSponsors] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<SponsorFilters>(initialFilters);
  const [statistics, setStatistics] = useState<any>(null);

  // Load sponsors based on filters
  const loadSponsors = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const sponsors = await sponsorService.listSponsors(filters);
      setSponsors(sponsors);
      setTotalSponsors(sponsors.length);
      setTotalPages(1); // Simplified pagination since listSponsors doesn't return pagination info
    } catch (err: any) {
      setError(err.message || 'Failed to load sponsors');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load statistics
  const loadStatistics = useCallback(async () => {
    try {
      // Since getSponsorStatistics doesn't exist, we'll create basic statistics from the sponsors list
      const sponsors = await sponsorService.listSponsors();
      const stats = {
        total: sponsors.length,
        active: sponsors.filter(s => s.status === 'Active').length,
        inactive: sponsors.filter(s => s.status === 'Inactive').length,
        gold: sponsors.filter(s => s.tier === 'Gold').length,
        silver: sponsors.filter(s => s.tier === 'Silver').length,
        bronze: sponsors.filter(s => s.tier === 'Bronze').length,
      };
      setStatistics(stats);
    } catch (err: any) {
      console.error('Failed to load statistics:', err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadSponsors();
    loadStatistics();
  }, [loadSponsors, loadStatistics]);

  // Create sponsor
  const createSponsor = useCallback(async (sponsorData: SponsorFormData) => {
    setLoading(true);
    setError(null);
    
    try {
      await sponsorService.createSponsor(sponsorData);
      await loadSponsors(); // Refresh sponsors list
      await loadStatistics(); // Refresh statistics
    } catch (err: any) {
      setError(err.message || 'Failed to create sponsor');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSponsors, loadStatistics]);

  // Update sponsor
  const updateSponsor = useCallback(async (id: string, sponsorData: Partial<SponsorFormData>) => {
    setLoading(true);
    setError(null);
    
    try {
      await sponsorService.updateSponsor(id, sponsorData);
      await loadSponsors(); // Refresh sponsors list
    } catch (err: any) {
      setError(err.message || 'Failed to update sponsor');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSponsors]);

  // Delete sponsor
  const deleteSponsor = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await sponsorService.deleteSponsor(id);
      await loadSponsors(); // Refresh sponsors list
      await loadStatistics(); // Refresh statistics
    } catch (err: any) {
      setError(err.message || 'Failed to delete sponsor');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSponsors, loadStatistics]);

  // Get sponsor by ID
  const getSponsorById = useCallback(async (id: string): Promise<Sponsor | null> => {
    try {
      return await sponsorService.getSponsorById(id);
    } catch (err: any) {
      setError(err.message || 'Failed to get sponsor');
      return null;
    }
  }, []);

  // Update sponsor status
  const updateSponsorStatus = useCallback(async (id: string, status: 'Active' | 'Inactive') => {
    setLoading(true);
    setError(null);
    
    try {
      await sponsorService.updateSponsor(id, { status });
      await loadSponsors(); // Refresh sponsors list
      await loadStatistics(); // Refresh statistics
    } catch (err: any) {
      setError(err.message || 'Failed to update sponsor status');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSponsors, loadStatistics]);

  // Update filters
  const updateFilters = useCallback((newFilters: SponsorFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  }, []);

  // Refresh sponsors
  const refreshSponsors = useCallback(async () => {
    await loadSponsors();
    await loadStatistics();
  }, [loadSponsors, loadStatistics]);


  return {
    sponsors,
    loading,
    error,
    totalSponsors,
    currentPage,
    totalPages,
    filters,
    createSponsor,
    updateSponsor,
    deleteSponsor,
    getSponsorById,
    setFilters: updateFilters,
    refreshSponsors,
    updateSponsorStatus,
    statistics
  };
};

export default useSponsorManagement;