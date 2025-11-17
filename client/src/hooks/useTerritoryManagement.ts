import { useState, useEffect, useCallback } from 'react';
import territoryService, {
  Territory,
  Club,
  TerritoryStats
} from '../services/firebase/territoryService';

export const useTerritoryManagement = () => {
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [currentTerritory, setCurrentTerritory] = useState<Territory | null>(null);
  const [currentClub, setCurrentClub] = useState<Club | null>(null);
  const [stats, setStats] = useState<TerritoryStats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all territories
  const fetchTerritories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getTerritories();
      setTerritories(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch territories');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch clubs (optionally by territory)
  const fetchClubs = useCallback(async (territoryId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getClubs(territoryId);
      setClubs(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch clubs');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch territory by ID
  const fetchTerritoryById = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getTerritoryById(id);
      setCurrentTerritory(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch territory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch club by ID
  const fetchClubById = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getClubById(id);
      setCurrentClub(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch club');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create territory
  const createTerritory = useCallback(async (territory: Omit<Territory, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newTerritory = await territoryService.createTerritory(territory);
      setTerritories(prev => [newTerritory, ...prev]);
      return newTerritory;
    } catch (err: any) {
      setError(err.message || 'Failed to create territory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update territory
  const updateTerritory = useCallback(async (id: string, updates: Partial<Territory>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedTerritory = await territoryService.updateTerritory(id, updates);
      setTerritories(prev => 
        prev.map(territory => 
          territory.id === id ? updatedTerritory : territory
        )
      );
      
      // Update current territory if it's the one being updated
      if (currentTerritory && currentTerritory.id === id) {
        setCurrentTerritory(updatedTerritory);
      }
      
      return updatedTerritory;
    } catch (err: any) {
      setError(err.message || 'Failed to update territory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentTerritory]);

  // Delete territory
  const deleteTerritory = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await territoryService.deleteTerritory(id);
      setTerritories(prev => prev.filter(territory => territory.id !== id));
      
      // Clear current territory if it's the one being deleted
      if (currentTerritory && currentTerritory.id === id) {
        setCurrentTerritory(null);
      }
      
      // Refresh clubs to remove territory references
      await fetchClubs();
    } catch (err: any) {
      setError(err.message || 'Failed to delete territory');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentTerritory, fetchClubs]);

  // Create club
  const createClub = useCallback(async (club: Omit<Club, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setLoading(true);
      setError(null);
      const newClub = await territoryService.createClub(club);
      setClubs(prev => [newClub, ...prev]);
      
      // Refresh territories to update club counts
      await fetchTerritories();
      
      return newClub;
    } catch (err: any) {
      setError(err.message || 'Failed to create club');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchTerritories]);

  // Update club
  const updateClub = useCallback(async (id: string, updates: Partial<Club>) => {
    try {
      setLoading(true);
      setError(null);
      const updatedClub = await territoryService.updateClub(id, updates);
      setClubs(prev => 
        prev.map(club => 
          club.id === id ? updatedClub : club
        )
      );
      
      // Update current club if it's the one being updated
      if (currentClub && currentClub.id === id) {
        setCurrentClub(updatedClub);
      }
      
      // Refresh territories to update club counts if territory changed
      if (updates.territoryId || updates.athletes) {
        await fetchTerritories();
      }
      
      return updatedClub;
    } catch (err: any) {
      setError(err.message || 'Failed to update club');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentClub, fetchTerritories]);

  // Delete club
  const deleteClub = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await territoryService.deleteClub(id);
      setClubs(prev => prev.filter(club => club.id !== id));
      
      // Clear current club if it's the one being deleted
      if (currentClub && currentClub.id === id) {
        setCurrentClub(null);
      }
      
      // Refresh territories to update club counts
      await fetchTerritories();
    } catch (err: any) {
      setError(err.message || 'Failed to delete club');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentClub, fetchTerritories]);

  // Fetch territory statistics
  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getTerritoryStats();
      setStats(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch territory statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get territories by region
  const getTerritoriesByRegion = useCallback(async (region: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getTerritoriesByRegion(region);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get territories by region');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get clubs by city
  const getClubsByCity = useCallback(async (city: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await territoryService.getClubsByCity(city);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to get clubs by city');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Set current territory by ID
  const setCurrentTerritoryById = useCallback((id: string) => {
    const territory = territories.find(t => t.id === id);
    setCurrentTerritory(territory || null);
  }, [territories]);

  // Set current club by ID
  const setCurrentClubById = useCallback((id: string) => {
    const club = clubs.find(c => c.id === id);
    setCurrentClub(club || null);
  }, [clubs]);

  // Get clubs for a specific territory
  const getClubsForTerritory = useCallback((territoryId: string) => {
    return clubs.filter(club => club.territoryId === territoryId);
  }, [clubs]);

  // Get active territories
  const getActiveTerritories = useCallback(() => {
    return territories.filter(territory => territory.isActive);
  }, [territories]);

  // Get inactive territories
  const getInactiveTerritories = useCallback(() => {
    return territories.filter(territory => !territory.isActive);
  }, [territories]);

  // Get active clubs
  const getActiveClubs = useCallback(() => {
    return clubs.filter(club => club.isActive);
  }, [clubs]);

  // Get inactive clubs
  const getInactiveClubs = useCallback(() => {
    return clubs.filter(club => !club.isActive);
  }, [clubs]);

  // Search territories by name or code
  const searchTerritories = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return territories.filter(territory => 
      territory.name.toLowerCase().includes(lowerQuery) ||
      territory.code.toLowerCase().includes(lowerQuery) ||
      territory.region.toLowerCase().includes(lowerQuery)
    );
  }, [territories]);

  // Search clubs by name or code
  const searchClubs = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return clubs.filter(club => 
      club.name.toLowerCase().includes(lowerQuery) ||
      club.code.toLowerCase().includes(lowerQuery) ||
      club.city.toLowerCase().includes(lowerQuery)
    );
  }, [clubs]);

  // Initialize data on mount
  useEffect(() => {
    fetchTerritories();
    fetchClubs();
    fetchStats();
  }, [fetchTerritories, fetchClubs, fetchStats]);

  return {
    // Data
    territories,
    clubs,
    currentTerritory,
    currentClub,
    stats,
    
    // Loading states
    loading,
    error,
    
    // Actions
    fetchTerritories,
    fetchClubs,
    fetchTerritoryById,
    fetchClubById,
    createTerritory,
    updateTerritory,
    deleteTerritory,
    createClub,
    updateClub,
    deleteClub,
    fetchStats,
    getTerritoriesByRegion,
    getClubsByCity,
    
    // Setters
    setCurrentTerritory,
    setCurrentClub,
    setCurrentTerritoryById,
    setCurrentClubById,
    
    // Utilities
    getClubsForTerritory,
    getActiveTerritories,
    getInactiveTerritories,
    getActiveClubs,
    getInactiveClubs,
    searchTerritories,
    searchClubs,
    
    // Clear error
    clearError: () => setError(null)
  };
};