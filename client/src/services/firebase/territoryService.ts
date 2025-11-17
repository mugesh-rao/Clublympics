// Firebase Territory Management Service
// This is a mock implementation that can be easily replaced with actual Firebase SDK

export interface Territory {
  id: string;
  name: string;
  code: string;
  region: string;
  country: string;
  manager: string;
  managerEmail: string;
  managerPhone: string;
  clubs: string[];
  athletes: number;
  events: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Club {
  id: string;
  name: string;
  code: string;
  territoryId: string;
  territoryName: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  athletes: number;
  establishedYear: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TerritoryStats {
  totalTerritories: number;
  activeTerritories: number;
  totalClubs: number;
  activeClubs: number;
  totalAthletes: number;
  totalEvents: number;
  topTerritoriesByAthletes: { territoryId: string; name: string; athletes: number }[];
  topTerritoriesByEvents: { territoryId: string; name: string; events: number }[];
}

class TerritoryService {
  private territories: Territory[] = [
    {
      id: '1',
      name: 'North Delhi',
      code: 'ND',
      region: 'Delhi NCR',
      country: 'India',
      manager: 'Rajesh Kumar',
      managerEmail: 'rajesh.kumar@clublympics.com',
      managerPhone: '+91-9876543210',
      clubs: ['1', '2', '3'],
      athletes: 450,
      events: 12,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '2',
      name: 'South Mumbai',
      code: 'SM',
      region: 'Mumbai Metropolitan',
      country: 'India',
      manager: 'Priya Sharma',
      managerEmail: 'priya.sharma@clublympics.com',
      managerPhone: '+91-9876543211',
      clubs: ['4', '5'],
      athletes: 320,
      events: 8,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '3',
      name: 'Central Bangalore',
      code: 'CB',
      region: 'Bangalore Urban',
      country: 'India',
      manager: 'Amit Patel',
      managerEmail: 'amit.patel@clublympics.com',
      managerPhone: '+91-9876543212',
      clubs: ['6', '7', '8'],
      athletes: 280,
      events: 6,
      isActive: false,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    }
  ];

  private clubs: Club[] = [
    {
      id: '1',
      name: 'Delhi Runners Club',
      code: 'DRC',
      territoryId: '1',
      territoryName: 'North Delhi',
      address: '123, Connaught Place',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      contactPerson: 'Vikram Singh',
      contactEmail: 'vikram@drc.com',
      contactPhone: '+91-9876543213',
      athletes: 150,
      establishedYear: 2018,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '2',
      name: 'North Delhi Athletics',
      code: 'NDA',
      territoryId: '1',
      territoryName: 'North Delhi',
      address: '456, Karol Bagh',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110005',
      contactPerson: 'Anjali Gupta',
      contactEmail: 'anjali@nda.com',
      contactPhone: '+91-9876543214',
      athletes: 120,
      establishedYear: 2019,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '3',
      name: 'Capital Sports Club',
      code: 'CSC',
      territoryId: '1',
      territoryName: 'North Delhi',
      address: '789, Chandni Chowk',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110006',
      contactPerson: 'Rahul Verma',
      contactEmail: 'rahul@csc.com',
      contactPhone: '+91-9876543215',
      athletes: 180,
      establishedYear: 2017,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '4',
      name: 'Mumbai Marathoners',
      code: 'MM',
      territoryId: '2',
      territoryName: 'South Mumbai',
      address: '321, Marine Drive',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400020',
      contactPerson: 'Sanjay Desai',
      contactEmail: 'sanjay@mm.com',
      contactPhone: '+91-9876543216',
      athletes: 200,
      establishedYear: 2016,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '5',
      name: 'South Mumbai Athletics',
      code: 'SMA',
      territoryId: '2',
      territoryName: 'South Mumbai',
      address: '654, Colaba',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400005',
      contactPerson: 'Kavita Nair',
      contactEmail: 'kavita@sma.com',
      contactPhone: '+91-9876543217',
      athletes: 120,
      establishedYear: 2020,
      isActive: true,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    }
  ];

  // Get all territories
  async getTerritories(): Promise<Territory[]> {
    try {
      console.log('Getting territories');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return [...this.territories];
    } catch (error: any) {
      console.error('Error getting territories:', error);
      throw new Error(error.message || 'Failed to get territories');
    }
  }

  // Get territory by ID
  async getTerritoryById(id: string): Promise<Territory | null> {
    try {
      console.log('Getting territory by ID:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const territory = this.territories.find(t => t.id === id);
      return territory || null;
    } catch (error: any) {
      console.error('Error getting territory by ID:', error);
      throw new Error(error.message || 'Failed to get territory');
    }
  }

  // Create territory
  async createTerritory(territory: Omit<Territory, 'id' | 'createdAt' | 'updatedAt'>): Promise<Territory> {
    try {
      console.log('Creating territory');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newTerritory: Territory = {
        ...territory,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      this.territories.push(newTerritory);
      
      return newTerritory;
    } catch (error: any) {
      console.error('Error creating territory:', error);
      throw new Error(error.message || 'Failed to create territory');
    }
  }

  // Update territory
  async updateTerritory(id: string, updates: Partial<Territory>): Promise<Territory> {
    try {
      console.log('Updating territory:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const territoryIndex = this.territories.findIndex(t => t.id === id);
      if (territoryIndex === -1) {
        throw new Error('Territory not found');
      }
      
      this.territories[territoryIndex] = {
        ...this.territories[territoryIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      return this.territories[territoryIndex];
    } catch (error: any) {
      console.error('Error updating territory:', error);
      throw new Error(error.message || 'Failed to update territory');
    }
  }

  // Delete territory
  async deleteTerritory(id: string): Promise<boolean> {
    try {
      console.log('Deleting territory:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const territoryIndex = this.territories.findIndex(t => t.id === id);
      if (territoryIndex === -1) {
        throw new Error('Territory not found');
      }
      
      this.territories.splice(territoryIndex, 1);
      
      // Update clubs to remove territory reference
      this.clubs.forEach(club => {
        if (club.territoryId === id) {
          club.territoryId = '';
          club.territoryName = '';
        }
      });
      
      return true;
    } catch (error: any) {
      console.error('Error deleting territory:', error);
      throw new Error(error.message || 'Failed to delete territory');
    }
  }

  // Get all clubs
  async getClubs(territoryId?: string): Promise<Club[]> {
    try {
      console.log('Getting clubs for territory:', territoryId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      let clubs = [...this.clubs];
      
      if (territoryId) {
        clubs = clubs.filter(club => club.territoryId === territoryId);
      }
      
      return clubs;
    } catch (error: any) {
      console.error('Error getting clubs:', error);
      throw new Error(error.message || 'Failed to get clubs');
    }
  }

  // Get club by ID
  async getClubById(id: string): Promise<Club | null> {
    try {
      console.log('Getting club by ID:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const club = this.clubs.find(c => c.id === id);
      return club || null;
    } catch (error: any) {
      console.error('Error getting club by ID:', error);
      throw new Error(error.message || 'Failed to get club');
    }
  }

  // Create club
  async createClub(club: Omit<Club, 'id' | 'createdAt' | 'updatedAt'>): Promise<Club> {
    try {
      console.log('Creating club');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newClub: Club = {
        ...club,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      this.clubs.push(newClub);
      
      // Update territory clubs list
      const territory = this.territories.find(t => t.id === club.territoryId);
      if (territory) {
        territory.clubs.push(newClub.id);
        territory.athletes += club.athletes;
      }
      
      return newClub;
    } catch (error: any) {
      console.error('Error creating club:', error);
      throw new Error(error.message || 'Failed to create club');
    }
  }

  // Update club
  async updateClub(id: string, updates: Partial<Club>): Promise<Club> {
    try {
      console.log('Updating club:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const clubIndex = this.clubs.findIndex(c => c.id === id);
      if (clubIndex === -1) {
        throw new Error('Club not found');
      }
      
      const oldClub = this.clubs[clubIndex];
      const updatedClub = {
        ...oldClub,
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      this.clubs[clubIndex] = updatedClub;
      
      // Update territory if territory changed
      if (updates.territoryId && updates.territoryId !== oldClub.territoryId) {
        // Remove from old territory
        const oldTerritory = this.territories.find(t => t.id === oldClub.territoryId);
        if (oldTerritory) {
          oldTerritory.clubs = oldTerritory.clubs.filter(cId => cId !== id);
          oldTerritory.athletes -= oldClub.athletes;
        }
        
        // Add to new territory
        const newTerritory = this.territories.find(t => t.id === updates.territoryId);
        if (newTerritory) {
          newTerritory.clubs.push(id);
          newTerritory.athletes += updatedClub.athletes;
        }
      }
      // Update territory if athletes count changed
      else if (updates.athletes && updates.athletes !== oldClub.athletes) {
        const territory = this.territories.find(t => t.id === oldClub.territoryId);
        if (territory) {
          territory.athletes += (updates.athletes - oldClub.athletes);
        }
      }
      
      return updatedClub;
    } catch (error: any) {
      console.error('Error updating club:', error);
      throw new Error(error.message || 'Failed to update club');
    }
  }

  // Delete club
  async deleteClub(id: string): Promise<boolean> {
    try {
      console.log('Deleting club:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const clubIndex = this.clubs.findIndex(c => c.id === id);
      if (clubIndex === -1) {
        throw new Error('Club not found');
      }
      
      const club = this.clubs[clubIndex];
      this.clubs.splice(clubIndex, 1);
      
      // Update territory
      const territory = this.territories.find(t => t.id === club.territoryId);
      if (territory) {
        territory.clubs = territory.clubs.filter(cId => cId !== id);
        territory.athletes -= club.athletes;
      }
      
      return true;
    } catch (error: any) {
      console.error('Error deleting club:', error);
      throw new Error(error.message || 'Failed to delete club');
    }
  }

  // Get territory statistics
  async getTerritoryStats(): Promise<TerritoryStats> {
    try {
      console.log('Getting territory statistics');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const totalTerritories = this.territories.length;
      const activeTerritories = this.territories.filter(t => t.isActive).length;
      const totalClubs = this.clubs.length;
      const activeClubs = this.clubs.filter(c => c.isActive).length;
      const totalAthletes = this.territories.reduce((sum, t) => sum + t.athletes, 0);
      const totalEvents = this.territories.reduce((sum, t) => sum + t.events, 0);
      
      const topTerritoriesByAthletes = this.territories
        .filter(t => t.isActive)
        .sort((a, b) => b.athletes - a.athletes)
        .slice(0, 5)
        .map(t => ({ territoryId: t.id, name: t.name, athletes: t.athletes }));
      
      const topTerritoriesByEvents = this.territories
        .filter(t => t.isActive)
        .sort((a, b) => b.events - a.events)
        .slice(0, 5)
        .map(t => ({ territoryId: t.id, name: t.name, events: t.events }));
      
      return {
        totalTerritories,
        activeTerritories,
        totalClubs,
        activeClubs,
        totalAthletes,
        totalEvents,
        topTerritoriesByAthletes,
        topTerritoriesByEvents
      };
    } catch (error: any) {
      console.error('Error getting territory statistics:', error);
      throw new Error(error.message || 'Failed to get territory statistics');
    }
  }

  // Get territories by region
  async getTerritoriesByRegion(region: string): Promise<Territory[]> {
    try {
      console.log('Getting territories by region:', region);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      return this.territories.filter(t => t.region.toLowerCase().includes(region.toLowerCase()));
    } catch (error: any) {
      console.error('Error getting territories by region:', error);
      throw new Error(error.message || 'Failed to get territories by region');
    }
  }

  // Get clubs by city
  async getClubsByCity(city: string): Promise<Club[]> {
    try {
      console.log('Getting clubs by city:', city);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      return this.clubs.filter(c => c.city.toLowerCase().includes(city.toLowerCase()));
    } catch (error: any) {
      console.error('Error getting clubs by city:', error);
      throw new Error(error.message || 'Failed to get clubs by city');
    }
  }
}

export default new TerritoryService();