const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/AnalyticsController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validator');
const {
  getSummaryValidation,
  getCategoryBreakdownValidation,
  getTrendsValidation
} = require('../validators/analyticsValidator');

/**
 * Analytics Routes
 * All routes require authentication
 */

/**
 * @route   GET /api/analytics/summary
 * @desc    Get financial summary (income, expenses, savings)
 * @access  Private
 */
router.get('/summary', auth, getSummaryValidation, validate, analyticsController.getSummary);

/**
 * @route   GET /api/analytics/by-category
 * @desc    Get spending breakdown by category
 * @access  Private
 */
router.get('/by-category', auth, getCategoryBreakdownValidation, validate, analyticsController.getCategoryBreakdown);

/**
 * @route   GET /api/analytics/trends
 * @desc    Get spending trends over time
 * @access  Private
 */
router.get('/trends', auth, getTrendsValidation, validate, analyticsController.getTrends);

/**
 * @route   GET /api/analytics/budget-status
 * @desc    Get budget status and alerts
 * @access  Private
 */
router.get('/budget-status', auth, analyticsController.getBudgetStatus);

module.exports = router;
