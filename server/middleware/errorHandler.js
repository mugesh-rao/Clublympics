const logger = require('../utils/logger');
const { MESSAGES } = require('../config/constants');

/**
 * Global error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    user: req.user ? req.user._id : 'anonymous',
  });

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = 'Validation Error';
    const errors = Object.values(err.errors).map(val => ({
      field: val.path,
      message: val.message,
    }));
    
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message,
      details: errors,
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `${field} '${value}' already exists`;
    
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.DUPLICATE,
      message,
      field,
      value,
    });
  }

  // Mongoose cast error
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    
    return res.status(404).json({
      success: false,
      error: MESSAGES.ERROR.NOT_FOUND,
      message,
    });
  }

  // JWT error
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.INVALID_TOKEN,
      message,
    });
  }

  // JWT expired error
  if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.INVALID_TOKEN,
      message,
    });
  }

  // Multer file upload error
  if (err.code === 'LIMIT_FILE_SIZE') {
    const message = 'File too large';
    
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.FILE_TOO_LARGE,
      message,
    });
  }

  if (err.code === 'LIMIT_FILE_COUNT') {
    const message = 'Too many files';
    
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message,
    });
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    const message = 'Unexpected file field';
    
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message,
    });
  }

  // Firebase error
  if (err.code && err.code.startsWith('auth/')) {
    const message = 'Authentication error';
    
    return res.status(401).json({
      success: false,
      error: MESSAGES.ERROR.UNAUTHORIZED,
      message,
      details: err.message,
    });
  }

  // Custom application errors
  if (err.isOperational) {
    return res.status(err.statusCode || 500).json({
      success: false,
      error: err.type || MESSAGES.ERROR.SERVER_ERROR,
      message: err.message,
    });
  }

  // Default error
  const statusCode = err.statusCode || 500;
  const message = error.message || MESSAGES.ERROR.SERVER_ERROR;
  
  res.status(statusCode).json({
    success: false,
    error: MESSAGES.ERROR.SERVER_ERROR,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res) => {
  logger.warn('404 Not Found:', {
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });

  res.status(404).json({
    success: false,
    error: MESSAGES.ERROR.NOT_FOUND,
    message: 'Route not found',
  });
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors automatically
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Custom error class
 */
class AppError extends Error {
  constructor(message, statusCode, type) {
    super(message);
    this.statusCode = statusCode;
    this.type = type;
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Validation error class
 */
class ValidationError extends AppError {
  constructor(message, details) {
    super(message, 400, MESSAGES.ERROR.VALIDATION);
    this.details = details;
  }
}

/**
 * Authentication error class
 */
class AuthenticationError extends AppError {
  constructor(message = 'Authentication failed') {
    super(message, 401, MESSAGES.ERROR.UNAUTHORIZED);
  }
}

/**
 * Authorization error class
 */
class AuthorizationError extends AppError {
  constructor(message = 'Access denied') {
    super(message, 403, MESSAGES.ERROR.FORBIDDEN);
  }
}

/**
 * Not found error class
 */
class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(`${resource} not found`, 404, MESSAGES.ERROR.NOT_FOUND);
  }
}

/**
 * Conflict error class
 */
class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(message, 409, MESSAGES.ERROR.DUPLICATE);
  }
}

/**
 * Rate limit error class
 */
class RateLimitError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, 429, 'RATE_LIMIT_EXCEEDED');
  }
}

/**
 * File upload error class
 */
class FileUploadError extends AppError {
  constructor(message = 'File upload failed') {
    super(message, 400, MESSAGES.ERROR.FILE_TOO_LARGE);
  }
}

/**
 * Service unavailable error class
 */
class ServiceUnavailableError extends AppError {
  constructor(message = 'Service temporarily unavailable') {
    super(message, 503, 'SERVICE_UNAVAILABLE');
  }
}

/**
 * Error response helper
 */
const sendErrorResponse = (res, statusCode, errorType, message, details = null) => {
  const response = {
    success: false,
    error: errorType,
    message,
  };

  if (details) {
    response.details = details;
  }

  if (process.env.NODE_ENV === 'development') {
    response.stack = new Error().stack;
  }

  res.status(statusCode).json(response);
};

/**
 * Success response helper
 */
const sendSuccessResponse = (res, statusCode, message, data = null) => {
  const response = {
    success: true,
    message,
  };

  if (data !== null) {
    response.data = data;
  }

  res.status(statusCode).json(response);
};

/**
 * Paginated response helper
 */
const sendPaginatedResponse = (res, statusCode, message, data, pagination) => {
  const response = {
    success: true,
    message,
    data,
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total: pagination.total,
      pages: Math.ceil(pagination.total / pagination.limit),
      hasNext: pagination.page < Math.ceil(pagination.total / pagination.limit),
      hasPrev: pagination.page > 1,
    },
  };

  res.status(statusCode).json(response);
};

module.exports = {
  errorHandler,
  globalErrorHandler: errorHandler,
  notFoundHandler,
  asyncHandler,
  AppError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  FileUploadError,
  ServiceUnavailableError,
  sendErrorResponse,
  sendSuccessResponse,
  sendPaginatedResponse,
};