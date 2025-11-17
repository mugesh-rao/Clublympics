const User = require('../models/User');
const Club = require('../models/Club');
const Result = require('../models/Result');
const Event = require('../models/Event');
const logger = require('../utils/logger');
const { 
  NotFoundError, 
  ValidationError 
} = require('../middleware/errorHandler');

/**
 * Leaderboard service for managing leaderboards and rankings
 */
class LeaderboardService {
  /**
   * Get individual leaderboard
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Leaderboard data
   */
  async getIndividualLeaderboard(options = {}) {
    try {
      const {
        city = null,
        club = null,
        event = null,
        timeRange = 'all',
        limit = 100,
        page = 1,
        sortBy = 'totalPoints',
        sortOrder = 'desc',
      } = options;

      // Build query
      const matchStage = { 
        isActive: true, 
        role: 'athlete' 
      };
      
      // Add city filter
      if (city) {
        matchStage['club.city'] = city;
      }
      
      // Add club filter
      if (club) {
        matchStage['club._id'] = club;
      }
      
      // Add time range filter
      if (timeRange && timeRange !== 'all') {
        const dateFilter = this.getDateFilter(timeRange);
        matchStage.createdAt = dateFilter;
      }

      // Add event filter
      if (event) {
        matchStage['results.event'] = event;
      }

      const leaderboard = await User.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: 'clubs',
            localField: 'club',
            foreignField: '_id',
            as: 'clubInfo',
          },
        },
        { $unwind: '$clubInfo' },
        {
          $lookup: {
            from: 'results',
            localField: '_id',
            foreignField: 'user',
            as: 'userResults',
          },
        },
        {
          $addFields: {
            completedEvents: {
              $size: {
                $filter: {
                  input: '$userResults',
                  cond: { $eq: ['$$this.status', 'completed'] },
                },
              },
            },
            totalPoints: {
              $sum: '$userResults.points',
            },
            bestPosition: {
              $min: '$userResults.position',
            },
            podiumFinishes: {
              $sum: {
                $cond: [{ $lte: ['$userResults.position', 3] }, 1, 0],
              },
            },
            totalTime: {
              $sum: '$userResults.totalTimeInSeconds',
            },
            averageTime: {
              $avg: '$userResults.totalTimeInSeconds',
            },
          },
        },
        {
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            profilePicture: 1,
            totalPoints: 1,
            completedEvents: 1,
            bestPosition: 1,
            podiumFinishes: 1,
            totalTime: 1,
            averageTime: 1,
            'clubInfo.name': 1,
            'clubInfo.city': 1,
            'clubInfo.logo': 1,
          },
        },
        { $sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit },
      ]);

      // Get total count for pagination
      const countPipeline = [...pipeline];
      countPipeline.pop(); // Remove $skip and $limit for count
      countPipeline.push({ $count: 'total' });
      
      const [countResult] = await User.aggregate(countPipeline);
      const total = countResult.total;

      return {
        leaderboard,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
        filters: {
          city,
          club,
          event,
          timeRange,
        },
      };
    } catch (error) {
      logger.error('Get individual leaderboard failed:', error);
      throw error;
    }
  }

  /**
   * Get club leaderboard
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Club leaderboard data
   */
  async getClubLeaderboard(options = {}) {
    try {
      const {
        city = null,
        timeRange = 'all',
        limit = 50,
        page = 1,
        sortBy = 'totalPoints',
        sortOrder = 'desc',
      } = options;

      // Build query
      const matchStage = { 
        isActive: true, 
        isVerified: true 
      };
      
      // Add city filter
      if (city) {
        matchStage.city = city;
      }
      
      // Add time range filter
      if (timeRange && timeRange !== 'all') {
        const dateFilter = this.getDateFilter(timeRange);
        matchStage.createdAt = dateFilter;
      }

      const leaderboard = await Club.aggregate([
        { $match: matchStage },
        {
          $lookup: {
            from: 'users',
            localField: 'members.user',
            foreignField: '_id',
            as: 'members',
          },
        },
        { $unwind: '$members' },
        {
          $match: { 'members.isActive': true },
        },
        {
          $lookup: {
            from: 'results',
            localField: 'members.user',
            foreignField: 'user',
            as: 'memberResults',
          },
        },
        {
          $addFields: {
            memberCompletedEvents: {
              $size: {
                $filter: {
                  input: '$memberResults',
                  cond: { $eq: ['$$this.status', 'completed'] },
                },
              },
            },
            memberTotalPoints: {
              $sum: '$memberResults.points',
            },
            memberBestPosition: {
              $min: '$memberResults.position',
            },
            memberPodiumFinishes: {
              $sum: {
                $cond: [{ $lte: ['$memberResults.position', 3] }, 1, 0],
              },
            },
          },
        },
        {
          $group: {
            _id: '$_id',
            name: { $first: '$name' },
            city: { $first: '$city' },
            logo: { $first: '$logo' },
            totalMembers: { $sum: 1 },
            activeMembers: {
              $sum: { $cond: ['$members.isActive', 1, 0] },
            },
            totalPoints: { $sum: '$memberTotalPoints' },
            completedEvents: { $sum: '$memberCompletedEvents' },
            bestPosition: { $min: '$memberBestPosition' },
            podiumFinishes: { $sum: '$memberPodiumFinishes' },
          },
        },
        { $sort: { [sortBy]: sortOrder === 'desc' ? -1 : 1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit },
      ]);

      // Get total count for pagination
      const countPipeline = [...pipeline];
      countPipeline.pop(); // Remove $skip and $limit for count
      countPipeline.push({ $count: 'total' });
      
      const [countResult] = await Club.aggregate(countPipeline);
      const total = countResult.total;

      return {
        leaderboard,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
        filters: {
          city,
          timeRange,
        },
      };
    } catch (error) {
      logger.error('Get club leaderboard failed:', error);
      throw error;
    }
  }

  /**
   * Get event leaderboard
   * @param {string} eventId - Event ID
   * @returns {Promise<Object>} Event leaderboard data
   */
  async getEventLeaderboard(eventId) {
    try {
      const event = await Event.findById(eventId);
      if (!event) {
        throw new NotFoundError('Event');
      }

      const leaderboard = await Result.find({
        event: eventId,
        status: 'completed',
        verified: true,
      })
        .populate('user', 'name email profilePicture')
        .populate('club', 'name city logo')
        .sort({ position: 1 });

      return {
        event,
        leaderboard,
      };
    } catch (error) {
      logger.error('Get event leaderboard failed:', error);
      throw error;
    }
  }

  /**
   * Get city rankings
   * @param {Object} options - Query options
   * @returns {Promise<Object>} City rankings data
   */
  async getCityRankings(options = {}) {
    try {
      const {
        timeRange = 'all',
        limit = 10,
      } = options;

      // Get individual rankings by city
      const individualRankings = await User.aggregate([
        {
          $match: {
            isActive: true,
            role: 'athlete',
            'club.city': { $ne: null },
          },
        },
        {
          $lookup: {
            from: 'clubs',
            localField: 'club',
            foreignField: '_id',
            as: 'clubInfo',
          },
        },
        {
          $group: {
            _id: '$clubInfo.city',
            totalAthletes: { $sum: 1 },
            totalPoints: { $sum: '$totalPoints' },
            bestAthlete: {
              $first: {
                $sort: { totalPoints: -1 },
              },
            },
            topAthletes: {
              $push: {
                $sort: { totalPoints: -1 },
                $limit: 3,
              },
            },
          },
        },
        { $sort: { totalPoints: -1 } },
        { $limit: limit },
      ]);

      // Get club rankings by city
      const clubRankings = await Club.aggregate([
        {
          $match: {
            isActive: true,
            isVerified: true,
          },
        },
        {
          $group: {
            _id: '$city',
            totalClubs: { $sum: 1 },
            totalPoints: { $sum: '$statistics.totalPoints' },
            bestClub: {
              $first: {
                $sort: { 'statistics.totalPoints': -1 },
              },
            },
            topClubs: {
              $push: {
                $sort: { 'statistics.totalPoints': -1 },
                $limit: 3,
              },
            },
          },
        },
        { $sort: { totalPoints: -1 } },
        { $limit: limit },
      ]);

      return {
        individualRankings,
        clubRankings,
        filters: {
          timeRange,
        },
      };
    } catch (error) {
      logger.error('Get city rankings failed:', error);
      throw error;
    }
  }

  /**
   * Get user ranking in context
   * @param {string} userId - User ID
   * @param {Object} context - Ranking context
   * @returns {Promise<Object>} User ranking data
   */
  async getUserRanking(userId, context = {}) {
    try {
      const {
        type = 'overall', // 'overall', 'city', 'club', 'event'
        city = null,
        club = null,
        event = null,
      } = context;

      const user = await User.findById(userId);
      if (!user) {
        throw new NotFoundError('User');
      }

      let ranking;

      switch (type) {
        case 'overall':
          ranking = await this.getOverallUserRanking(userId);
          break;
        
        case 'city':
          if (!city) {
            throw new ValidationError('City is required for city ranking');
          }
          ranking = await this.getCityUserRanking(userId, city);
          break;
        
        case 'club':
          if (!club) {
            throw new ValidationError('Club is required for club ranking');
          }
          ranking = await this.getClubUserRanking(userId, club);
          break;
        
        case 'event':
          if (!event) {
            throw new ValidationError('Event is required for event ranking');
          }
          ranking = await this.getEventUserRanking(userId, event);
          break;
        
        default:
          throw new ValidationError('Invalid ranking type');
      }

      return {
        user: user.toSafeObject(),
        ranking,
        context,
      };
    } catch (error) {
      logger.error('Get user ranking failed:', error);
      throw error;
    }
  }

  /**
   * Get overall user ranking
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Overall ranking data
   */
  async getOverallUserRanking(userId) {
    try {
      const leaderboard = await User.getLeaderboard(1000);
      const position = leaderboard.findIndex(u => u._id.toString() === userId) + 1;
      
      return {
        type: 'overall',
        position,
        totalUsers: leaderboard.length,
        percentile: Math.round((position / leaderboard.length) * 100),
      };
    } catch (error) {
      logger.error('Get overall user ranking failed:', error);
      throw error;
    }
  }

  /**
   * Get city user ranking
   * @param {string} userId - User ID
   * @param {string} city - City name
   * @returns {Promise<Object>} City ranking data
   */
  async getCityUserRanking(userId, city) {
    try {
      const cityRankings = await this.getCityRankings({ city, limit: 1000 });
      const userRanking = cityRankings.individualRankings.find(r => r._id === userId);
      
      if (!userRanking) {
        throw new NotFoundError('User not found in city rankings');
      }

      return {
        type: 'city',
        city,
        position: userRanking.position,
        totalAthletes: cityRankings.individualRankings.length,
        percentile: Math.round((userRanking.position / cityRankings.individualRankings.length) * 100),
      };
    } catch (error) {
      logger.error('Get city user ranking failed:', error);
      throw error;
    }
  }

  /**
   * Get club user ranking
   * @param {string} userId - User ID
   * @param {string} clubId - Club ID
   * @returns {Promise<Object>} Club ranking data
   */
  async getClubUserRanking(userId, clubId) {
    try {
      const club = await Club.findById(clubId);
      if (!club) {
        throw new NotFoundError('Club');
      }

      const clubLeaderboard = await Club.getLeaderboard(1000);
      const clubPosition = clubLeaderboard.findIndex(c => c._id.toString() === clubId) + 1;
      
      // Get user's position within the club
      const user = await User.findById(userId);
      const userPosition = user ? userPosition : null;
      
      return {
        type: 'club',
        club: club.name,
        clubPosition,
        userPosition,
        totalClubs: clubLeaderboard.length,
        percentile: Math.round((clubPosition / clubLeaderboard.length) * 100),
      };
    } catch (error) {
      logger.error('Get club user ranking failed:', error);
      throw error;
    }
  }

  /**
   * Get event user ranking
   * @param {string} userId - User ID
   * @param {string} eventId - Event ID
   * @returns {Promise<Object>} Event ranking data
   */
  async getEventUserRanking(userId, eventId) {
    try {
      const eventLeaderboard = await this.getEventLeaderboard(eventId);
      const userResult = eventLeaderboard.leaderboard.find(r => r.user._id.toString() === userId);
      
      if (!userResult) {
        throw new NotFoundError('User not found in event results');
      }

      return {
        type: 'event',
        event: eventLeaderboard.event.name,
        position: userResult.position,
        totalParticipants: eventLeaderboard.leaderboard.length,
        percentile: Math.round((userResult.position / eventLeaderboard.leaderboard.length) * 100),
      };
    } catch (error) {
      logger.error('Get event user ranking failed:', error);
      throw error;
    }
  }

  /**
   * Get date filter for time-based queries
   * @param {string} timeRange - Time range
   * @returns {Object} Date filter object
   */
  getDateFilter(timeRange) {
    const now = new Date();
    let startDate;

    switch (timeRange) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      
      case 'quarter':
        const quarter = Math.floor(now.getMonth() / 3);
        startDate = new Date(now.getFullYear(), quarter * 3, 1);
        break;
      
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      
      default:
        return null;
    }

    return startDate ? { $gte: startDate } : null;
  }

  /**
   * Calculate leaderboard points
   * @param {number} position - Race position
   * @param {number} totalParticipants - Total participants
   * @returns {number} Points earned
   */
  calculatePoints(position, totalParticipants) {
    if (!position || position > totalParticipants) return 0;
    
    // Points system
    const pointsTable = {
      1: 100,
      2: 80,
      3: 60,
      4: 50,
      5: 40,
      6: 30,
      7: 20,
      8: 15,
      9: 10,
      10: 5,
    };

    return pointsTable[position] || 0;
  }

  /**
   * Get leaderboard trends
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Leaderboard trends
   */
  async getLeaderboardTrends(options = {}) {
    try {
      const {
        type = 'individual', // 'individual', 'club'
        period = 'month', // 'day', 'week', 'month', 'year'
        limit = 12,
      } = options;

      let trends;

      if (type === 'individual') {
        trends = await this.getIndividualTrends(period, limit);
      } else if (type === 'club') {
        trends = await this.getClubTrends(period, limit);
      }

      return {
        type,
        period,
        trends,
      };
    } catch (error) {
      logger.error('Get leaderboard trends failed:', error);
      throw error;
    }
  }

  /**
   * Get individual leaderboard trends
   * @param {string} period - Time period
   * @param {number} limit - Limit
   * @returns {Promise<Array>} Trends data
   */
  async getIndividualTrends(period, limit) {
    try {
      const groupFormat = this.getGroupFormat(period);
      
      const trends = await User.aggregate([
        {
          $match: {
            isActive: true,
            role: 'athlete',
          },
        },
        {
          $group: {
            _id: groupFormat,
            avgPoints: { $avg: '$totalPoints' },
            maxPoints: { $max: '$totalPoints' },
            totalAthletes: { $sum: 1 },
            topAthlete: {
              $first: {
                $sort: { totalPoints: -1 },
              },
            },
          },
        },
        { $sort: { _id: -1 } },
        { $limit: limit },
      ]);

      return trends;
    } catch (error) {
      logger.error('Get individual trends failed:', error);
      throw error;
    }
  }

  /**
   * Get club leaderboard trends
   * @param {string} period - Time period
   * @param {number} limit - Limit
   * @returns {Promise<Array>} Trends data
   */
  async getClubTrends(period, limit) {
    try {
      const groupFormat = this.getGroupFormat(period);
      
      const trends = await Club.aggregate([
        {
          $match: {
            isActive: true,
            isVerified: true,
          },
        },
        {
          $group: {
            _id: groupFormat,
            avgPoints: { $avg: '$statistics.totalPoints' },
            maxPoints: { $max: '$statistics.totalPoints' },
            totalClubs: { $sum: 1 },
            topClub: {
              $first: {
                $sort: { 'statistics.totalPoints': -1 },
              },
            },
          },
        },
        { $sort: { _id: -1 } },
        { $limit: limit },
      ]);

      return trends;
    } catch (error) {
      logger.error('Get club trends failed:', error);
      throw error;
    }
  }

  /**
   * Get group format for aggregation
   * @param {string} period - Time period
   * @returns {Object} Group format
   */
  getGroupFormat(period) {
    switch (period) {
      case 'day':
        return {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' },
        };
      
      case 'week':
        return {
          year: { $year: '$createdAt' },
          week: { $week: '$createdAt' },
        };
      
      case 'month':
        return {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        };
      
      case 'year':
        return {
          year: { $year: '$createdAt' },
        };
      
      default:
        return {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        };
    }
  }
}

module.exports = new LeaderboardService();