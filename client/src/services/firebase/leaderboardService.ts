// Firebase Leaderboard Publishing Service
// This is a mock implementation that can be easily replaced with actual Firebase SDK

export interface LeaderboardEntry {
  id: string;
  eventId: string;
  eventName: string;
  athleteName: string;
  club: string;
  time: string;
  rank: number;
  points: number;
  category: string;
  publishedAt?: string;
}

export interface LeaderboardConfig {
  id: string;
  eventId: string;
  eventName: string;
  title: string;
  description: string;
  categories: string[];
  isPublic: boolean;
  showClubRanking: boolean;
  showIndividualRanking: boolean;
  pointsSystem: 'standard' | 'custom';
  customPoints?: { rank: number; points: number }[];
  createdAt: string;
  updatedAt: string;
}

export interface PublishedLeaderboard {
  id: string;
  configId: string;
  eventId: string;
  eventName: string;
  title: string;
  entries: LeaderboardEntry[];
  publishedAt: string;
  publishedBy: string;
  isPublic: boolean;
  viewCount: number;
  shareUrl: string;
}

export interface LeaderboardStats {
  totalEntries: number;
  totalClubs: number;
  totalCategories: number;
  lastPublishedAt?: string;
  viewCount: number;
}

class LeaderboardService {
  private leaderboards: PublishedLeaderboard[] = [
    {
      id: '1',
      configId: '1',
      eventId: '1',
      eventName: 'Delhi Championship',
      title: 'Delhi Championship - Final Results',
      entries: [
        {
          id: '1',
          eventId: '1',
          eventName: 'Delhi Championship',
          athleteName: 'Rahul Sharma',
          club: 'Delhi Runners Club',
          time: '01:15:30',
          rank: 1,
          points: 100,
          category: 'Men\'s Elite',
          publishedAt: '2025-11-10T10:00:00Z'
        },
        {
          id: '2',
          eventId: '1',
          eventName: 'Delhi Championship',
          athleteName: 'Amit Kumar',
          club: 'Mumbai Athletics',
          time: '01:16:45',
          rank: 2,
          points: 85,
          category: 'Men\'s Elite',
          publishedAt: '2025-11-10T10:00:00Z'
        },
        {
          id: '3',
          eventId: '1',
          eventName: 'Delhi Championship',
          athleteName: 'Priya Singh',
          club: 'Bangalore Sports Club',
          time: '01:18:20',
          rank: 3,
          points: 70,
          category: 'Women\'s Elite',
          publishedAt: '2025-11-10T10:00:00Z'
        }
      ],
      publishedAt: '2025-11-10T10:00:00Z',
      publishedBy: 'admin@clublympics.com',
      isPublic: true,
      viewCount: 1250,
      shareUrl: 'https://clublympics.com/leaderboard/delhi-championship'
    },
    {
      id: '2',
      configId: '2',
      eventId: '2',
      eventName: 'Mumbai Qualifier',
      title: 'Mumbai Qualifier - Preliminary Results',
      entries: [
        {
          id: '4',
          eventId: '2',
          eventName: 'Mumbai Qualifier',
          athleteName: 'Vikram Patel',
          club: 'Ahmedabad Runners',
          time: '01:12:15',
          rank: 1,
          points: 100,
          category: 'Men\'s Elite',
          publishedAt: '2025-11-05T14:30:00Z'
        },
        {
          id: '5',
          eventId: '2',
          eventName: 'Mumbai Qualifier',
          athleteName: 'Neha Gupta',
          club: 'Pune Athletics',
          time: '01:14:30',
          rank: 2,
          points: 85,
          category: 'Women\'s Elite',
          publishedAt: '2025-11-05T14:30:00Z'
        }
      ],
      publishedAt: '2025-11-05T14:30:00Z',
      publishedBy: 'admin@clublympics.com',
      isPublic: false,
      viewCount: 450,
      shareUrl: 'https://clublympics.com/leaderboard/mumbai-qualifier'
    }
  ];

