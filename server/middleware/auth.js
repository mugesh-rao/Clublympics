const firebaseService = require('../utils/firebaseService');
const User = require('../models/User');
const logger = require('../utils/logger');
const { USER_ROLES, MESSAGES } = require('../config/constants');

/**
 * Authentication middleware for Firebase token verification
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: MESSAGES.ERROR.UNAUTHORIZED,
        message: 'Access token is required',
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify Firebase token
    const decodedToken = await firebaseService.verifyIdToken(token);
    
    // Get user from database
    let user = await User.findOne({ firebaseUid: decodedToken.uid });
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: MESSAGES.ERROR.UNAUTHORIZED,
        message: 'User not found in database',
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        error: MESSAGES.ERROR.UNAUTHORIZED,
        message: 'User account is deactivated',
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Attach user to request object
    req.user = user;
    req.firebaseUser = decodedToken;
    
    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.INVALID_TOKEN,
      message: 'Invalid or expired token',
    });
  }
};

/**
 * Optional authentication middleware
 * Attaches user to request if token is valid, but doesn't block if not
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.substring(7);
    const decodedToken = await firebaseService.verifyIdToken(token);
    
    let user = await User.findOne({ firebaseUid: decodedToken.uid });
    
    if (user && user.isActive) {
      req.user = user;
      req.firebaseUser = decodedToken;
    }
    
    next();
  } catch (error) {
    // Don't block request, just continue without user
    next();
  }
};

/**
 * Role-based authorization middleware
 * @param {Array} roles - Array of allowed roles
 */
const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: MESSAGES.ERROR.UNAUTHORIZED,
        message: 'Authentication required',
      });
    }

    if (roles.length > 0 && !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: MESSAGES.ERROR.FORBIDDEN,
        message: 'Insufficient permissions',
      });
    }

    next();
  };
};

/**
 * Admin authorization middleware
 */
const requireAdmin = authorize([USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN]);

/**
 * Super Admin authorization middleware
 */
const requireSuperAdmin = authorize([USER_ROLES.SUPER_ADMIN]);

/**
 * Athlete authorization middleware
 */
const requireAthlete = authorize([USER_ROLES.ATHLETE]);

/**
 * Self or admin authorization middleware
 * User can access their own resources or admins can access any
 */
const requireSelfOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message: 'Authentication required',
    });
  }

  const targetUserId = req.params.userId || req.params.id;
  const isOwner = req.user._id.toString() === targetUserId;
  const isAdmin = [USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN].includes(req.user.role);

  if (!isOwner && !isAdmin) {
    return res.status(403).json({
      success: false,
      error: MESSAGES.ERROR.FORBIDDEN,
      message: 'Access denied',
    });
  }

  next();
};

/**
 * Club member authorization middleware
 * User must be a member of the specified club or be an admin
 */
const requireClubMember = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message: 'Authentication required',
    });
  }

  const clubId = req.params.clubId || req.params.id;
  const isAdmin = [USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN].includes(req.user.role);

  // Check if user is admin
  if (isAdmin) {
    return next();
  }

  // Check if user is member of the club
  const Club = require('../models/Club');
  Club.findOne({ 
    _id: clubId, 
    'members.user': req.user._id,
    'members.isActive': true 
  })
  .then(club => {
    if (!club) {
      return res.status(403).json({
        success: false,
        error: MESSAGES.ERROR.FORBIDDEN,
        message: 'Club membership required',
      });
    }

    req.club = club;
    next();
  })
  .catch(error => {
    logger.error('Club member check error:', error);
    return res.status(500).json({
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
      message: 'Error checking club membership',
    });
  });
};

/**
 * Event registration authorization middleware
 * User must be registered for the event or be an admin
 */
const requireEventRegistration = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message: 'Authentication required',
    });
  }

  const eventId = req.params.eventId || req.params.id;
  const isAdmin = [USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN].includes(req.user.role);

  // Check if user is admin
  if (isAdmin) {
    return next();
  }

  // Check if user is registered for the event
  const Event = require('../models/Event');
  Event.findOne({ 
    _id: eventId,
    'registrations.user': req.user._id,
    'registrations.status': { $in: ['registered', 'confirmed'] }
  })
  .then(event => {
    if (!event) {
      return res.status(403).json({
        success: false,
        error: MESSAGES.ERROR.FORBIDDEN,
        message: 'Event registration required',
      });
    }

    req.event = event;
    next();
  })
  .catch(error => {
    logger.error('Event registration check error:', error);
    return res.status(500).json({
      success: false,
      error: MESSAGES.ERROR.SERVER_ERROR,
      message: 'Error checking event registration',
    });
  });
};

/**
 * Email verification middleware
 */
const requireEmailVerified = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message: 'Authentication required',
    });
  }

  if (!req.user.isEmailVerified) {
    return res.status(403).json({
      success: false,
      error: MESSAGES.ERROR.FORBIDDEN,
      message: 'Email verification required',
    });
  }

  next();
};

/**
 * Adult user middleware (18+)
 */
const requireAdult = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message: 'Authentication required',
    });
  }

  if (!req.user.isAdult()) {
    return res.status(403).json({
      success: false,
      error: MESSAGES.ERROR.FORBIDDEN,
      message: 'Must be 18 years or older',
    });
  }

  next();
};

module.exports = {
  authenticate,
  optionalAuth,
  authorize,
  requireAdmin,
  requireSuperAdmin,
  requireAthlete,
  requireSelfOrAdmin,
  requireClubMember,
  requireEventRegistration,
  requireEmailVerified,
  requireAdult,
};