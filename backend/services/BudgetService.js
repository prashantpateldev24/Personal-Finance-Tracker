const budgetRepository = require('../repositories/BudgetRepository');
const transactionRepository = require('../repositories/TransactionRepository');
const { ValidationError } = require('../utils/errors');
const logger = require('../utils/logger');
const { sanitizeUpdateData } = require('../utils/sanitize');

/**
 * Budget Service - Business logic for budgets
 */
class BudgetService {
  /**
   * Get budgets for a user with actual spending
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of budgets with spending data
   */
  async getBudgets(userId) {
    try {
      const budgets = await budgetRepository.findByUserId(userId);

      // Calculate actual spending for each budget
      const budgetsWithSpending = await Promise.all(
        budgets.map(async (budget) => {
          const actualSpending = await this._calculateActualSpending(
            userId,
            budget.category,
            budget.period
          );

          return {
            ...budget.toObject(),
            actualSpending,
            remaining: budget.amount - actualSpending
          };
        })
      );

      return budgetsWithSpending;
    } catch (error) {
      logger.error('Error getting budgets', error, { userId });
      throw error;
    }
  }

  /**
   * Get budget by ID
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @returns {Promise<object>} Budget document
   */
  async getBudgetById(id, userId) {
    try {
      return await budgetRepository.findByIdAndUserId(id, userId);
    } catch (error) {
      logger.error('Error getting budget by ID', error, { id, userId });
      throw error;
    }
  }

  /**
   * Create or update budget
   * @param {object} budgetData - Budget data
   * @param {string} userId - User ID
   * @returns {Promise<object>} Created or updated budget
   */
  async createOrUpdateBudget(budgetData, userId) {
    try {
      const { category, amount, period = 'monthly' } = budgetData;

      // Validate required fields
      if (!category || !amount) {
        throw new ValidationError('Category and amount are required');
      }

      // Validate amount
      if (parseFloat(amount) < 0) {
        throw new ValidationError('Amount must be a positive number');
      }

      if (parseFloat(amount) > 1000000000) {
        throw new ValidationError('Amount is too large');
      }

      // Validate period
      if (!['weekly', 'monthly'].includes(period)) {
        throw new ValidationError('Period must be weekly or monthly');
      }

      // Check if budget already exists
      const existingBudget = await budgetRepository.findByCategoryAndPeriod(
        category.trim(),
        period,
        userId
      );

      if (existingBudget) {
        // Update existing budget
        const updatedBudget = await budgetRepository.update(
          existingBudget._id,
          userId,
          { amount: parseFloat(amount) }
        );

        logger.info('Budget updated successfully', {
          budgetId: updatedBudget._id,
          userId
        });

        return updatedBudget;
      }

      // Create new budget
      const budget = await budgetRepository.create({
        category: category.trim(),
        amount: parseFloat(amount),
        period,
        user: userId
      });

      logger.info('Budget created successfully', { budgetId: budget._id, userId });
      return budget;
    } catch (error) {
      logger.error('Error creating or updating budget', error, { userId, budgetData });
      throw error;
    }
  }

  /**
   * Update budget
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @param {object} updateData - Data to update
   * @returns {Promise<object>} Updated budget
   */
  async updateBudget(id, userId, updateData) {
    try {
      // Sanitize and validate update data
      const allowedFields = ['amount', 'period'];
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

      // Validate period if provided
      if (sanitizedData.period && !['weekly', 'monthly'].includes(sanitizedData.period)) {
        throw new ValidationError('Period must be weekly or monthly');
      }

      const budget = await budgetRepository.update(id, userId, sanitizedData);

      logger.info('Budget updated successfully', { budgetId: id, userId });
      return budget;
    } catch (error) {
      logger.error('Error updating budget', error, { id, userId, updateData });
      throw error;
    }
  }

  /**
   * Delete budget
   * @param {string} id - Budget ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   */
  async deleteBudget(id, userId) {
    try {
      await budgetRepository.delete(id, userId);
      logger.info('Budget deleted successfully', { budgetId: id, userId });
    } catch (error) {
      logger.error('Error deleting budget', error, { id, userId });
      throw error;
    }
  }

  /**
   * Get budget status with spending information
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of budget status objects
   */
  async getBudgetStatus(userId) {
    try {
      const budgets = await budgetRepository.findByUserId(userId);
      const now = new Date();

      const budgetStatus = await Promise.all(
        budgets.map(async (budget) => {
          const actualSpending = await this._calculateActualSpending(
            userId,
            budget.category,
            budget.period
          );

          const remaining = budget.amount - actualSpending;
          const percentage = (actualSpending / budget.amount) * 100;
          const isOverBudget = actualSpending > budget.amount;
          const isNearLimit = percentage >= 80 && !isOverBudget;

          return {
            category: budget.category,
            budgetAmount: budget.amount,
            spent: actualSpending,
            remaining,
            percentage: Math.round(percentage),
            isOverBudget,
            isNearLimit,
            period: budget.period
          };
        })
      );

      return budgetStatus;
    } catch (error) {
      logger.error('Error getting budget status', error, { userId });
      throw error;
    }
  }

  /**
   * Calculate actual spending for a budget
   * @private
   * @param {string} userId - User ID
   * @param {string} category - Budget category
   * @param {string} period - Budget period
   * @returns {Promise<number>} Actual spending amount
   */
  async _calculateActualSpending(userId, category, period) {
    try {
      const now = new Date();
      const startDate = period === 'monthly'
        ? new Date(now.getFullYear(), now.getMonth(), 1)
        : new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      const result = await transactionRepository.aggregate(
        {
          user: userId,
          category,
          type: 'expense',
          date: { $gte: startDate }
        },
        [
          {
            $group: {
              _id: null,
              total: { $sum: '$amount' }
            }
          }
        ]
      );

      return result[0]?.total || 0;
    } catch (error) {
      logger.error('Error calculating actual spending', error, { userId, category, period });
      return 0;
    }
  }
}

module.exports = new BudgetService();

