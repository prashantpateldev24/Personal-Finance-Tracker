const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/BudgetController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validator');
const {
  createBudgetValidation,
  updateBudgetValidation
} = require('../validators/budgetValidator');

/**
 * Budget Routes
 * All routes require authentication
 */

/**
 * @route   GET /api/budgets
 * @desc    Get all budgets for the authenticated user
 * @access  Private
 */
router.get('/', auth, budgetController.getAll);

/**
 * @route   GET /api/budgets/:id
 * @desc    Get budget by ID
 * @access  Private
 */
router.get('/:id', auth, budgetController.getById);

/**
 * @route   POST /api/budgets
 * @desc    Create or update a budget
 * @access  Private
 */
router.post('/', auth, createBudgetValidation, validate, budgetController.create);

/**
 * @route   PUT /api/budgets/:id
 * @desc    Update a budget
 * @access  Private
 */
router.put('/:id', auth, updateBudgetValidation, validate, budgetController.update);

/**
 * @route   DELETE /api/budgets/:id
 * @desc    Delete a budget
 * @access  Private
 */
router.delete('/:id', auth, budgetController.delete);

module.exports = router;
