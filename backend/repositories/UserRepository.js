const User = require('../models/User');
const { NotFoundError, ConflictError } = require('../utils/errors');
const logger = require('../utils/logger');

/**
 * User Repository - Data access layer for User model
 */
class UserRepository {
  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise<object|null>} User document or null
   */
  async findByEmail(email) {
    try {
      return await User.findOne({ email: email.toLowerCase() });
    } catch (error) {
      logger.error('Error finding user by email', error, { email });
      throw error;
    }
  }

  /**
   * Find user by ID
   * @param {string} id - User ID
   * @returns {Promise<object>} User document
   * @throws {NotFoundError} If user not found
   */
  async findById(id) {
    try {
      const user = await User.findById(id).select('-password');
      if (!user) {
        throw new NotFoundError('User');
      }
      return user;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding user by ID', error, { id });
      throw error;
    }
  }

  /**
   * Create new user
   * @param {object} userData - User data
   * @returns {Promise<object>} Created user document
   * @throws {ConflictError} If user already exists
   */
  async create(userData) {
    try {
      const existingUser = await this.findByEmail(userData.email);
      if (existingUser) {
        throw new ConflictError('User with this email already exists');
      }

      const user = new User(userData);
      await user.save();
      
      // Return user without password
      const userObject = user.toObject();
      delete userObject.password;
      return userObject;
    } catch (error) {
      if (error instanceof ConflictError) throw error;
      logger.error('Error creating user', error, { email: userData.email });
      throw error;
    }
  }

  /**
   * Update user
   * @param {string} id - User ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated user document
   */
  async update(id, updateData) {
    try {
      const user = await User.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      ).select('-password');

      if (!user) {
        throw new NotFoundError('User');
      }

      return user;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error updating user', error, { id });
      throw error;
    }
  }
}

module.exports = new UserRepository();

