const { body, query } = require('express-validator');

/**
 * Validation rules for transaction creation
 */
const createTransactionValidation = [
  body('amount')
    .isFloat({ min: 0 })
    .withMessage('Amount must be a positive number')
    .custom((value) => {
      if (value > 1000000000) {
        throw new Error('Amount is too large');
      }
      return true;
    }),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required')
    .isLength({ max: 50 })
    .withMessage('Category must be less than 50 characters'),
  body('type')
    .isIn(['income', 'expense'])
    .withMessage('Type must be income or expense'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date')
];

/**
 * Validation rules for transaction update
 */
const updateTransactionValidation = [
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
  body('category')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Category cannot be empty')
    .isLength({ max: 50 })
    .withMessage('Category must be less than 50 characters'),
  body('type')
    .optional()
    .isIn(['income', 'expense'])
    .withMessage('Type must be income or expense'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date')
];

/**
 * Validation rules for transaction query parameters
 */
const getTransactionsValidation = [
  query('category')
    .optional()
    .trim()
    .isLength({ max: 50 }),
  query('type')
    .optional()
    .isIn(['income', 'expense']),
  query('startDate')
    .optional()
    .isISO8601(),
  query('endDate')
    .optional()
    .isISO8601(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 1000 })
    .withMessage('Limit must be between 1 and 1000')
];

module.exports = {
  createTransactionValidation,
  updateTransactionValidation,
  getTransactionsValidation
};

