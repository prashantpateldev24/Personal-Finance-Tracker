const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/TransactionController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validator');
const {
  createTransactionValidation,
  updateTransactionValidation,
  getTransactionsValidation
} = require('../validators/transactionValidator');

/**
 * Transaction Routes
 * All routes require authentication
 */

/**
 * @route   GET /api/transactions
 * @desc    Get all transactions for the authenticated user
 * @access  Private
 */
router.get('/', auth, getTransactionsValidation, validate, transactionController.getAll);

/**
 * @route   GET /api/transactions/:id
 * @desc    Get transaction by ID
 * @access  Private
 */
router.get('/:id', auth, transactionController.getById);

/**
 * @route   POST /api/transactions
 * @desc    Create a new transaction
 * @access  Private
 */
router.post('/', auth, createTransactionValidation, validate, transactionController.create);

/**
 * @route   PUT /api/transactions/:id
 * @desc    Update a transaction
 * @access  Private
 */
router.put('/:id', auth, updateTransactionValidation, validate, transactionController.update);

/**
 * @route   DELETE /api/transactions/:id
 * @desc    Delete a transaction
 * @access  Private
 */
router.delete('/:id', auth, transactionController.delete);

module.exports = router;