  private configs: LeaderboardConfig[] = [
    {
      id: '1',
      eventId: '1',
      eventName: 'Delhi Championship',
      title: 'Delhi Championship - Final Results',
      description: 'Official results for the Delhi Championship event',
      categories: ['Men\'s Elite', 'Women\'s Elite', 'Men\'s Amateur', 'Women\'s Amateur'],
      isPublic: true,
      showClubRanking: true,
      showIndividualRanking: true,
      pointsSystem: 'standard',
      createdAt: '2025-11-01T10:00:00Z',
      updatedAt: '2025-11-10T09:30:00Z'
    },
    {
      id: '2',
      eventId: '2',
      eventName: 'Mumbai Qualifier',
      title: 'Mumbai Qualifier - Preliminary Results',
      description: 'Preliminary results for the Mumbai Qualifier event',
      categories: ['Men\'s Elite', 'Women\'s Elite'],
      isPublic: false,
      showClubRanking: false,
      showIndividualRanking: true,
      pointsSystem: 'custom',
      customPoints: [
        { rank: 1, points: 100 },
        { rank: 2, points: 85 },
        { rank: 3, points: 70 },
        { rank: 4, points: 55 },
        { rank: 5, points: 40 }
      ],
      createdAt: '2025-11-01T10:00:00Z',
      updatedAt: '2025-11-05T14:00:00Z'
    }
  ];

  // Get all published leaderboards
  async getPublishedLeaderboards(): Promise<PublishedLeaderboard[]> {
    try {
      console.log('Getting published leaderboards');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return [...this.leaderboards];
    } catch (error: any) {
      console.error('Error getting published leaderboards:', error);
      throw new Error(error.message || 'Failed to get published leaderboards');
    }
  }

