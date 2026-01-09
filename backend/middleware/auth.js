const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/constants');
const { AuthenticationError } = require('../utils/errors');
const userRepository = require('../repositories/UserRepository');
const logger = require('../utils/logger');

/**
 * Authentication middleware - Verifies JWT token and attaches user to request
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {Function} next - Express next function
 */
const auth = async (req, res, next) => {
  try {
    // Extract token from Authorization header
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('No token provided, authorization denied');
    }

    const token = authHeader.replace('Bearer ', '');

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AuthenticationError('Token has expired');
      }
      throw new AuthenticationError('Invalid token');
    }

    // Find user
    const user = await userRepository.findById(decoded.userId);
    if (!user) {
      throw new AuthenticationError('User not found');
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    if (error instanceof AuthenticationError) {
      return next(error);
    }
    logger.error('Authentication error', error);
    next(new AuthenticationError('Authentication failed'));
  }
};

module.exports = auth;

