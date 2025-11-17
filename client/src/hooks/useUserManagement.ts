import { useState, useEffect, useCallback } from 'react';
import userService, { Athlete, Club, UserFilters } from '../services/firebase/userService';

export interface UseUserManagementReturn {
  athletes: Athlete[];
  clubs: Club[];
  loading: boolean;
  error: string | null;
  totalAthletes: number;
  totalClubs: number;
  currentPage: number;
  totalPages: number;
  filters: UserFilters;
  getAthleteById: (id: string) => Promise<Athlete | null>;
  getClubById: (id: string) => Promise<Club | null>;
  updateAthleteStatus: (id: string, status: 'Active' | 'Inactive') => Promise<void>;
  updateClubStatus: (id: string, status: 'Active' | 'Inactive') => Promise<void>;
  setFilters: (filters: UserFilters) => void;
  refreshUsers: () => Promise<void>;
  statistics: any;
}

export const useUserManagement = (initialFilters: UserFilters = {}): UseUserManagementReturn => {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalAthletes, setTotalAthletes] = useState(0);
  const [totalClubs, setTotalClubs] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<UserFilters>(initialFilters);
  const [statistics, setStatistics] = useState<any>(null);

  // Load athletes based on filters
  const loadAthletes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await userService.getAthletes({ ...filters, page: currentPage });
      setAthletes(result.athletes);
      setTotalAthletes(result.total);
      setTotalPages(result.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to load athletes');
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage]);

  // Load clubs based on filters
  const loadClubs = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await userService.getClubs({ ...filters, page: currentPage });
      setClubs(result.clubs);
      setTotalClubs(result.total);
      setTotalPages(result.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to load clubs');
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage]);

  // Load statistics
  const loadStatistics = useCallback(async () => {
    try {
      const stats = await userService.getUserStatistics();
      setStatistics(stats);
    } catch (err: any) {
      console.error('Failed to load statistics:', err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadAthletes();
    loadClubs();
    loadStatistics();
  }, [loadAthletes, loadClubs, loadStatistics]);

  // Get athlete by ID
  const getAthleteById = useCallback(async (id: string): Promise<Athlete | null> => {
    try {
      return await userService.getAthleteById(id);
    } catch (err: any) {
      setError(err.message || 'Failed to get athlete');
      return null;
    }
  }, []);

  // Get club by ID
  const getClubById = useCallback(async (id: string): Promise<Club | null> => {
    try {
      return await userService.getClubById(id);
    } catch (err: any) {
      setError(err.message || 'Failed to get club');
      return null;
    }
  }, []);

  // Update athlete status
  const updateAthleteStatus = useCallback(async (id: string, status: 'Active' | 'Inactive') => {
    setLoading(true);
    setError(null);
    
    try {
      await userService.updateAthleteStatus(id, status);
      await loadAthletes(); // Refresh athletes list
      await loadStatistics(); // Refresh statistics
    } catch (err: any) {
      setError(err.message || 'Failed to update athlete status');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadAthletes, loadStatistics]);

  // Update club status
  const updateClubStatus = useCallback(async (id: string, status: 'Active' | 'Inactive') => {
    setLoading(true);
    setError(null);
    
    try {
      await userService.updateClubStatus(id, status);
      await loadClubs(); // Refresh clubs list
      await loadStatistics(); // Refresh statistics
    } catch (err: any) {
      setError(err.message || 'Failed to update club status');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadClubs, loadStatistics]);

  // Update filters
  const updateFilters = useCallback((newFilters: UserFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  }, []);

  // Refresh users
  const refreshUsers = useCallback(async () => {
    await loadAthletes();
    await loadClubs();
    await loadStatistics();
  }, [loadAthletes, loadClubs, loadStatistics]);

  // Handle page change
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  return {
    athletes,
    clubs,
    loading,
    error,
    totalAthletes,
    totalClubs,
    currentPage,
    totalPages,
    filters,
    getAthleteById,
    getClubById,
    updateAthleteStatus,
    updateClubStatus,
    setFilters: updateFilters,
    refreshUsers,
    statistics
  };
};

export default useUserManagement;