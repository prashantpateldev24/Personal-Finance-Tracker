const transactionRepository = require('../repositories/TransactionRepository');
const { ValidationError } = require('../utils/errors');
const logger = require('../utils/logger');
const { sanitizeUpdateData } = require('../utils/sanitize');

/**
 * Transaction Service - Business logic for transactions
 */
class TransactionService {
  /**
   * Get transactions for a user
   * @param {string} userId - User ID
   * @param {object} filters - Filter criteria
   * @param {number} limit - Maximum number of results
   * @returns {Promise<Array>} Array of transactions
   */
  async getTransactions(userId, filters = {}, limit = 100) {
    try {
      // Validate and sanitize filters
      const sanitizedFilters = this._sanitizeFilters(filters);
      const maxLimit = Math.min(parseInt(limit) || 100, 1000);

      return await transactionRepository.findByUserId(userId, sanitizedFilters, maxLimit);
    } catch (error) {
      logger.error('Error getting transactions', error, { userId, filters });
      throw error;
    }
  }

  /**
   * Get transaction by ID
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @returns {Promise<object>} Transaction document
   */
  async getTransactionById(id, userId) {
    try {
      return await transactionRepository.findByIdAndUserId(id, userId);
    } catch (error) {
      logger.error('Error getting transaction by ID', error, { id, userId });
      throw error;
    }
  }

  /**
   * Create new transaction
   * @param {object} transactionData - Transaction data
   * @param {string} userId - User ID
   * @returns {Promise<object>} Created transaction
   */
  async createTransaction(transactionData, userId) {
    try {
      const { amount, category, type, description, date } = transactionData;

      // Validate required fields
      if (!amount || !category || !type) {
        throw new ValidationError('Amount, category, and type are required');
      }

      // Validate type
      if (!['income', 'expense'].includes(type)) {
        throw new ValidationError('Type must be income or expense');
      }

      // Validate amount
      if (parseFloat(amount) < 0) {
        throw new ValidationError('Amount must be a positive number');
      }

      if (parseFloat(amount) > 1000000000) {
        throw new ValidationError('Amount is too large');
      }

      const transaction = await transactionRepository.create({
        amount: parseFloat(amount),
        category: category.trim(),
        type,
        description: (description || '').trim(),
        date: date ? new Date(date) : new Date(),
        user: userId
      });

      logger.info('Transaction created successfully', { transactionId: transaction._id, userId });
      return transaction;
    } catch (error) {
      logger.error('Error creating transaction', error, { userId, transactionData });
      throw error;
    }
  }

  /**
   * Update transaction
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated transaction
   */
  async updateTransaction(id, userId, updateData) {
    try {
      // Sanitize and validate update data
      const allowedFields = ['amount', 'category', 'type', 'description', 'date'];
      const sanitizedData = sanitizeUpdateData(updateData, allowedFields);

      // Validate amount if provided
      if (sanitizedData.amount !== undefined) {
        if (parseFloat(sanitizedData.amount) < 0) {
          throw new ValidationError('Amount must be a positive number');
        }
        if (parseFloat(sanitizedData.amount) > 1000000000) {
          throw new ValidationError('Amount is too large');
        }
        sanitizedData.amount = parseFloat(sanitizedData.amount);
      }

      // Validate type if provided
      if (sanitizedData.type && !['income', 'expense'].includes(sanitizedData.type)) {
        throw new ValidationError('Type must be income or expense');
      }

      // Handle date conversion
      if (sanitizedData.date) {
        sanitizedData.date = new Date(sanitizedData.date);
      }

      const transaction = await transactionRepository.update(id, userId, sanitizedData);

      logger.info('Transaction updated successfully', { transactionId: id, userId });
      return transaction;
    } catch (error) {
      logger.error('Error updating transaction', error, { id, userId, updateData });
      throw error;
    }
  }

  /**
   * Delete transaction
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   */
  async deleteTransaction(id, userId) {
    try {
      await transactionRepository.delete(id, userId);
      logger.info('Transaction deleted successfully', { transactionId: id, userId });
    } catch (error) {
      logger.error('Error deleting transaction', error, { id, userId });
      throw error;
    }
  }

  /**
   * Sanitize filter criteria
   * @private
   * @param {object} filters - Filter criteria
   * @returns {object} Sanitized filters
   */
  _sanitizeFilters(filters) {
    const sanitized = {};

    if (filters.category && typeof filters.category === 'string') {
      sanitized.category = filters.category.trim();
    }

    if (filters.type && ['income', 'expense'].includes(filters.type)) {
      sanitized.type = filters.type;
    }

    if (filters.startDate || filters.endDate) {
      sanitized.startDate = filters.startDate;
      sanitized.endDate = filters.endDate;
    }

    return sanitized;
  }
}

module.exports = new TransactionService();

