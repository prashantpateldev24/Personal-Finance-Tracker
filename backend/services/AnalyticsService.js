const transactionRepository = require('../repositories/TransactionRepository');
const budgetService = require('../services/BudgetService');
const logger = require('../utils/logger');

/**
 * Analytics Service - Business logic for analytics and reporting
 */
class AnalyticsService {
  /**
   * Get financial summary (income, expenses, savings)
   * @param {string} userId - User ID
   * @param {object} filters - Date range filters
   * @returns {Promise<object>} Financial summary
   */
  async getSummary(userId, filters = {}) {
    try {
      const matchQuery = { user: userId };

      // Apply date filters
      if (filters.startDate || filters.endDate) {
        matchQuery.date = {};
        if (filters.startDate) {
          const start = new Date(filters.startDate);
          if (!isNaN(start.getTime())) {
            matchQuery.date.$gte = start;
          }
        }
        if (filters.endDate) {
          const end = new Date(filters.endDate);
          if (!isNaN(end.getTime())) {
            matchQuery.date.$lte = end;
          }
        }
      }

      // Get income and expenses in parallel
      const [income, expenses] = await Promise.all([
        transactionRepository.aggregate(
          { ...matchQuery, type: 'income' },
          [{ $group: { _id: null, total: { $sum: '$amount' } } }]
        ),
        transactionRepository.aggregate(
          { ...matchQuery, type: 'expense' },
          [{ $group: { _id: null, total: { $sum: '$amount' } } }]
        )
      ]);

      const totalIncome = income[0]?.total || 0;
      const totalExpenses = expenses[0]?.total || 0;
      const savings = totalIncome - totalExpenses;

      return {
        totalIncome,
        totalExpenses,
        savings,
        balance: savings
      };
    } catch (error) {
      logger.error('Error getting financial summary', error, { userId, filters });
      throw error;
    }
  }

  /**
   * Get spending breakdown by category
   * @param {string} userId - User ID
   * @param {object} filters - Filter criteria
   * @returns {Promise<Array>} Category breakdown
   */
  async getCategoryBreakdown(userId, filters = {}) {
    try {
      const matchQuery = { user: userId };

      // Apply type filter
      if (filters.type && ['income', 'expense'].includes(filters.type)) {
        matchQuery.type = filters.type;
      }

      // Apply date filters
      if (filters.startDate || filters.endDate) {
        matchQuery.date = {};
        if (filters.startDate) {
          const start = new Date(filters.startDate);
          if (!isNaN(start.getTime())) {
            matchQuery.date.$gte = start;
          }
        }
        if (filters.endDate) {
          const end = new Date(filters.endDate);
          if (!isNaN(end.getTime())) {
            matchQuery.date.$lte = end;
          }
        }
      }

      const categoryBreakdown = await transactionRepository.aggregate(
        matchQuery,
        [
          {
            $group: {
              _id: '$category',
              total: { $sum: '$amount' },
              count: { $sum: 1 }
            }
          },
          { $sort: { total: -1 } }
        ]
      );

      return categoryBreakdown;
    } catch (error) {
      logger.error('Error getting category breakdown', error, { userId, filters });
      throw error;
    }
  }

  /**
   * Get spending trends over time
   * @param {string} userId - User ID
   * @param {string} period - Period type (day, week, month)
   * @returns {Promise<Array>} Trends data
   */
  async getTrends(userId, period = 'month') {
    try {
      // Validate period
      const validPeriods = ['day', 'week', 'month'];
      const validPeriod = validPeriods.includes(period) ? period : 'month';

      // Determine date format based on period
      let groupFormat;
      switch (validPeriod) {
        case 'day':
          groupFormat = { $dateToString: { format: '%Y-%m-%d', date: '$date' } };
          break;
        case 'week':
          groupFormat = { $dateToString: { format: '%Y-W%V', date: '$date' } };
          break;
        default:
          groupFormat = { $dateToString: { format: '%Y-%m', date: '$date' } };
      }

      const trends = await transactionRepository.aggregate(
        { user: userId },
        [
          {
            $group: {
              _id: {
                period: groupFormat,
                type: '$type'
              },
              total: { $sum: '$amount' }
            }
          },
          { $sort: { '_id.period': 1 } }
        ]
      );

      return trends;
    } catch (error) {
      logger.error('Error getting trends', error, { userId, period });
      throw error;
    }
  }

  /**
   * Get budget status
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Budget status array
   */
  async getBudgetStatus(userId) {
    try {
      return await budgetService.getBudgetStatus(userId);
    } catch (error) {
      logger.error('Error getting budget status', error, { userId });
      throw error;
    }
  }
}

module.exports = new AnalyticsService();

