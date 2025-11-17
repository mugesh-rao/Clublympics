const mongoose = require('mongoose');
const logger = require('../utils/logger');
const API_FILE = require('../config/config');
  
/**
 * Database connection configuration
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(API_FILE.MONGODB, {
      // Removed deprecated options
      serverSelectionTimeoutMS: 3000, // Timeout after 3 seconds
    });

    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed through app termination');
      process.exit(0);
    });

  } catch (error) {
    logger.error('Database connection failed:', error.message);
    throw error; // Re-throw to let the caller handle it
  }
};

module.exports = connectDB;