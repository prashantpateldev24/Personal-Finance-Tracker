const budgetService = require('../services/BudgetService');
const { sendSuccess } = require('../utils/response');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * Budget Controller - Handles HTTP requests for budgets
 */
class BudgetController {
  /**
   * Get all budgets for the authenticated user
   * @route GET /api/budgets
   * @access Private
   */
  getAll = asyncHandler(async (req, res) => {
    const budgets = await budgetService.getBudgets(req.user._id);

    sendSuccess(res, budgets, 'Budgets retrieved successfully');
  });

  /**
   * Get budget by ID
   * @route GET /api/budgets/:id
   * @access Private
   */
  getById = asyncHandler(async (req, res) => {
    const budget = await budgetService.getBudgetById(req.params.id, req.user._id);

    sendSuccess(res, budget, 'Budget retrieved successfully');
  });

  /**
   * Create or update budget
   * @route POST /api/budgets
   * @access Private
   */
  create = asyncHandler(async (req, res) => {
    const budget = await budgetService.createOrUpdateBudget(req.body, req.user._id);

    // Check if budget was newly created (has createdAt) or updated
    const isNew = budget.createdAt && 
                  new Date(budget.createdAt).getTime() === new Date(budget.updatedAt).getTime();
    
    const statusCode = isNew ? 201 : 200;
    const message = isNew ? 'Budget created successfully' : 'Budget updated successfully';

    sendSuccess(res, budget, message, statusCode);
  });

  /**
   * Update budget
   * @route PUT /api/budgets/:id
   * @access Private
   */
  update = asyncHandler(async (req, res) => {
    const budget = await budgetService.updateBudget(
      req.params.id,
      req.user._id,
      req.body
    );

    sendSuccess(res, budget, 'Budget updated successfully');
  });

  /**
   * Delete budget
   * @route DELETE /api/budgets/:id
   * @access Private
   */
  delete = asyncHandler(async (req, res) => {
    await budgetService.deleteBudget(req.params.id, req.user._id);

    sendSuccess(res, null, 'Budget deleted successfully');
  });
}

module.exports = new BudgetController();
