const Joi = require('joi');
const { USER_ROLES, EVENT_STATUS, RACE_FORMAT, CITIES, SPONSOR_TIERS } = require('../config/constants');
const logger = require('./logger');

/**
 * Validation utility using Joi schemas
 */
class ValidationService {
  /**
   * User registration validation schema
   */
  get userRegistrationSchema() {
    return Joi.object({
      name: Joi.string().min(2).max(50).required().messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters',
        'string.max': 'Name cannot exceed 50 characters',
        'any.required': 'Name is required',
      }),
      email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
      phone: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
        'string.pattern.base': 'Phone number must be 10 digits',
        'any.required': 'Phone number is required',
      }),
      dateOfBirth: Joi.date().max('now').required().messages({
        'date.max': 'Date of birth cannot be in the future',
        'any.required': 'Date of birth is required',
      }),
      club: Joi.string().optional(),
      emergencyContact: Joi.object({
        name: Joi.string().min(2).max(50).required(),
        phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
        relationship: Joi.string().max(50).required(),
      }).optional(),
    });
  }

  /**
   * User profile update validation schema
   */
  get userProfileUpdateSchema() {
    return Joi.object({
      name: Joi.string().min(2).max(50).optional(),
      phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
      dateOfBirth: Joi.date().max('now').optional(),
      club: Joi.string().optional(),
      emergencyContact: Joi.object({
        name: Joi.string().min(2).max(50).required(),
        phone: Joi.string().pattern(/^[0-9]{10}$/).required(),
        relationship: Joi.string().max(50).required(),
      }).optional(),
    }).min(1);
  }

  /**
   * Event creation validation schema
   */
  get eventCreationSchema() {
    return Joi.object({
      name: Joi.string().min(3).max(100).required().messages({
        'string.empty': 'Event name is required',
        'string.min': 'Event name must be at least 3 characters',
        'string.max': 'Event name cannot exceed 100 characters',
        'any.required': 'Event name is required',
      }),
      description: Joi.string().max(500).optional(),
      city: Joi.string().valid(...Object.values(CITIES)).required().messages({
        'any.only': 'City must be one of: Delhi, Mumbai, Bangalore',
        'any.required': 'City is required',
      }),
      date: Joi.date().min('now').required().messages({
        'date.min': 'Event date cannot be in the past',
        'any.required': 'Event date is required',
      }),
      registrationDeadline: Joi.date().max(Joi.ref('date')).required().messages({
        'date.max': 'Registration deadline must be before event date',
        'any.required': 'Registration deadline is required',
      }),
      maxParticipants: Joi.number().integer().min(1).max(1000).required().messages({
        'number.min': 'Maximum participants must be at least 1',
        'number.max': 'Maximum participants cannot exceed 1000',
        'any.required': 'Maximum participants is required',
      }),
      raceFormat: Joi.string().valid(...Object.values(RACE_FORMAT)).required().messages({
        'any.only': 'Race format must be one of: hybrid, running_only, strength_only',
        'any.required': 'Race format is required',
      }),
      raceDetails: Joi.object({
        distance: Joi.number().positive().optional(),
        exercises: Joi.array().items(Joi.string()).optional(),
        timeLimit: Joi.number().positive().optional(),
      }).optional(),
      venue: Joi.object({
        name: Joi.string().required(),
        address: Joi.string().required(),
        coordinates: Joi.object({
          lat: Joi.number().min(-90).max(90).required(),
          lng: Joi.number().min(-180).max(180).required(),
        }).optional(),
      }).required(),
    });
  }

  /**
   * Event update validation schema
   */
  get eventUpdateSchema() {
    return Joi.object({
      name: Joi.string().min(3).max(100).optional(),
      description: Joi.string().max(500).optional(),
      city: Joi.string().valid(...Object.values(CITIES)).optional(),
      date: Joi.date().min('now').optional(),
      registrationDeadline: Joi.date().optional(),
      maxParticipants: Joi.number().integer().min(1).max(1000).optional(),
      raceFormat: Joi.string().valid(...Object.values(RACE_FORMAT)).optional(),
      status: Joi.string().valid(...Object.values(EVENT_STATUS)).optional(),
      raceDetails: Joi.object({
        distance: Joi.number().positive().optional(),
        exercises: Joi.array().items(Joi.string()).optional(),
        timeLimit: Joi.number().positive().optional(),
      }).optional(),
      venue: Joi.object({
        name: Joi.string().required(),
        address: Joi.string().required(),
        coordinates: Joi.object({
          lat: Joi.number().min(-90).max(90).required(),
          lng: Joi.number().min(-180).max(180).required(),
        }).optional(),
      }).optional(),
    }).min(1);
  }

  /**
   * Result import validation schema
   */
  get resultImportSchema() {
    return Joi.object({
      eventId: Joi.string().required().messages({
        'any.required': 'Event ID is required',
      }),
      results: Joi.array().items(
        Joi.object({
          userName: Joi.string().required(),
          clubName: Joi.string().optional(),
          totalTime: Joi.string().required(),
          position: Joi.number().integer().min(1).required(),
          splits: Joi.array().items(Joi.string()).optional(),
          penalties: Joi.number().integer().min(0).default(0),
          status: Joi.string().valid('completed', 'dnf', 'dq').default('completed'),
        })
      ).min(1).required().messages({
        'array.min': 'At least one result is required',
        'any.required': 'Results array is required',
      }),
    });
  }

  /**
   * Club creation validation schema
   */
  get clubCreationSchema() {
    return Joi.object({
      name: Joi.string().min(2).max(100).required().messages({
        'string.empty': 'Club name is required',
        'string.min': 'Club name must be at least 2 characters',
        'string.max': 'Club name cannot exceed 100 characters',
        'any.required': 'Club name is required',
      }),
      city: Joi.string().valid(...Object.values(CITIES)).required().messages({
        'any.only': 'City must be one of: Delhi, Mumbai, Bangalore',
        'any.required': 'City is required',
      }),
      description: Joi.string().max(500).optional(),
      logo: Joi.string().uri().optional(),
      website: Joi.string().uri().optional(),
      socialMedia: Joi.object({
        facebook: Joi.string().uri().optional(),
        instagram: Joi.string().uri().optional(),
        twitter: Joi.string().uri().optional(),
      }).optional(),
    });
  }

  /**
   * Sponsor creation validation schema
   */
  get sponsorCreationSchema() {
    return Joi.object({
      name: Joi.string().min(2).max(100).required().messages({
        'string.empty': 'Sponsor name is required',
        'string.min': 'Sponsor name must be at least 2 characters',
        'string.max': 'Sponsor name cannot exceed 100 characters',
        'any.required': 'Sponsor name is required',
      }),
      tier: Joi.string().valid(...Object.values(SPONSOR_TIERS)).required().messages({
        'any.only': 'Sponsor tier must be one of: gold, silver, bronze',
        'any.required': 'Sponsor tier is required',
      }),
      description: Joi.string().max(500).optional(),
      logo: Joi.string().uri().optional(),
      website: Joi.string().uri().optional(),
      contact: Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
      }).required(),
      activationDetails: Joi.object({
        type: Joi.string().required(),
        description: Joi.string().required(),
        assets: Joi.array().items(Joi.string().uri()).optional(),
      }).optional(),
    });
  }

  /**
   * Login validation schema
   */
  get loginSchema() {
    return Joi.object({
      email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
      password: Joi.string().min(6).required().messages({
        'string.min': 'Password must be at least 6 characters',
        'any.required': 'Password is required',
      }),
    });
  }

  /**
   * Password reset validation schema
   */
  get passwordResetSchema() {
    return Joi.object({
      email: Joi.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
      }),
    });
  }

  /**
   * Password update validation schema
   */
  get passwordUpdateSchema() {
    return Joi.object({
      currentPassword: Joi.string().required().messages({
        'any.required': 'Current password is required',
      }),
      newPassword: Joi.string().min(6).required().messages({
        'string.min': 'New password must be at least 6 characters',
        'any.required': 'New password is required',
      }),
      confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
        'any.only': 'Passwords do not match',
        'any.required': 'Password confirmation is required',
      }),
    });
  }

  /**
   * Pagination validation schema
   */
  get paginationSchema() {
    return Joi.object({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(20),
      sortBy: Joi.string().optional(),
      sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
    });
  }

  /**
   * ID validation schema
   */
  get idSchema() {
    return Joi.string().required().messages({
      'string.empty': 'ID is required',
      'any.required': 'ID is required',
    });
  }

  /**
   * Validate request data against schema
   * @param {Object} data - Data to validate
   * @param {Object} schema - Joi schema
   * @param {Object} options - Validation options
   * @returns {Object} Validation result
   */
  validate(data, schema, options = {}) {
    try {
      const { error, value } = schema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
        ...options,
      });

      if (error) {
        const errors = error.details.map(detail => ({
          field: detail.path.join('.'),
          message: detail.message,
          value: detail.context.value,
        }));

        logger.warn('Validation failed:', errors);
        return {
          isValid: false,
          errors,
          value: null,
        };
      }

      return {
        isValid: true,
        errors: [],
        value,
      };
    } catch (error) {
      logger.error('Validation error:', error);
      return {
        isValid: false,
        errors: [{ message: 'Validation failed' }],
        value: null,
      };
    }
  }

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate phone number format
   * @param {string} phone - Phone number to validate
   * @returns {boolean} True if valid
   */
  isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  }

  /**
   * Validate date format
   * @param {string|Date} date - Date to validate
   * @returns {boolean} True if valid
   */
  isValidDate(date) {
    const d = new Date(date);
    return d instanceof Date && !isNaN(d);
  }

  /**
   * Sanitize string input
   * @param {string} input - Input to sanitize
   * @returns {string} Sanitized string
   */
  sanitizeString(input) {
    if (typeof input !== 'string') {
      return '';
    }
    
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .replace(/javascript:/gi, '') // Remove potential JavaScript
      .replace(/on\w+=/gi, ''); // Remove potential event handlers
  }

  /**
   * Validate file upload
   * @param {Object} file - File object
   * @param {Array} allowedTypes - Allowed MIME types
   * @param {number} maxSize - Maximum file size in bytes
   * @returns {Object} Validation result
   */
  validateFile(file, allowedTypes = [], maxSize = 10 * 1024 * 1024) {
    try {
      if (!file) {
        return {
          isValid: false,
          error: 'No file provided',
        };
      }

      // Check file size
      if (file.size > maxSize) {
        return {
          isValid: false,
          error: `File size exceeds maximum limit of ${maxSize / 1024 / 1024}MB`,
        };
      }

      // Check file type
      if (allowedTypes.length > 0 && !allowedTypes.includes(file.mimetype)) {
        return {
          isValid: false,
          error: `File type ${file.mimetype} is not allowed`,
        };
      }

      return {
        isValid: true,
        error: null,
      };
    } catch (error) {
      logger.error('File validation error:', error);
      return {
        isValid: false,
        error: 'File validation failed',
      };
    }
  }
}

module.exports = new ValidationService();