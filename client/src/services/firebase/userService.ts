// Firebase User Management Service
// This is a mock implementation that can be easily replaced with actual Firebase SDK

export interface Athlete {
  id: string;
  name: string;
  email: string;
  club: string;
  city: string;
  events: number;
  status: 'Active' | 'Inactive';
  profilePicture?: string;
  dateOfBirth: string;
  phone: string;
  totalPoints: number;
  bestPosition: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface Club {
  id: string;
  name: string;
  city: string;
  members: number;
  points: number;
  status: 'Active' | 'Inactive';
  logo?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserFilters {
  status?: string;
  city?: string;
  club?: string;
  search?: string;
  page?: number;
  limit?: number;
}

class UserService {
  private athletes: Athlete[] = [
    {
      id: '1',
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      club: 'Fitness Warriors',
      city: 'Delhi',
      events: 3,
      status: 'Active',
      profilePicture: '/images/athlete1.jpg',
      dateOfBirth: '1990-05-15',
      phone: '+919876543210',
      totalPoints: 250,
      bestPosition: 2,
      createdAt: '2025-10-01T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '2',
      name: 'Priya Patel',
      email: 'priya@example.com',
      club: 'Mumbai Titans',
      city: 'Mumbai',
      events: 2,
      status: 'Active',
      profilePicture: '/images/athlete2.jpg',
      dateOfBirth: '1992-08-20',
      phone: '+919876543211',
      totalPoints: 180,
      bestPosition: 1,
      createdAt: '2025-10-05T10:00:00Z',
      updatedAt: '2025-11-02T10:00:00Z'
    },
    {
      id: '3',
      name: 'Amit Kumar',
      email: 'amit@example.com',
      club: 'Bangalore Beasts',
      city: 'Bangalore',
      events: 4,
      status: 'Active',
      profilePicture: '/images/athlete3.jpg',
      dateOfBirth: '1988-12-10',
      phone: '+919876543212',
      totalPoints: 320,
      bestPosition: 3,
      createdAt: '2025-10-10T10:00:00Z',
      updatedAt: '2025-11-03T10:00:00Z'
    }
  ];

  private clubs: Club[] = [
    {
      id: '1',
      name: 'Fitness Warriors',
      city: 'Delhi',
      members: 45,
      points: 1250,
      status: 'Active',
      logo: '/images/club1.png',
      description: 'Delhi based fitness club',
      createdAt: '2025-09-01T10:00:00Z',
      updatedAt: '2025-11-01T10:00:00Z'
    },
    {
      id: '2',
      name: 'Mumbai Titans',
      city: 'Mumbai',
      members: 52,
      points: 1180,
      status: 'Active',
      logo: '/images/club2.png',
      description: 'Mumbai based athletic club',
      createdAt: '2025-09-05T10:00:00Z',
      updatedAt: '2025-10-15T10:00:00Z'
    },
    {
      id: '3',
      name: 'Bangalore Beasts',
      city: 'Bangalore',
      members: 38,
      points: 1095,
      status: 'Active',
      logo: '/images/club3.png',
      description: 'Bangalore based sports club',
      createdAt: '2025-09-10T10:00:00Z',
      updatedAt: '2025-10-20T10:00:00Z'
    }
  ];

  // Get all athletes with optional filters
  async getAthletes(filters: UserFilters = {}): Promise<{ athletes: Athlete[]; total: number; page: number; totalPages: number }> {
    try {
      console.log('Getting athletes with filters:', filters);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let filteredAthletes = [...this.athletes];
      
      // Apply filters
      if (filters.status) {
        filteredAthletes = filteredAthletes.filter(athlete => athlete.status === filters.status);
      }
      
      if (filters.city) {
        filteredAthletes = filteredAthletes.filter(athlete => athlete.city === filters.city);
      }
      
      if (filters.club) {
        filteredAthletes = filteredAthletes.filter(athlete => athlete.club === filters.club);
      }
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredAthletes = filteredAthletes.filter(athlete => 
          athlete.name.toLowerCase().includes(searchLower) ||
          athlete.email.toLowerCase().includes(searchLower) ||
          athlete.club.toLowerCase().includes(searchLower)
        );
      }
      
      // Pagination
      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedAthletes = filteredAthletes.slice(startIndex, endIndex);
      
      return {
        athletes: paginatedAthletes,
        total: filteredAthletes.length,
        page,
        totalPages: Math.ceil(filteredAthletes.length / limit)
      };
    } catch (error: any) {
      console.error('Error getting athletes:', error);
      throw new Error(error.message || 'Failed to get athletes');
    }
  }

  // Get all clubs with optional filters
  async getClubs(filters: UserFilters = {}): Promise<{ clubs: Club[]; total: number; page: number; totalPages: number }> {
    try {
      console.log('Getting clubs with filters:', filters);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let filteredClubs = [...this.clubs];
      
      // Apply filters
      if (filters.status) {
        filteredClubs = filteredClubs.filter(club => club.status === filters.status);
      }
      
      if (filters.city) {
        filteredClubs = filteredClubs.filter(club => club.city === filters.city);
      }
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredClubs = filteredClubs.filter(club => 
          club.name.toLowerCase().includes(searchLower) ||
          club.city.toLowerCase().includes(searchLower) ||
          club.description?.toLowerCase().includes(searchLower)
        );
      }
      
      // Pagination
      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedClubs = filteredClubs.slice(startIndex, endIndex);
      
      return {
        clubs: paginatedClubs,
        total: filteredClubs.length,
        page,
        totalPages: Math.ceil(filteredClubs.length / limit)
      };
    } catch (error: any) {
      console.error('Error getting clubs:', error);
      throw new Error(error.message || 'Failed to get clubs');
    }
  }