  // Get leaderboard by ID
  async getLeaderboardById(id: string): Promise<PublishedLeaderboard | null> {
    try {
      console.log('Getting leaderboard by ID:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const leaderboard = this.leaderboards.find(lb => lb.id === id);
      return leaderboard || null;
    } catch (error: any) {
      console.error('Error getting leaderboard by ID:', error);
      throw new Error(error.message || 'Failed to get leaderboard');
    }
  }

  // Get leaderboard configurations
  async getLeaderboardConfigs(): Promise<LeaderboardConfig[]> {
    try {
      console.log('Getting leaderboard configurations');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      return [...this.configs];
    } catch (error: any) {
      console.error('Error getting leaderboard configurations:', error);
      throw new Error(error.message || 'Failed to get leaderboard configurations');
    }
  }

  // Create leaderboard configuration
  async createLeaderboardConfig(config: Omit<LeaderboardConfig, 'id' | 'createdAt' | 'updatedAt'>): Promise<LeaderboardConfig> {
    try {
      console.log('Creating leaderboard configuration');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newConfig: LeaderboardConfig = {
        ...config,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      this.configs.push(newConfig);
      
      return newConfig;
    } catch (error: any) {
      console.error('Error creating leaderboard configuration:', error);
      throw new Error(error.message || 'Failed to create leaderboard configuration');
    }
  }

  // Update leaderboard configuration
  async updateLeaderboardConfig(id: string, updates: Partial<LeaderboardConfig>): Promise<LeaderboardConfig> {
    try {
      console.log('Updating leaderboard configuration:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const configIndex = this.configs.findIndex(config => config.id === id);
      if (configIndex === -1) {
        throw new Error('Leaderboard configuration not found');
      }
      
      this.configs[configIndex] = {
        ...this.configs[configIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      
      return this.configs[configIndex];
    } catch (error: any) {
      console.error('Error updating leaderboard configuration:', error);
      throw new Error(error.message || 'Failed to update leaderboard configuration');
    }
  }

  // Delete leaderboard configuration
  async deleteLeaderboardConfig(id: string): Promise<boolean> {
    try {
      console.log('Deleting leaderboard configuration:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const configIndex = this.configs.findIndex(config => config.id === id);
      if (configIndex === -1) {
        throw new Error('Leaderboard configuration not found');
      }
      
      this.configs.splice(configIndex, 1);
      
      return true;
    } catch (error: any) {
      console.error('Error deleting leaderboard configuration:', error);
      throw new Error(error.message || 'Failed to delete leaderboard configuration');
    }
  }

  // Publish leaderboard
  async publishLeaderboard(configId: string, entries: LeaderboardEntry[]): Promise<PublishedLeaderboard> {
    try {
      console.log('Publishing leaderboard for config:', configId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const config = this.configs.find(c => c.id === configId);
      if (!config) {
        throw new Error('Leaderboard configuration not found');
      }
      
      const newLeaderboard: PublishedLeaderboard = {
        id: Date.now().toString(),
        configId,
        eventId: config.eventId,
        eventName: config.eventName,
        title: config.title,
        entries: entries.map(entry => ({
          ...entry,
          publishedAt: new Date().toISOString()
        })),
        publishedAt: new Date().toISOString(),
        publishedBy: 'admin@clublympics.com', // This would come from auth context
        isPublic: config.isPublic,
        viewCount: 0,
        shareUrl: `https://clublympics.com/leaderboard/${config.eventId.toLowerCase().replace(/\s+/g, '-')}`
      };
      
      this.leaderboards.unshift(newLeaderboard);
      
      return newLeaderboard;
    } catch (error: any) {
      console.error('Error publishing leaderboard:', error);
      throw new Error(error.message || 'Failed to publish leaderboard');
    }
  }

  // Unpublish leaderboard
  async unpublishLeaderboard(id: string): Promise<boolean> {
    try {
      console.log('Unpublishing leaderboard:', id);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const leaderboardIndex = this.leaderboards.findIndex(lb => lb.id === id);
      if (leaderboardIndex === -1) {
        throw new Error('Leaderboard not found');
      }
      
      this.leaderboards.splice(leaderboardIndex, 1);
      
      return true;
    } catch (error: any) {
      console.error('Error unpublishing leaderboard:', error);
      throw new Error(error.message || 'Failed to unpublish leaderboard');
    }
  }

  // Get leaderboard statistics
  async getLeaderboardStats(eventId?: string): Promise<LeaderboardStats> {
    try {
      console.log('Getting leaderboard statistics for event:', eventId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      let filteredLeaderboards = this.leaderboards;
      
      if (eventId) {
        filteredLeaderboards = this.leaderboards.filter(lb => lb.eventId === eventId);
      }
      
      const allEntries = filteredLeaderboards.flatMap(lb => lb.entries);
      const totalEntries = allEntries.length;
      const totalClubs = new Set(allEntries.map(entry => entry.club)).size;
      const totalCategories = new Set(allEntries.map(entry => entry.category)).size;
      const lastPublishedAt = filteredLeaderboards.length > 0 
        ? Math.max(...filteredLeaderboards.map(lb => new Date(lb.publishedAt).getTime()))
        : undefined;
      const viewCount = filteredLeaderboards.reduce((sum, lb) => sum + lb.viewCount, 0);
      
      return {
        totalEntries,
        totalClubs,
        totalCategories,
        lastPublishedAt: lastPublishedAt ? new Date(lastPublishedAt).toISOString() : undefined,
        viewCount
      };
    } catch (error: any) {
      console.error('Error getting leaderboard statistics:', error);
      throw new Error(error.message || 'Failed to get leaderboard statistics');
    }
  }

  // Get leaderboard entries for an event
  async getLeaderboardEntries(eventId: string): Promise<LeaderboardEntry[]> {
    try {
      console.log('Getting leaderboard entries for event:', eventId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const leaderboard = this.leaderboards.find(lb => lb.eventId === eventId);
      return leaderboard ? leaderboard.entries : [];
    } catch (error: any) {
      console.error('Error getting leaderboard entries:', error);
      throw new Error(error.message || 'Failed to get leaderboard entries');
    }
  }

  // Update leaderboard visibility
  async updateLeaderboardVisibility(id: string, isPublic: boolean): Promise<PublishedLeaderboard> {
    try {
      console.log('Updating leaderboard visibility:', id, isPublic);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const leaderboardIndex = this.leaderboards.findIndex(lb => lb.id === id);
      if (leaderboardIndex === -1) {
        throw new Error('Leaderboard not found');
      }
      
      this.leaderboards[leaderboardIndex] = {
        ...this.leaderboards[leaderboardIndex],
        isPublic
      };
      
      return this.leaderboards[leaderboardIndex];
    } catch (error: any) {
      console.error('Error updating leaderboard visibility:', error);
      throw new Error(error.message || 'Failed to update leaderboard visibility');
    }
  }
}

export default new LeaderboardService();