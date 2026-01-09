/**
 * Format date to locale date string
 * @param {Date|string} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString();
};

/**
 * Format date to ISO string for date inputs
 * @param {Date|string} date - Date to format
 * @returns {string} ISO date string (YYYY-MM-DD)
 */
export const formatDateForInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

/**
 * Get start of month date
 * @param {Date} date - Date to get start of month for
 * @returns {Date} Start of month date
 */
export const getStartOfMonth = (date = new Date()) => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

/**
 * Get start of week date (7 days ago)
 * @param {Date} date - Date to get start of week for
 * @returns {Date} Start of week date
 */
export const getStartOfWeek = (date = new Date()) => {
  return new Date(date.getTime() - 7 * 24 * 60 * 60 * 1000);
};

