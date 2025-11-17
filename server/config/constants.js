// Environment variables
const PORT = parseInt(process.env.PORT) || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const API_VERSION = process.env.API_VERSION || '1.0.0';

// User roles
const USER_ROLES = {
  ATHLETE: 'athlete',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
};

// Event statuses
const EVENT_STATUS = {
  UPCOMING: 'upcoming',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// Race formats
const RACE_FORMAT = {
  HYBRID: 'hybrid',
  RUNNING_ONLY: 'running_only',
  STRENGTH_ONLY: 'strength_only',
};

// Cities for events
const CITIES = {
  DELHI: 'Delhi',
  MUMBAI: 'Mumbai',
  BANGALORE: 'Bangalore',
};

// Sponsor tiers
const SPONSOR_TIERS = {
  GOLD: 'gold',
  SILVER: 'silver',
  BRONZE: 'bronze',
};

// Certificate types
const CERTIFICATE_TYPES = {
  PARTICIPATION: 'participation',
  WINNER: 'winner',
  COMPLETION: 'completion',
};

// File upload limits
const FILE_LIMITS = {
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
  ALLOWED_DOCUMENT_TYPES: [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/pdf',
  ],
};

// Email templates
const EMAIL_TEMPLATES = {
  REGISTRATION_CONFIRMATION: 'registration_confirmation',
  EVENT_REMINDER: 'event_reminder',
  RESULT_NOTIFICATION: 'result_notification',
  CERTIFICATE_ISSUED: 'certificate_issued',
};

// Socket events
const SOCKET_EVENTS = {
  // Race events
  RACE_START: 'race:start',
  RACE_UPDATE: 'race:update',
  RACE_FINISH: 'race:finish',
  RACE_JOIN: 'race:join',
  RACE_LEAVE: 'race:leave',
  
  // Leaderboard events
  LEADERBOARD_UPDATE: 'leaderboard:update',
  LEADERBOARD_REFRESH: 'leaderboard:refresh',
  
  // Connection events
  CONNECTION: 'connection',
  DISCONNECT: 'disconnect',
  JOIN_ROOM: 'join_room',
  LEAVE_ROOM: 'leave_room',
};

// API response messages
const MESSAGES = {
  // Success messages
  SUCCESS: {
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    FETCHED: 'Resource fetched successfully',
    REGISTERED: 'Registration successful',
    LOGIN: 'Login successful',
    LOGOUT: 'Logout successful',
  },
  
  // Error messages
  ERROR: {
    NOT_FOUND: 'Resource not found',
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    VALIDATION: 'Validation failed',
    DUPLICATE: 'Resource already exists',
    SERVER_ERROR: 'Internal server error',
    INVALID_TOKEN: 'Invalid or expired token',
    FILE_TOO_LARGE: 'File size exceeds limit',
    INVALID_FILE_TYPE: 'Invalid file type',
  },
};

// Pagination defaults
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

// Cache keys
const CACHE_KEYS = {
  LEADERBOARD: 'leaderboard',
  EVENTS: 'events',
  USER_PROFILE: 'user_profile',
  CLUB_POINTS: 'club_points',
};

// Rate limiting
const RATE_LIMITS = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  MAX_REQUESTS: 100, // limit each IP to 100 requests per windowMs
  AUTH_WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  AUTH_MAX_REQUESTS: 5, // limit each IP to 5 auth requests per windowMs
};

module.exports = {
  PORT,
  NODE_ENV,
  API_VERSION,
  USER_ROLES,
  EVENT_STATUS,
  RACE_FORMAT,
  CITIES,
  SPONSOR_TIERS,
  CERTIFICATE_TYPES,
  FILE_LIMITS,
  EMAIL_TEMPLATES,
  SOCKET_EVENTS,
  MESSAGES,
  PAGINATION,
  CACHE_KEYS,
  RATE_LIMITS,
};