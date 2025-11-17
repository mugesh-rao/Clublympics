const logger = require('../utils/logger');
const raceSocket = require('./raceSocket');
const leaderboardSocket = require('./leaderboardSocket');

/**
 * Initialize all Socket.IO handlers
 * @param {Object} io - Socket.IO instance
 */
function initializeSockets(io) {
  try {
    // Initialize race socket handlers
    raceSocket.initialize(io);
    logger.info('Race socket handlers initialized');

    // Initialize leaderboard socket handlers
    leaderboardSocket.initialize(io);
    logger.info('Leaderboard socket handlers initialized');

    // Global connection handler
    io.on('connection', (socket) => {
      logger.info(`New socket connection: ${socket.id}`);

      // Handle general socket events
      socket.on('ping', () => {
        socket.emit('pong', { timestamp: new Date() });
      });

      // Get socket statistics
      socket.on('get-stats', () => {
        const stats = {
          connected: true,
          socketId: socket.id,
          connectedAt: new Date(),
          activeRaces: raceSocket.getActiveRaces(),
          leaderboardSubscriptions: leaderboardSocket.getSubscriptionStats()
        };
        
        socket.emit('stats', stats);
      });

      // Admin: Publish results (triggers leaderboard update)
      socket.on('admin-publish-result', async (data) => {
        try {
          const { eventId, resultData, userId } = data;
          
          logger.info(`Admin publishing result for event ${eventId}`);
          
          // Broadcast result published event
          io.emit('result-published', {
            eventId,
            eventName: resultData.eventName,
            userId,
            timestamp: new Date()
          });
          
          // Update relevant leaderboards
          if (eventId) {
            await leaderboardSocket.updateLeaderboard('event', eventId, {}, io);
            await leaderboardSocket.updateLeaderboard('global', null, {}, io);
          }
          
          socket.emit('publish-success', {
            message: 'Results published successfully',
            eventId
          });
          
          logger.info(`Result published for event ${eventId}`);
        } catch (error) {
          logger.error('Admin publish result error:', error);
          socket.emit('error', { message: 'Failed to publish result' });
        }
      });

      // Admin: Broadcast announcement
      socket.on('admin-announcement', (data) => {
        try {
          const { title, message, eventId } = data;
          
          logger.info(`Admin announcement: ${title}`);
          
          // Broadcast to all clients or specific event room
          if (eventId) {
            io.to(`event-${eventId}`).emit('admin-announcement', {
              title,
              message,
              timestamp: new Date()
            });
          } else {
            io.emit('admin-announcement', {
              title,
              message,
              timestamp: new Date()
            });
          }
        } catch (error) {
          logger.error('Admin announcement error:', error);
          socket.emit('error', { message: 'Failed to send announcement' });
        }
      });

      // Admin: Start race
      socket.on('admin-start-race', (data) => {
        try {
          const { eventId } = data;
          
          logger.info(`Admin starting race for event ${eventId}`);
          
          // Emit to race socket room
          io.to(`race-${eventId}`).emit('race-started', {
            eventId,
            startTime: new Date(),
            message: 'Race has been started by admin'
          });
          
          socket.emit('admin-action-success', {
            action: 'start-race',
            eventId
          });
        } catch (error) {
          logger.error('Admin start race error:', error);
          socket.emit('error', { message: 'Failed to start race' });
        }
      });

      // Handle disconnection
      socket.on('disconnect', (reason) => {
        logger.info(`Socket disconnected: ${socket.id}, reason: ${reason}`);
      });

      // Handle errors
      socket.on('error', (error) => {
        logger.error(`Socket error for ${socket.id}:`, error);
      });
    });

    // Periodic cleanup (every 5 minutes)
    setInterval(() => {
      try {
        // Clear old race data
        const activeRaces = raceSocket.getActiveRaces();
        const now = new Date();
        
        activeRaces.forEach(race => {
          // Remove races that have been inactive for more than 24 hours
          if (race.startTime && (now - new Date(race.startTime)) > 24 * 60 * 60 * 1000) {
            // This would need to be implemented in raceSocket
            logger.info(`Cleaning up inactive race: ${race.eventId}`);
          }
        });

        // Clear old leaderboard cache entries
        leaderboardSocket.clearCache();
        
        logger.info('Socket cleanup completed');
      } catch (error) {
        logger.error('Socket cleanup error:', error);
      }
    }, 5 * 60 * 1000); // 5 minutes

    logger.info('All socket handlers initialized successfully');
  } catch (error) {
    logger.error('Failed to initialize socket handlers:', error);
  }
}

/**
 * Get socket statistics
 * @returns {Object} Socket statistics
 */
function getSocketStats() {
  return {
    activeRaces: raceSocket.getActiveRaces(),
    leaderboardSubscriptions: leaderboardSocket.getSubscriptionStats()
  };
}

/**
 * Update leaderboard for all subscribers
 * @param {string} type - Leaderboard type
 * @param {string} eventId - Event ID (optional)
 * @param {Object} filters - Additional filters
 * @param {Object} io - Socket.IO instance
 */
function updateLeaderboard(type, eventId, filters, io) {
  return leaderboardSocket.updateLeaderboard(type, eventId, filters, io);
}

/**
 * Update user position in leaderboards
 * @param {string} userId - User ID
 * @param {string} type - Leaderboard type
 * @param {string} eventId - Event ID (optional)
 * @param {Object} filters - Additional filters
 * @param {Object} io - Socket.IO instance
 */
function updateUserPosition(userId, type, eventId, filters, io) {
  return leaderboardSocket.updateUserPosition(userId, type, eventId, filters, io);
}

/**
 * Broadcast notification to all connected clients
 * @param {Object} io - Socket.IO instance
 * @param {string} event - Event name
 * @param {Object} data - Event data
 * @param {Object} options - Broadcast options
 */
function broadcastNotification(io, event, data, options = {}) {
  const { room, except } = options;
  
  if (room) {
    if (except) {
      io.to(room).except(except).emit(event, data);
    } else {
      io.to(room).emit(event, data);
    }
  } else {
    if (except) {
      io.except(except).emit(event, data);
    } else {
      io.emit(event, data);
    }
  }
  
  logger.info(`Broadcasted ${event} to ${room ? `room ${room}` : 'all clients'}`);
}

/**
 * Send notification to specific user
 * @param {Object} io - Socket.IO instance
 * @param {string} userId - User ID
 * @param {string} event - Event name
 * @param {Object} data - Event data
 */
function sendUserNotification(io, userId, event, data) {
  // Find socket for user (this would require tracking user sockets)
  // For now, we'll emit to a room named after the user ID
  io.to(`user-${userId}`).emit(event, data);
  
  logger.info(`Sent ${event} to user ${userId}`);
}

module.exports = {
  initializeSockets,
  getSocketStats,
  updateLeaderboard,
  updateUserPosition,
  broadcastNotification,
  sendUserNotification,
  raceSocket,
  leaderboardSocket
};