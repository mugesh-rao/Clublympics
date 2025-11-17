const logger = require('../utils/logger');
// Services removed - simplified version
// const eventService = require('../service/eventService');
// const resultService = require('../service/resultService');

/**
 * Race socket handler for real-time race updates
 */
class RaceSocket {
  constructor() {
    this.activeRaces = new Map(); // Store active race sessions
    this.participants = new Map(); // Store race participants
  }

  /**
   * Initialize race socket handlers
   * @param {Object} io - Socket.IO instance
   */
  initialize(io) {
    io.on('connection', (socket) => {
      logger.info(`User connected to race socket: ${socket.id}`);

      // Join race room
      socket.on('join-race', async (data) => {
        try {
          const { eventId, userId } = data;
          
          if (!eventId || !userId) {
            socket.emit('error', { message: 'Event ID and User ID are required' });
            return;
          }

          // Verify user is registered for the event - simplified
          // const registration = await eventService.checkRegistrationStatus(userId, eventId);
          // if (!registration || registration.status !== 'confirmed') {
          //   socket.emit('error', { message: 'You are not registered for this event' });
          //   return;
          // }

          // Join race room
          socket.join(`race-${eventId}`);
          socket.userId = userId;
          socket.eventId = eventId;

          // Add to participants list
          if (!this.participants.has(eventId)) {
            this.participants.set(eventId, new Set());
          }
          this.participants.get(eventId).add(userId);

          // Initialize race if not already active
          if (!this.activeRaces.has(eventId)) {
            // const event = await eventService.getEventById(eventId);
            this.activeRaces.set(eventId, {
              event: { id: eventId }, // Simplified
              startTime: null,
              participants: new Map(),
              status: 'waiting'
            });
          }

          // Send current race status to user
          const raceData = this.activeRaces.get(eventId);
          socket.emit('race-joined', {
            eventId,
            status: raceData.status,
            startTime: raceData.startTime,
            participantsCount: this.participants.get(eventId).size
          });

          // Notify other participants
          socket.to(`race-${eventId}`).emit('participant-joined', {
            userId,
            participantsCount: this.participants.get(eventId).size
          });

          logger.info(`User ${userId} joined race ${eventId}`);
        } catch (error) {
          logger.error('Join race error:', error);
          socket.emit('error', { message: 'Failed to join race' });
        }
      });

      // Leave race room
      socket.on('leave-race', (data) => {
        try {
          const { eventId } = data;
          
          if (!eventId) {
            socket.emit('error', { message: 'Event ID is required' });
            return;
          }

          socket.leave(`race-${eventId}`);
          
          // Remove from participants list
          if (this.participants.has(eventId)) {
            this.participants.get(eventId).delete(socket.userId);
            
            // Notify other participants
            socket.to(`race-${eventId}`).emit('participant-left', {
              userId: socket.userId,
              participantsCount: this.participants.get(eventId).size
            });

            // Clean up if no participants left
            if (this.participants.get(eventId).size === 0) {
              this.participants.delete(eventId);
              this.activeRaces.delete(eventId);
            }
          }

          socket.emit('race-left', { eventId });
          logger.info(`User ${socket.userId} left race ${eventId}`);
        } catch (error) {
          logger.error('Leave race error:', error);
          socket.emit('error', { message: 'Failed to leave race' });
        }
      });

      // Start race
      socket.on('start-race', async (data) => {
        try {
          const { eventId } = data;
          
          if (!eventId) {
            socket.emit('error', { message: 'Event ID is required' });
            return;
          }

          // Check if user has permission to start race (admin or event organizer)
          // This would typically involve checking user roles or permissions
          // For now, we'll allow any participant to start

          const raceData = this.activeRaces.get(eventId);
          if (!raceData) {
            socket.emit('error', { message: 'Race not found' });
            return;
          }

          if (raceData.status !== 'waiting') {
            socket.emit('error', { message: 'Race has already started' });
            return;
          }

          // Update race status
          raceData.status = 'running';
          raceData.startTime = new Date();

          // Notify all participants
          io.to(`race-${eventId}`).emit('race-started', {
            eventId,
            startTime: raceData.startTime,
            message: 'Race has started!'
          });

          logger.info(`Race ${eventId} started`);
        } catch (error) {
          logger.error('Start race error:', error);
          socket.emit('error', { message: 'Failed to start race' });
        }
      });

      // Update race position
      socket.on('update-position', (data) => {
        try {
          const { eventId, position, timestamp, checkpoint } = data;
          
          if (!eventId || position === undefined) {
            socket.emit('error', { message: 'Event ID and position are required' });
            return;
          }

          const raceData = this.activeRaces.get(eventId);
          if (!raceData || raceData.status !== 'running') {
            socket.emit('error', { message: 'Race is not active' });
            return;
          }

          // Update participant position
          raceData.participants.set(socket.userId, {
            userId: socket.userId,
            position,
            timestamp: timestamp || new Date(),
            checkpoint
          });

          // Broadcast position update to other participants
          socket.to(`race-${eventId}`).emit('position-updated', {
            userId: socket.userId,
            position,
            timestamp: timestamp || new Date(),
            checkpoint
          });

        } catch (error) {
          logger.error('Update position error:', error);
          socket.emit('error', { message: 'Failed to update position' });
        }
      });

      // Finish race
      socket.on('finish-race', async (data) => {
        try {
          const { eventId, finishTime, position } = data;
          
          if (!eventId || !finishTime) {
            socket.emit('error', { message: 'Event ID and finish time are required' });
            return;
          }

          const raceData = this.activeRaces.get(eventId);
          if (!raceData) {
            socket.emit('error', { message: 'Race not found' });
            return;
          }

          // Record result
          const resultData = {
            userId: socket.userId,
            eventId,
            finishTime,
            position,
            timestamp: new Date()
          };

          // Save result to database - simplified
          // const result = await resultService.createResult(resultData);
          const result = { id: 'result-' + Date.now(), ...resultData };

          // Update participant status
          raceData.participants.set(socket.userId, {
            ...raceData.participants.get(socket.userId),
            finished: true,
            finishTime,
            position
          });

          // Notify all participants
          io.to(`race-${eventId}`).emit('participant-finished', {
            userId: socket.userId,
            finishTime,
            position,
            result
          });

          // Send confirmation to user
          socket.emit('race-finished', {
            eventId,
            finishTime,
            position,
            result
          });

          logger.info(`User ${socket.userId} finished race ${eventId} with time ${finishTime}`);
        } catch (error) {
          logger.error('Finish race error:', error);
          socket.emit('error', { message: 'Failed to finish race' });
        }
      });

      // Get race status
      socket.on('get-race-status', (data) => {
        try {
          const { eventId } = data;
          
          if (!eventId) {
            socket.emit('error', { message: 'Event ID is required' });
            return;
          }

          const raceData = this.activeRaces.get(eventId);
          if (!raceData) {
            socket.emit('error', { message: 'Race not found' });
            return;
          }

          // Send current race status
          socket.emit('race-status', {
            eventId,
            status: raceData.status,
            startTime: raceData.startTime,
            participants: Array.from(raceData.participants.values()),
            participantsCount: this.participants.get(eventId)?.size || 0
          });

        } catch (error) {
          logger.error('Get race status error:', error);
          socket.emit('error', { message: 'Failed to get race status' });
        }
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        try {
          if (socket.eventId && socket.userId) {
            // Remove from participants list
            if (this.participants.has(socket.eventId)) {
              this.participants.get(socket.eventId).delete(socket.userId);
              
              // Notify other participants
              socket.to(`race-${socket.eventId}`).emit('participant-disconnected', {
                userId: socket.userId,
                participantsCount: this.participants.get(socket.eventId).size
              });

              // Clean up if no participants left
              if (this.participants.get(socket.eventId).size === 0) {
                this.participants.delete(socket.eventId);
                this.activeRaces.delete(socket.eventId);
              }
            }

            logger.info(`User ${socket.userId} disconnected from race ${socket.eventId}`);
          }
        } catch (error) {
          logger.error('Disconnect error:', error);
        }
      });
    });
  }

  /**
   * Get active races
   * @returns {Array} List of active races
   */
  getActiveRaces() {
    return Array.from(this.activeRaces.entries()).map(([eventId, raceData]) => ({
      eventId,
      status: raceData.status,
      startTime: raceData.startTime,
      participantsCount: this.participants.get(eventId)?.size || 0
    }));
  }

  /**
   * Get race participants
   * @param {string} eventId - Event ID
   * @returns {Array} List of participants
   */
  getRaceParticipants(eventId) {
    return this.participants.get(eventId) ? Array.from(this.participants.get(eventId)) : [];
  }
}

module.exports = new RaceSocket();