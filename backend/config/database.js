const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-tracker';
    
    await mongoose.connect(MONGODB_URI);
    logger.info('MongoDB connected successfully');
    
    // Handle MongoDB connection events
    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected. Attempting to reconnect...');
    });
    
    mongoose.connection.on('reconnected', () => {
      logger.info('MongoDB reconnected successfully');
    });
  } catch (error) {
    logger.error('MongoDB connection error:', error);
    // Don't exit immediately, let the server try to reconnect
    // Only exit in production after multiple failed attempts
    if (process.env.NODE_ENV === 'production') {
      setTimeout(() => {
        logger.error('Failed to connect to MongoDB. Exiting...');
        process.exit(1);
      }, 5000);
    }
  }
};

module.exports = connectDB;

