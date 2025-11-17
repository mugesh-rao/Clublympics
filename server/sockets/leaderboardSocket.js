const logger = require('../utils/logger');
// Service removed - simplified version
// const leaderboardService = require('../service/leaderboardService');

/**
 * Leaderboard socket handler for real-time leaderboard updates
 */
class LeaderboardSocket {
  constructor() {
    this.leaderboardCache = new Map(); // Cache leaderboards by event/category
    this.subscribers = new Map(); // Track subscribers to specific leaderboards
  }

  /**
   * Initialize leaderboard socket handlers
   * @param {Object} io - Socket.IO instance
   */
  initialize(io) {
    io.on('connection', (socket) => {
      logger.info(`User connected to leaderboard socket: ${socket.id}`);

      // Subscribe to leaderboard
      socket.on('subscribe-leaderboard', async (data) => {
        try {
          const { type, eventId, category, gender, ageGroup, period = 'all' } = data;
          
          if (!type) {
            socket.emit('error', { message: 'Leaderboard type is required' });
            return;
          }

          // Create subscription key
          const subscriptionKey = this.createSubscriptionKey(type, eventId, category, gender, ageGroup, period);
          
          // Add to subscribers list
          if (!this.subscribers.has(subscriptionKey)) {
            this.subscribers.set(subscriptionKey, new Set());
          }
          this.subscribers.get(subscriptionKey).add(socket.id);

          // Join socket room
          socket.join(`leaderboard-${subscriptionKey}`);
          socket.subscriptionKey = subscriptionKey;

          // Get or fetch leaderboard data - simplified
          let leaderboardData = this.leaderboardCache.get(subscriptionKey);
          
          if (!leaderboardData) {
            // const filters = { eventId, category, gender, ageGroup, period };
            
            // Simplified - return empty leaderboard
            leaderboardData = [];
            
            // Cache the data
            this.leaderboardCache.set(subscriptionKey, {
              data: leaderboardData,
              lastUpdated: new Date()
            });
          }

          // Send current leaderboard to user
          socket.emit('leaderboard-updated', {
            type,
            subscriptionKey,
            data: leaderboardData.data || leaderboardData,
            lastUpdated: this.leaderboardCache.get(subscriptionKey).lastUpdated
          });

          logger.info(`User ${socket.id} subscribed to leaderboard: ${subscriptionKey}`);
        } catch (error) {
          logger.error('Subscribe leaderboard error:', error);
          socket.emit('error', { message: 'Failed to subscribe to leaderboard' });
        }
      });

      // Unsubscribe from leaderboard
      socket.on('unsubscribe-leaderboard', (data) => {
        try {
          const { subscriptionKey } = data;
          
          if (!subscriptionKey) {
            socket.emit('error', { message: 'Subscription key is required' });
            return;
          }

          // Remove from subscribers list
          if (this.subscribers.has(subscriptionKey)) {
            this.subscribers.get(subscriptionKey).delete(socket.id);
            
            // Clean up if no subscribers left
            if (this.subscribers.get(subscriptionKey).size === 0) {
              this.subscribers.delete(subscriptionKey);
              this.leaderboardCache.delete(subscriptionKey);
            }
          }

          // Leave socket room
          socket.leave(`leaderboard-${subscriptionKey}`);
          
          socket.emit('leaderboard-unsubscribed', { subscriptionKey });
          logger.info(`User ${socket.id} unsubscribed from leaderboard: ${subscriptionKey}`);
        } catch (error) {
          logger.error('Unsubscribe leaderboard error:', error);
          socket.emit('error', { message: 'Failed to unsubscribe from leaderboard' });
        }
      });

      // Get user position in leaderboard
      socket.on('get-user-position', async (data) => {
        try {
          const { userId, type, eventId, category, gender, ageGroup, period = 'all' } = data;
          
          if (!userId || !type) {
            socket.emit('error', { message: 'User ID and leaderboard type are required' });
            return;
          }

          // const filters = { eventId, category, gender, ageGroup, period };
          
          // Simplified - return default position
          const position = { rank: 0, points: 0 };

          socket.emit('user-position', {
            userId,
            type,
            position
          });
        } catch (error) {
          logger.error('Get user position error:', error);
          socket.emit('error', { message: 'Failed to get user position' });
        }
      });

      // Get leaderboard statistics
      socket.on('get-leaderboard-stats', async (data) => {
        try {
          const { type, eventId, category, gender, ageGroup, period = 'all' } = data;
          
          if (!type) {
            socket.emit('error', { message: 'Leaderboard type is required' });
            return;
          }

          // const filters = { eventId, category, gender, ageGroup, period };
          
          // Simplified - return default stats
          const stats = { total: 0, average: 0 };
          
          socket.emit('leaderboard-stats', {
            type,
            stats
          });
        } catch (error) {
          logger.error('Get leaderboard stats error:', error);
          socket.emit('error', { message: 'Failed to get leaderboard statistics' });
        }
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        try {
          if (socket.subscriptionKey) {
            // Remove from all subscriptions
            this.subscribers.forEach((subscribers, key) => {
              subscribers.delete(socket.id);
              
              // Clean up if no subscribers left
              if (subscribers.size === 0) {
                this.subscribers.delete(key);
                this.leaderboardCache.delete(key);
              }
            });

            logger.info(`User ${socket.id} disconnected from leaderboard socket`);
          }
        } catch (error) {
          logger.error('Disconnect error:', error);
        }
      });
    });
  }