  // Get athlete by ID
  async getAthleteById(id: string): Promise<Athlete | null> {
    try {
      console.log('Getting athlete by ID:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const athlete = this.athletes.find(a => a.id === id);
      return athlete || null;
    } catch (error: any) {
      console.error('Error getting athlete:', error);
      throw new Error(error.message || 'Failed to get athlete');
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
      console.error('Error getting club:', error);
      throw new Error(error.message || 'Failed to get club');
    }
  }

  // Update athlete status
  async updateAthleteStatus(id: string, status: 'Active' | 'Inactive'): Promise<Athlete> {
    try {
      console.log('Updating athlete status:', id, status);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const athleteIndex = this.athletes.findIndex(a => a.id === id);
      if (athleteIndex === -1) {
        throw new Error('Athlete not found');
      }
      
      const updatedAthlete: Athlete = {
        ...this.athletes[athleteIndex],
        status,
        updatedAt: new Date().toISOString()
      };
      
      this.athletes[athleteIndex] = updatedAthlete;
      
      return updatedAthlete;
    } catch (error: any) {
      console.error('Error updating athlete status:', error);
      throw new Error(error.message || 'Failed to update athlete status');
    }
  }

  // Update club status
  async updateClubStatus(id: string, status: 'Active' | 'Inactive'): Promise<Club> {
    try {
      console.log('Updating club status:', id, status);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const clubIndex = this.clubs.findIndex(c => c.id === id);
      if (clubIndex === -1) {
        throw new Error('Club not found');
      }
      
      const updatedClub: Club = {
        ...this.clubs[clubIndex],
        status,
        updatedAt: new Date().toISOString()
      };
      
      this.clubs[clubIndex] = updatedClub;
      
      return updatedClub;
    } catch (error: any) {
      console.error('Error updating club status:', error);
      throw new Error(error.message || 'Failed to update club status');
    }
  }

  // Get user statistics
  async getUserStatistics(): Promise<{
    totalAthletes: number;
    activeAthletes: number;
    totalClubs: number;
    activeClubs: number;
    totalEvents: number;
  }> {
    try {
      console.log('Getting user statistics');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const totalAthletes = this.athletes.length;
      const activeAthletes = this.athletes.filter(a => a.status === 'Active').length;
      const totalClubs = this.clubs.length;
      const activeClubs = this.clubs.filter(c => c.status === 'Active').length;
      const totalEvents = this.athletes.reduce((sum, athlete) => sum + athlete.events, 0);
      
      return {
        totalAthletes,
        activeAthletes,
        totalClubs,
        activeClubs,
        totalEvents
      };
    } catch (error: any) {
      console.error('Error getting user statistics:', error);
      throw new Error(error.message || 'Failed to get user statistics');
    }
  }
}

export default new UserService();