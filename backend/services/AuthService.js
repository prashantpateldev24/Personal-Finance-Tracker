const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/UserRepository');
const { AuthenticationError, ValidationError } = require('../utils/errors');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/constants');
const logger = require('../utils/logger');

/**
 * Authentication Service - Business logic for authentication
 */
class AuthService {
  /**
   * Generate JWT token
   * @param {string} userId - User ID
   * @returns {string} JWT token
   */
  generateToken(userId) {
    return jwt.sign({ userId }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN
    });
  }

  /**
   * Register a new user
   * @param {object} userData - User registration data
   * @param {string} userData.name - User name
   * @param {string} userData.email - User email
   * @param {string} userData.password - User password
   * @returns {Promise<object>} User data and token
   */
  async register(userData) {
    try {
      const { name, email, password } = userData;

      // Create user
      const user = await userRepository.create({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password
      });

      // Generate token
      const token = this.generateToken(user._id);

      logger.info('User registered successfully', { userId: user._id, email });

      return {
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        },
        token
      };
    } catch (error) {
      logger.error('Registration failed', error, { email: userData.email });
      throw error;
    }
  }

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<object>} User data and token
   * @throws {AuthenticationError} If credentials are invalid
   */
  async login(email, password) {
    try {
      // Find user
      const user = await userRepository.findByEmail(email);
      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Generate token
      const token = this.generateToken(user._id);

      logger.info('User logged in successfully', { userId: user._id, email });

      return {
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        },
        token
      };
    } catch (error) {
      if (error instanceof AuthenticationError) throw error;
      logger.error('Login failed', error, { email });
      throw new AuthenticationError('Login failed');
    }
  }

  /**
   * Get current user
   * @param {string} userId - User ID
   * @returns {Promise<object>} User data
   */
  async getCurrentUser(userId) {
    try {
      const user = await userRepository.findById(userId);
      return {
        id: user._id,
        name: user.name,
        email: user.email
      };
    } catch (error) {
      logger.error('Error getting current user', error, { userId });
      throw error;
    }
  }
}

module.exports = new AuthService();