  /**
   * Create subscription key from parameters
   * @param {string} type - Leaderboard type
   * @param {string} eventId - Event ID (optional)
   * @param {string} category - Category (optional)
   * @param {string} gender - Gender (optional)
   * @param {string} ageGroup - Age group (optional)
   * @param {string} period - Period (optional)
   * @returns {string} Subscription key
   */
  createSubscriptionKey(type, eventId, category, gender, ageGroup, period) {
    const parts = [type];
    if (eventId) parts.push(eventId);
    if (category) parts.push(category);
    if (gender) parts.push(gender);
    if (ageGroup) parts.push(ageGroup);
    if (period && period !== 'all') parts.push(period);
    
    return parts.join(':');
  }

  /**
   * Update leaderboard and notify subscribers
   * @param {string} type - Leaderboard type
   * @param {string} eventId - Event ID (optional)
   * @param {Object} filters - Additional filters
   * @param {Object} io - Socket.IO instance
   */
  async updateLeaderboard(type, eventId, filters, io) {
    try {
      const { category, gender, ageGroup, period = 'all' } = filters;
      const subscriptionKey = this.createSubscriptionKey(type, eventId, category, gender, ageGroup, period);
      
      // Check if there are subscribers
      if (!this.subscribers.has(subscriptionKey) || this.subscribers.get(subscriptionKey).size === 0) {
        return;
      }

      // Fetch updated leaderboard data - simplified
      // let leaderboardData;
      // switch (type) {
      //   case 'event':
      //     leaderboardData = await leaderboardService.getEventLeaderboard(eventId, filters);
      //     break;
      //   case 'global':
      //     leaderboardData = await leaderboardService.getGlobalLeaderboard(filters);
      //     break;
      //   case 'club':
      //     leaderboardData = await leaderboardService.getClubLeaderboard(eventId, filters);
      //     break;
      //   default:
      //     leaderboardData = await leaderboardService.getLeaderboard(filters);
      // }
      const leaderboardData = [];

      // Update cache
      this.leaderboardCache.set(subscriptionKey, {
        data: leaderboardData,
        lastUpdated: new Date()
      });

      // Notify all subscribers
      io.to(`leaderboard-${subscriptionKey}`).emit('leaderboard-updated', {
        type,
        subscriptionKey,
        data: leaderboardData.data || leaderboardData,
        lastUpdated: new Date()
      });

      logger.info(`Leaderboard updated for ${subscriptionKey}`);
    } catch (error) {
      logger.error('Update leaderboard error:', error);
    }
  }

  /**
   * Update specific user's position and notify relevant subscribers
   * @param {string} userId - User ID
   * @param {string} type - Leaderboard type
   * @param {string} eventId - Event ID (optional)
   * @param {Object} filters - Additional filters
   * @param {Object} io - Socket.IO instance
   */
  async updateUserPosition(userId, type, eventId, filters, io) {
    try {
      const { category, gender, ageGroup, period = 'all' } = filters;
      const subscriptionKey = this.createSubscriptionKey(type, eventId, category, gender, ageGroup, period);
      
      // Check if there are subscribers
      if (!this.subscribers.has(subscriptionKey)) {
        return;
      }

      // Get user's new position - simplified
      // let position;
      // switch (type) {
      //   case 'event':
      //     position = await leaderboardService.getUserEventPosition(userId, eventId, filters);
      //     break;
      //   case 'global':
      //     position = await leaderboardService.getUserGlobalPosition(userId, filters);
      //     break;
      //   case 'club':
      //     position = await leaderboardService.getUserClubPosition(userId, eventId, filters);
      //     break;
      //   default:
      //     position = await leaderboardService.getUserPosition(userId, filters);
      // }
      const position = { rank: 0, points: 0 };

      // Notify subscribers
      io.to(`leaderboard-${subscriptionKey}`).emit('user-position-updated', {
        userId,
        type,
        position
      });

      logger.info(`User position updated for ${userId} in ${subscriptionKey}`);
    } catch (error) {
      logger.error('Update user position error:', error);
    }
  }

  /**
   * Get cached leaderboard data
   * @param {string} subscriptionKey - Subscription key
   * @returns {Object|null} Cached leaderboard data
   */
  getCachedLeaderboard(subscriptionKey) {
    const cached = this.leaderboardCache.get(subscriptionKey);
    if (cached) {
      // Check if cache is still valid (5 minutes)
      const now = new Date();
      const cacheAge = now - cached.lastUpdated;
      if (cacheAge < 5 * 60 * 1000) { // 5 minutes
        return cached.data;
      }
    }
    return null;
  }

  /**
   * Clear leaderboard cache
   * @param {string} subscriptionKey - Subscription key (optional, clears all if not provided)
   */
  clearCache(subscriptionKey = null) {
    if (subscriptionKey) {
      this.leaderboardCache.delete(subscriptionKey);
      logger.info(`Cleared cache for ${subscriptionKey}`);
    } else {
      this.leaderboardCache.clear();
      logger.info('Cleared all leaderboard cache');
    }
  }

  /**
   * Get subscription statistics
   * @returns {Object} Subscription statistics
   */
  getSubscriptionStats() {
    const stats = {
      totalSubscriptions: 0,
      subscriptionsByType: {},
      cacheSize: this.leaderboardCache.size
    };

    this.subscribers.forEach((subscribers, key) => {
      const [type] = key.split(':');
      stats.totalSubscriptions += subscribers.size;
      
      if (!stats.subscriptionsByType[type]) {
        stats.subscriptionsByType[type] = 0;
      }
      stats.subscriptionsByType[type] += subscribers.size;
    });

    return stats;
  }
}

module.exports = new LeaderboardSocket();