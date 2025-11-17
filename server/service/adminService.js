const User = require('../models/User');
const Event = require('../models/Event');
const Club = require('../models/Club');
const Sponsor = require('../models/Sponsor');
const Registration = require('../models/Registration');
const Result = require('../models/Result');
const excelService = require('../utils/excelService');
const emailService = require('../utils/emailService');
const logger = require('../utils/logger');
const { 
  NotFoundError, 
  ValidationError, 
  ConflictError 
} = require('../middleware/errorHandler');

/**
 * Admin service for administrative operations
 */
class AdminService {
  /**
   * Import users from Excel file
   * @param {Buffer} fileBuffer - Excel file buffer
   * @param {string} importedBy - Admin user ID
   * @returns {Promise<Object>} Import results
   */
  async importUsers(fileBuffer, importedBy) {
    try {
      const userData = await excelService.parseUserRegistrationData(fileBuffer);
      
      const imported = [];
      const errors = [];
      const duplicates = [];

      for (let i = 0; i < userData.length; i++) {
        const user = userData[i];
        
        try {
          // Check if user already exists
          const existingUser = await User.findOne({ email: user.email });
          
          if (existingUser) {
            duplicates.push({
              row: i + 2,
              email: user.email,
              reason: 'User already exists',
            });
            continue;
          }

          // Create new user
          const newUser = new User({
            firebaseUid: `imported_${Date.now()}_${i}`, // Temporary UID
            email: user.email,
            name: user.name,
            phone: user.phone,
            dateOfBirth: user.dateOfBirth,
            role: 'athlete',
            isEmailVerified: false,
            emergencyContact: user.emergencyContact,
          });

          await newUser.save();
          imported.push(newUser);
        } catch (error) {
          errors.push({
            row: i + 2,
            email: user.email,
            error: error.message,
          });
        }
      }

      logger.info(`Users import completed: ${imported.length} imported, ${errors.length} errors, ${duplicates.length} duplicates`);

      return {
        imported: imported.length,
        errors,
        duplicates,
        total: userData.length,
      };
    } catch (error) {
      logger.error('Import users failed:', error);
      throw error;
    }
  }

  /**
   * Get admin dashboard statistics
   * @returns {Promise<Object>} Dashboard statistics
   */
  async getDashboardStatistics() {
    try {
      const [
        userStats,
        eventStats,
        clubStats,
        sponsorStats,
      ] = await Promise.all([
        this.getUserStatistics(),
        this.getEventStatistics(),
        this.getClubStatistics(),
        this.getSponsorStatistics(),
      ]);

      return {
        users: userStats,
        events: eventStats,
        clubs: clubStats,
        sponsors: sponsorStats,
        recentActivity: await this.getRecentActivity(),
      };
    } catch (error) {
      logger.error('Get dashboard statistics failed:', error);
      throw error;
    }
  }

  /**
   * Get user statistics
   * @returns {Promise<Object>} User statistics
   */
  async getUserStatistics() {
    try {
      const totalUsers = await User.countDocuments();
      const activeUsers = await User.countDocuments({ isActive: true });
      const verifiedUsers = await User.countDocuments({ isEmailVerified: true });
      const athletes = await User.countDocuments({ role: 'athlete' });
      const admins = await User.countDocuments({ 
        role: { $in: ['admin', 'super_admin'] } 
      });

      const recentUsers = await User.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .select('name email createdAt role');

      return {
        total: totalUsers,
        active: activeUsers,
        verified: verifiedUsers,
        athletes: athletes,
        admins: admins,
        recent: recentUsers,
      };
    } catch (error) {
      logger.error('Get user statistics failed:', error);
      throw error;
    }
  }

  /**
   * Get event statistics
   * @returns {Promise<Object>} Event statistics
   */
  async getEventStatistics() {
    try {
      const totalEvents = await Event.countDocuments();
      const upcomingEvents = await Event.countDocuments({ status: 'upcoming' });
      const ongoingEvents = await Event.countDocuments({ status: 'ongoing' });
      const completedEvents = await Event.countDocuments({ status: 'completed' });
      const cancelledEvents = await Event.countDocuments({ status: 'cancelled' });

      const recentEvents = await Event.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .select('name date city status');

      return {
        total: totalEvents,
        upcoming: upcomingEvents,
        ongoing: ongoingEvents,
        completed: completedEvents,
        cancelled: cancelledEvents,
        recent: recentEvents,
      };
    } catch (error) {
      logger.error('Get event statistics failed:', error);
      throw error;
    }
  }

