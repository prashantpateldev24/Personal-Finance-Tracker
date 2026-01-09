const transactionService = require('../services/TransactionService');
const { sendSuccess } = require('../utils/response');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * Transaction Controller - Handles HTTP requests for transactions
 */
class TransactionController {
  /**
   * Get all transactions for the authenticated user
   * @route GET /api/transactions
   * @access Private
   */
  getAll = asyncHandler(async (req, res) => {
    const { category, type, startDate, endDate, limit } = req.query;
    const filters = { category, type, startDate, endDate };
    const maxLimit = parseInt(limit) || 100;

    const transactions = await transactionService.getTransactions(
      req.user._id,
      filters,
      maxLimit
    );

    sendSuccess(res, transactions, 'Transactions retrieved successfully');
  });

  /**
   * Get transaction by ID
   * @route GET /api/transactions/:id
   * @access Private
   */
  getById = asyncHandler(async (req, res) => {
    const transaction = await transactionService.getTransactionById(
      req.params.id,
      req.user._id
    );

    sendSuccess(res, transaction, 'Transaction retrieved successfully');
  });

  /**
   * Create new transaction
   * @route POST /api/transactions
   * @access Private
   */
  create = asyncHandler(async (req, res) => {
    const transaction = await transactionService.createTransaction(
      req.body,
      req.user._id
    );

    sendSuccess(res, transaction, 'Transaction created successfully', 201);
  });

  /**
   * Update transaction
   * @route PUT /api/transactions/:id
   * @access Private
   */
  update = asyncHandler(async (req, res) => {
    const transaction = await transactionService.updateTransaction(
      req.params.id,
      req.user._id,
      req.body
    );

    sendSuccess(res, transaction, 'Transaction updated successfully');
  });

  /**
   * Delete transaction
   * @route DELETE /api/transactions/:id
   * @access Private
   */
  delete = asyncHandler(async (req, res) => {
    await transactionService.deleteTransaction(req.params.id, req.user._id);

    sendSuccess(res, null, 'Transaction deleted successfully');
  });
}

module.exports = new TransactionController();

