const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const { NotFoundError } = require('../utils/errors');
const logger = require('../utils/logger');

/**
 * Transaction Repository - Data access layer for Transaction model
 */
class TransactionRepository {
  /**
   * Find transactions by user ID with filters
   * @param {string} userId - User ID
   * @param {object} filters - Filter criteria
   * @param {number} limit - Maximum number of results
   * @returns {Promise<Array>} Array of transaction documents
   */
  async findByUserId(userId, filters = {}, limit = 100) {
    try {
      const query = { user: userId };

      // Apply filters
      if (filters.category) {
        query.category = filters.category;
      }
      if (filters.type) {
        query.type = filters.type;
      }
      if (filters.startDate || filters.endDate) {
        query.date = {};
        if (filters.startDate) {
          query.date.$gte = new Date(filters.startDate);
        }
        if (filters.endDate) {
          query.date.$lte = new Date(filters.endDate);
        }
      }

      return await Transaction.find(query)
        .sort({ date: -1 })
        .limit(limit);
    } catch (error) {
      logger.error('Error finding transactions by user ID', error, { userId, filters });
      throw error;
    }
  }

  /**
   * Find transaction by ID and user ID
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @returns {Promise<object>} Transaction document
   * @throws {NotFoundError} If transaction not found
   */
  async findByIdAndUserId(id, userId) {
    try {
      const transaction = await Transaction.findOne({
        _id: id,
        user: userId
      });

      if (!transaction) {
        throw new NotFoundError('Transaction');
      }

      return transaction;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding transaction by ID', error, { id, userId });
      throw error;
    }
  }

  /**
   * Create new transaction
   * @param {object} transactionData - Transaction data
   * @returns {Promise<object>} Created transaction document
   */
  async create(transactionData) {
    try {
      const transaction = new Transaction(transactionData);
      await transaction.save();
      return transaction;
    } catch (error) {
      logger.error('Error creating transaction', error, { transactionData });
      throw error;
    }
  }

  /**
   * Update transaction
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated transaction document
   * @throws {NotFoundError} If transaction not found
   */
  async update(id, userId, updateData) {
    try {
      const transaction = await Transaction.findOneAndUpdate(
        { _id: id, user: userId },
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!transaction) {
        throw new NotFoundError('Transaction');
      }

      return transaction;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error updating transaction', error, { id, userId });
      throw error;
    }
  }

  /**
   * Delete transaction
   * @param {string} id - Transaction ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   * @throws {NotFoundError} If transaction not found
   */
  async delete(id, userId) {
    try {
      const transaction = await Transaction.findOneAndDelete({
        _id: id,
        user: userId
      });

      if (!transaction) {
        throw new NotFoundError('Transaction');
      }
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error deleting transaction', error, { id, userId });
      throw error;
    }
  }

  /**
   * Aggregate transactions for analytics
   * @param {object} matchQuery - MongoDB match query
   * @param {Array} pipeline - Additional aggregation pipeline stages
   * @returns {Promise<Array>} Aggregation results
   */
  async aggregate(matchQuery, pipeline = []) {
    try {
      // Convert user ID to ObjectId if it's a string
      if (matchQuery.user && typeof matchQuery.user === 'string') {
        matchQuery.user = new mongoose.Types.ObjectId(matchQuery.user);
      }

      return await Transaction.aggregate([
        { $match: matchQuery },
        ...pipeline
      ]);
    } catch (error) {
      logger.error('Error aggregating transactions', error, { matchQuery });
      throw error;
    }
  }
}

module.exports = new TransactionRepository();