  /**
   * Get club statistics
   * @returns {Promise<Object>} Club statistics
   */
  async getClubStatistics() {
    try {
      const totalClubs = await Club.countDocuments();
      const activeClubs = await Club.countDocuments({ isActive: true });
      const verifiedClubs = await Club.countDocuments({ isVerified: true });
      const clubsWithTerritory = await Club.countDocuments({ 'territory.owned': true });

      const recentClubs = await Club.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .select('name city createdAt');

      return {
        total: totalClubs,
        active: activeClubs,
        verified: verifiedClubs,
        withTerritory: clubsWithTerritory,
        recent: recentClubs,
      };
    } catch (error) {
      logger.error('Get club statistics failed:', error);
      throw error;
    }
  }

  /**
   * Get sponsor statistics
   * @returns {Promise<Object>} Sponsor statistics
   */
  async getSponsorStatistics() {
    try {
      const totalSponsors = await Sponsor.countDocuments();
      const activeSponsors = await Sponsor.countDocuments({ isActive: true });
      const verifiedSponsors = await Sponsor.countDocuments({ isVerified: true });
      const sponsorsWithActiveContract = await Sponsor.countDocuments({ 'contract.isActive': true });

      const recentSponsors = await Sponsor.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .select('name tier createdAt');

      return {
        total: totalSponsors,
        active: activeSponsors,
        verified: verifiedSponsors,
        withActiveContract: sponsorsWithActiveContract,
        recent: recentSponsors,
      };
    } catch (error) {
      logger.error('Get sponsor statistics failed:', error);
      throw error;
    }
  }

  /**
   * Get recent activity
   * @returns {Promise<Array>} Recent activities
   */
  async getRecentActivity() {
    try {
      const recentRegistrations = await Registration.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('user', 'name email')
        .populate('event', 'name date')
        .select('createdAt status user event');

      const recentResults = await Result.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('user', 'name email')
        .populate('event', 'name date')
        .select('createdAt position user event');

      const recentClubs = await Club.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name city createdAt');

      return {
        registrations: recentRegistrations,
        results: recentResults,
        clubs: recentClubs,
      };
    } catch (error) {
      logger.error('Get recent activity failed:', error);
      throw error;
    }
  }

