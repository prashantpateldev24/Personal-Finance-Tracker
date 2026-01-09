const { body } = require('express-validator');

/**
 * Validation rules for budget creation
 */
const createBudgetValidation = [
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required')
    .isLength({ max: 50 })
    .withMessage('Category must be less than 50 characters'),
  body('amount')
    .isFloat({ min: 0 })
    .withMessage('Amount must be a positive number')
    .custom((value) => {
      if (value > 1000000000) {
        throw new Error('Amount is too large');
      }
      return true;
    }),
  body('period')
    .optional()
    .isIn(['weekly', 'monthly'])
    .withMessage('Period must be weekly or monthly')
];

/**
 * Validation rules for budget update
 */
const updateBudgetValidation = [
  body('amount')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Amount must be a positive number')
    .custom((value) => {
      if (value > 1000000000) {
        throw new Error('Amount is too large');
      }
      return true;
    }),
  body('period')
    .optional()
    .isIn(['weekly', 'monthly'])
    .withMessage('Period must be weekly or monthly')
];

module.exports = {
  createBudgetValidation,
  updateBudgetValidation
};

