const Budget = require('../models/Budget');
const { NotFoundError } = require('../utils/errors');
const logger = require('../utils/logger');

/**
 * Budget Repository - Data access layer for Budget model
 */
class BudgetRepository {
  /**
   * Find budgets by user ID
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of budget documents
   */
  async findByUserId(userId) {
    try {
      return await Budget.find({ user: userId });
    } catch (error) {
      logger.error('Error finding budgets by user ID', error, { userId });
      throw error;
    }
  }

  /**
   * Find budget by ID and user ID
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @returns {Promise<object>} Budget document
   * @throws {NotFoundError} If budget not found
   */
  async findByIdAndUserId(id, userId) {
    try {
      const budget = await Budget.findOne({
        _id: id,
        user: userId
      });

      if (!budget) {
        throw new NotFoundError('Budget');
      }

      return budget;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding budget by ID', error, { id, userId });
      throw error;
    }
  }

  /**
   * Find budget by category, period, and user ID
   * @param {string} category - Budget category
   * @param {string} period - Budget period
   * @param {string} userId - User ID
   * @returns {Promise<object|null>} Budget document or null
   */
  async findByCategoryAndPeriod(category, period, userId) {
    try {
      return await Budget.findOne({
        category,
        period,
        user: userId
      });
    } catch (error) {
      logger.error('Error finding budget by category and period', error, { category, period, userId });
      throw error;
    }
  }

  /**
   * Create new budget
   * @param {object} budgetData - Budget data
   * @returns {Promise<object>} Created budget document
   */
  async create(budgetData) {
    try {
      const budget = new Budget(budgetData);
      await budget.save();
      return budget;
    } catch (error) {
      logger.error('Error creating budget', error, { budgetData });
      throw error;
    }
  }

  /**
   * Update budget
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated budget document
   * @throws {NotFoundError} If budget not found
   */
  async update(id, userId, updateData) {
    try {
      const budget = await Budget.findOneAndUpdate(
        { _id: id, user: userId },
        { $set: updateData },
        { new: true, runValidators: true }
      );

      if (!budget) {
        throw new NotFoundError('Budget');
      }

      return budget;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error updating budget', error, { id, userId });
      throw error;
    }
  }

  /**
   * Delete budget
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   * @throws {NotFoundError} If budget not found
   */
  async delete(id, userId) {
    try {
      const budget = await Budget.findOneAndDelete({
        _id: id,
        user: userId
      });

      if (!budget) {
        throw new NotFoundError('Budget');
      }
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error deleting budget', error, { id, userId });
      throw error;
    }
  }
}

module.exports = new BudgetRepository();