  /**
   * Manage user roles
   * @param {string} userId - User ID
   * @param {string} role - New role
   * @param {string} updatedBy - Admin user ID
   * @returns {Promise<Object>} Updated user
   */
  async manageUserRole(userId, role, updatedBy) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new NotFoundError('User');
      }

      const validRoles = ['athlete', 'admin', 'super_admin'];
      if (!validRoles.includes(role)) {
        throw new ValidationError('Invalid role');
      }

      user.role = role;
      await user.save();

      // Update Firebase custom claims
      const firebaseService = require('../utils/firebaseService');
      await firebaseService.setCustomClaims(user.firebaseUid, { role });

      logger.info(`User role updated: ${userId} -> ${role}`);
      return user;
    } catch (error) {
      logger.error('Manage user role failed:', error);
      throw error;
    }
  }

  /**
   * Verify club
   * @param {string} clubId - Club ID
   * @param {string} verifiedBy - Admin user ID
   * @returns {Promise<Object>} Verified club
   */
  async verifyClub(clubId, verifiedBy) {
    try {
      const club = await Club.findById(clubId);
      if (!club) {
        throw new NotFoundError('Club');
      }

      await club.verify(verifiedBy);
      logger.info(`Club verified: ${clubId}`);

      return club;
    } catch (error) {
      logger.error('Verify club failed:', error);
      throw error;
    }
  }

  /**
   * Manage club territory
   * @param {string} clubId - Club ID
   * @param {Object} territoryData - Territory data
   * @param {string} updatedBy - Admin user ID
   * @returns {Promise<Object>} Updated club
   */
  async manageClubTerritory(clubId, territoryData, updatedBy) {
    try {
      const club = await Club.findById(clubId);
      if (!club) {
        throw new NotFoundError('Club');
      }

      if (territoryData.owned) {
        await club.acquireTerritory();
      } else {
        await club.loseTerritory();
      }

      logger.info(`Club territory updated: ${clubId} -> ${territoryData.owned ? 'owned' : 'lost'}`);
      return club;
    } catch (error) {
      logger.error('Manage club territory failed:', error);
      throw error;
    }
  }

  /**
   * Manage sponsor verification
   * @param {string} sponsorId - Sponsor ID
   * @param {boolean} verified - Verification status
   * @param {string} verifiedBy - Admin user ID
   * @returns {Promise<Object>} Updated sponsor
   */
  async manageSponsorVerification(sponsorId, verified, verifiedBy) {
    try {
      const sponsor = await Sponsor.findById(sponsorId);
      if (!sponsor) {
        throw new NotFoundError('Sponsor');
      }

      if (verified) {
        await sponsor.verify(verifiedBy);
      } else {
        sponsor.isVerified = false;
        sponsor.verifiedAt = null;
        sponsor.verifiedBy = null;
        await sponsor.save();
      }

      logger.info(`Sponsor verification updated: ${sponsorId} -> ${verified}`);
      return sponsor;
    } catch (error) {
      logger.error('Manage sponsor verification failed:', error);
      throw error;
    }
  }

  /**
   * Export system data
   * @param {string} dataType - Type of data to export
   * @param {Object} options - Export options
   * @returns {Promise<Object>} Export data
   */
  async exportSystemData(dataType, options = {}) {
    try {
      switch (dataType) {
        case 'users':
          const users = await User.find({})
            .select('name email phone role createdAt isActive')
            .limit(10000);
          return await excelService.exportUserData(users);
        
        case 'events':
          const events = await Event.find({})
            .select('name date city status createdAt')
            .limit(10000);
          return await excelService.exportEventData(events);
        
        case 'clubs':
          const clubs = await Club.find({})
            .select('name city isActive createdAt')
            .limit(10000);
          return await excelService.exportClubData(clubs);
        
        case 'results':
          const results = await Result.find({})
            .populate('user', 'name email')
            .populate('event', 'name date')
            .populate('club', 'name city')
            .limit(10000);
          return await excelService.exportRaceResults(results);
        
        case 'sponsors':
          const sponsors = await Sponsor.find({})
            .select('name tier isActive createdAt')
            .limit(10000);
          return await excelService.exportSponsorData(sponsors);
        
        default:
          throw new ValidationError('Invalid data type for export');
      }
    } catch (error) {
      logger.error('Export system data failed:', error);
      throw error;
    }
  }

  /**
   * Send bulk emails
   * @param {Array} recipients - Email recipients
   * @param {string} template - Email template
   * @param {Object} data - Email data
   * @returns {Promise<Object>} Send results
   */
  async sendBulkEmails(recipients, template, data) {
    try {
      const results = {
        sent: 0,
        failed: 0,
        errors: [],
      };

      for (const recipient of recipients) {
        try {
          switch (template) {
            case 'event_reminder':
              await emailService.sendEventReminder({
                ...data,
                ...recipient,
              });
              break;
            
            case 'result_notification':
              await emailService.sendResultNotification({
                ...data,
                ...recipient,
              });
              break;
            
            case 'registration_confirmation':
              await emailService.sendRegistrationConfirmation({
                ...data,
                ...recipient,
              });
              break;
            
            default:
              await emailService.sendEmail({
                to: recipient.email,
                subject: data.subject || 'Clublympics Notification',
                html: data.message || '',
              });
          }
          
          results.sent++;
        } catch (error) {
          results.failed++;
          results.errors.push({
            email: recipient.email,
            error: error.message,
          });
        }
      }

      logger.info(`Bulk email completed: ${results.sent} sent, ${results.failed} failed`);
      return results;
    } catch (error) {
      logger.error('Send bulk emails failed:', error);
      throw error;
    }
  }

  /**
   * Get system health status
   * @returns {Promise<Object>} System health
   */
  async getSystemHealth() {
    try {
      const now = new Date();
      
      // Check database connections
      const mongoose = require('mongoose');
      const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
      
      // Check recent activity
      const recentActivity = await this.getRecentActivity();
      
      // Check system metrics
      const metrics = {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: now,
      };

      return {
        status: 'healthy',
        database: dbStatus,
        recentActivity,
        metrics,
      };
    } catch (error) {
      logger.error('Get system health failed:', error);
      throw error;
    }
  }

  /**
   * Cleanup old data
   * @param {Object} options - Cleanup options
   * @returns {Promise<Object>} Cleanup results
   */
  async cleanupOldData(options = {}) {
    try {
      const {
        days = 30,
        dryRun = false,
      } = options;

      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);

      const results = {
        deletedRegistrations: 0,
        deletedResults: 0,
        deletedTempFiles: 0,
      };

      if (!dryRun) {
        // Delete old registrations
        const deletedRegistrations = await Registration.deleteMany({
          createdAt: { $lt: cutoffDate },
          status: 'cancelled',
        });
        results.deletedRegistrations = deletedRegistrations.deletedCount;

        // Delete old unverified results
        const deletedResults = await Result.deleteMany({
          createdAt: { $lt: cutoffDate },
          verified: false,
        });
        results.deletedResults = deletedResults.deletedCount;

        // Clean up temp files (implementation depends on file system)
        const fs = require('fs');
        const path = require('path');
        const tempDir = path.join(__dirname, '../uploads/temp');
        
        if (fs.existsSync(tempDir)) {
          const files = fs.readdirSync(tempDir);
          for (const file of files) {
            const filePath = path.join(tempDir, file);
            const stats = fs.statSync(filePath);
            
            if (stats.mtime < cutoffDate) {
              fs.unlinkSync(filePath);
              results.deletedTempFiles++;
            }
          }
        }
      }

      logger.info(`Cleanup completed: ${JSON.stringify(results)}`);
      return results;
    } catch (error) {
      logger.error('Cleanup old data failed:', error);
      throw error;
    }
  }
}

module.exports = new AdminService();