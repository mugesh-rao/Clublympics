const validationService = require('../utils/validation');
const { MESSAGES } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Validation middleware factory
 * @param {Object} schema - Joi validation schema
 * @param {string} source - Request body source ('body', 'query', 'params')
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    let data;
    
    switch (source) {
      case 'body':
        data = req.body;
        break;
      case 'query':
        data = req.query;
        break;
      case 'params':
        data = req.params;
        break;
      default:
        data = req.body;
    }

    const { isValid, errors, value } = validationService.validate(data, schema);
    
    if (!isValid) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: 'Validation failed',
        details: errors,
      });
    }

    // Replace the original data with validated and sanitized data
    switch (source) {
      case 'body':
        req.body = value;
        break;
      case 'query':
        req.query = value;
        break;
      case 'params':
        req.params = value;
        break;
    }

    next();
  };
};

/**
 * Body validation middleware
 */
const validateBody = (schema) => validate(schema, 'body');

/**
 * Query validation middleware
 */
const validateQuery = (schema) => validate(schema, 'query');

/**
 * Params validation middleware
 */
const validateParams = (schema) => validate(schema, 'params');

/**
 * File validation middleware
 * @param {Array} allowedTypes - Allowed MIME types
 * @param {number} maxSize - Maximum file size in bytes
 */
const validateFile = (allowedTypes = [], maxSize = 10 * 1024 * 1024) => {
  return (req, res, next) => {
    if (!req.file && !req.files) {
      return next();
    }

    const files = req.files ? Object.values(req.files) : [req.file];
    
    for (const file of files) {
      if (!file) continue;
      
      const validation = validationService.validateFile(file, allowedTypes, maxSize);
      
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          error: MESSAGES.ERROR.VALIDATION,
          message: validation.error,
        });
      }
    }

    next();
  };
};

/**
 * Multiple files validation middleware
 */
const validateFiles = (allowedTypes = [], maxSize = 10 * 1024 * 1024) => {
  return (req, res, next) => {
    if (!req.files) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: 'No files uploaded',
      });
    }

    const files = Object.values(req.files);
    
    for (const file of files) {
      const validation = validationService.validateFile(file, allowedTypes, maxSize);
      
      if (!validation.isValid) {
        return res.status(400).json({
          success: false,
          error: MESSAGES.ERROR.VALIDATION,
          message: validation.error,
        });
      }
    }

    next();
  };
};

/**
 * Email validation middleware
 */
const validateEmail = (req, res, next) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Email is required',
    });
  }

  if (!validationService.isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Invalid email format',
    });
  }

  next();
};

/**
 * Phone validation middleware
 */
const validatePhone = (req, res, next) => {
  const { phone } = req.body;
  
  if (!phone) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Phone number is required',
    });
  }

  if (!validationService.isValidPhone(phone)) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Invalid phone number format',
    });
  }

  next();
};

/**
 * Date validation middleware
 * @param {string} fieldName - Name of the date field
 */
const validateDate = (fieldName) => {
  return (req, res, next) => {
    const dateValue = req.body[fieldName] || req.query[fieldName];
    
    if (!dateValue) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `${fieldName} is required`,
      });
    }

    if (!validationService.isValidDate(dateValue)) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `Invalid ${fieldName} format`,
      });
    }

    next();
  };
};

/**
 * Pagination validation middleware
 */
const validatePagination = (req, res, next) => {
  const { page, limit, sortBy, sortOrder } = req.query;
  
  const paginationSchema = validationService.paginationSchema;
  const { isValid, errors, value } = validationService.validate(
    { page, limit, sortBy, sortOrder },
    paginationSchema
  );
  
  if (!isValid) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Invalid pagination parameters',
      details: errors,
    });
  }

  // Add validated pagination values to request
  req.pagination = {
    page: value.page,
    limit: value.limit,
    skip: (value.page - 1) * value.limit,
    sortBy: value.sortBy,
    sortOrder: value.sortOrder,
  };

  next();
};

/**
 * ID validation middleware
 * @param {string} paramName - Name of the ID parameter
 */
const validateId = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params[paramName];
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `${paramName} is required`,
      });
    }

    const idSchema = validationService.idSchema;
    const { isValid, errors } = validationService.validate({ id }, idSchema);
    
    if (!isValid) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `Invalid ${paramName} format`,
        details: errors,
      });
    }

    next();
  };
};

/**
 * Password validation middleware
 */
const validatePassword = (req, res, next) => {
  const { password, confirmPassword } = req.body;
  
  if (!password) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Password is required',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Password must be at least 6 characters long',
    });
  }

  if (confirmPassword && password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      error: MESSAGES.ERROR.VALIDATION,
      message: 'Passwords do not match',
    });
  }

  next();
};

/**
 * Required fields validation middleware
 * @param {Array} fields - Array of required field names
 */
const requireFields = (fields = []) => {
  return (req, res, next) => {
    const missingFields = [];
    
    for (const field of fields) {
      if (!req.body[field]) {
        missingFields.push(field);
      }
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: 'Required fields are missing',
        details: missingFields,
      });
    }

    next();
  };
};

/**
 * Sanitization middleware
 * @param {Array} fields - Array of field names to sanitize
 */
const sanitizeFields = (fields = []) => {
  return (req, res, next) => {
    for (const field of fields) {
      if (req.body[field] && typeof req.body[field] === 'string') {
        req.body[field] = validationService.sanitizeString(req.body[field]);
      }
    }

    next();
  };
};

/**
 * Object ID validation middleware
 * @param {string} paramName - Name of the parameter containing ObjectId
 */
const validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params[paramName];
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `${paramName} is required`,
      });
    }

    // Check if it's a valid MongoDB ObjectId
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `Invalid ${paramName} format`,
      });
    }

    next();
  };
};

/**
 * Array validation middleware
 * @param {string} fieldName - Name of the array field
 * @param {Object} itemSchema - Joi schema for array items
 */
const validateArray = (fieldName, itemSchema) => {
  return (req, res, next) => {
    const arrayData = req.body[fieldName];
    
    if (!Array.isArray(arrayData)) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `${fieldName} must be an array`,
      });
    }

    if (arrayData.length === 0) {
      return res.status(400).json({
        success: false,
        error: MESSAGES.ERROR.VALIDATION,
        message: `${fieldName} cannot be empty`,
      });
    }

    // Validate each item in the array
    for (let i = 0; i < arrayData.length; i++) {
      const { isValid, errors } = validationService.validate(arrayData[i], itemSchema);
      
      if (!isValid) {
        return res.status(400).json({
          success: false,
          error: MESSAGES.ERROR.VALIDATION,
          message: `Invalid item at index ${i} in ${fieldName}`,
          details: errors,
        });
      }
    }

    next();
  };
};

// Simplified validation - just pass through
const validateRequest = (schemaName) => {
  return (req, res, next) => {
    // Skip validation for now
    next();
  };
};

module.exports = {
  validateRequest,
  validate,
  validateBody,
  validateQuery,
  validateParams,
  validateFile,
  validateFiles,
  validateEmail,
  validatePhone,
  validateDate,
  validatePagination,
  validateId,
  validatePassword,
  requireFields,
  sanitizeFields,
  validateObjectId,
  validateArray,
};