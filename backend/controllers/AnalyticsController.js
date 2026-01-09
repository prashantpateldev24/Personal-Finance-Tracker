const analyticsService = require('../services/AnalyticsService');
const { sendSuccess } = require('../utils/response');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * Analytics Controller - Handles HTTP requests for analytics
 */
class AnalyticsController {
  /**
   * Get financial summary
   * @route GET /api/analytics/summary
   * @access Private
   */
  getSummary = asyncHandler(async (req, res) => {
    const { startDate, endDate } = req.query;
    const filters = { startDate, endDate };

    const summary = await analyticsService.getSummary(req.user._id, filters);

    sendSuccess(res, summary, 'Financial summary retrieved successfully');
  });

  /**
   * Get category breakdown
   * @route GET /api/analytics/by-category
   * @access Private
   */
  getCategoryBreakdown = asyncHandler(async (req, res) => {
    const { startDate, endDate, type } = req.query;
    const filters = { startDate, endDate, type };

    const breakdown = await analyticsService.getCategoryBreakdown(req.user._id, filters);

    sendSuccess(res, breakdown, 'Category breakdown retrieved successfully');
  });

  /**
   * Get spending trends
   * @route GET /api/analytics/trends
   * @access Private
   */
  getTrends = asyncHandler(async (req, res) => {
    const { period = 'month' } = req.query;

    const trends = await analyticsService.getTrends(req.user._id, period);

    sendSuccess(res, trends, 'Trends retrieved successfully');
  });

  /**
   * Get budget status
   * @route GET /api/analytics/budget-status
   * @access Private
   */
  getBudgetStatus = asyncHandler(async (req, res) => {
    const budgetStatus = await analyticsService.getBudgetStatus(req.user._id);

    sendSuccess(res, budgetStatus, 'Budget status retrieved successfully');
  });
}

module.exports = new AnalyticsController();

