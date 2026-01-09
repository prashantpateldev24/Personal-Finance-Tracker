/**
 * Type definitions (JSDoc) for better IDE support and documentation
 */

/**
 * @typedef {Object} User
 * @property {string} id - User ID
 * @property {string} name - User name
 * @property {string} email - User email
 */

/**
 * @typedef {Object} Transaction
 * @property {string} _id - Transaction ID
 * @property {number} amount - Transaction amount
 * @property {string} category - Transaction category
 * @property {'income'|'expense'} type - Transaction type
 * @property {string} description - Transaction description
 * @property {Date|string} date - Transaction date
 * @property {string} user - User ID
 */

/**
 * @typedef {Object} Budget
 * @property {string} _id - Budget ID
 * @property {string} category - Budget category
 * @property {number} amount - Budget amount
 * @property {'weekly'|'monthly'} period - Budget period
 * @property {string} user - User ID
 * @property {number} [actualSpending] - Actual spending (from API)
 * @property {number} [remaining] - Remaining budget (from API)
 */

/**
 * @typedef {Object} FinancialSummary
 * @property {number} totalIncome - Total income
 * @property {number} totalExpenses - Total expenses
 * @property {number} savings - Total savings
 * @property {number} balance - Current balance
 */

/**
 * @typedef {Object} CategoryBreakdown
 * @property {string} _id - Category name
 * @property {number} total - Total amount for category
 * @property {number} count - Number of transactions
 */

/**
 * @typedef {Object} BudgetStatus
 * @property {string} category - Budget category
 * @property {number} budgetAmount - Budget amount
 * @property {number} spent - Amount spent
 * @property {number} remaining - Remaining amount
 * @property {number} percentage - Percentage used
 * @property {boolean} isOverBudget - Whether over budget
 * @property {boolean} isNearLimit - Whether near limit (>=80%)
 * @property {'weekly'|'monthly'} period - Budget period
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success - Whether request was successful
 * @property {string} message - Response message
 * @property {*} [data] - Response data
 * @property {*} [errors] - Error details (if any)
 */

/**
 * @typedef {Object} PaginationInfo
 * @property {number} page - Current page number
 * @property {number} limit - Items per page
 * @property {number} total - Total number of items
 * @property {number} totalPages - Total number of pages
 * @property {boolean} hasNext - Whether there is a next page
 * @property {boolean} hasPrev - Whether there is a previous page
 */

