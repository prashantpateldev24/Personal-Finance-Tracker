/**
 * Input sanitization utilities
 */

/**
 * Sanitize string input - remove dangerous characters
 * @param {string} input - Input string
 * @returns {string} Sanitized string
 */
const sanitizeString = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

/**
 * Sanitize object - recursively sanitize all string values
 * @param {object} obj - Object to sanitize
 * @returns {object} Sanitized object
 */
const sanitizeObject = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date)) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

/**
 * Sanitize update data - only allow specific fields
 * @param {object} data - Data to sanitize
 * @param {Array<string>} allowedFields - Allowed field names
 * @returns {object} Sanitized object with only allowed fields
 */
const sanitizeUpdateData = (data, allowedFields) => {
  if (!data || typeof data !== 'object') return {};
  
  const sanitized = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      if (typeof data[field] === 'string') {
        sanitized[field] = sanitizeString(data[field]);
      } else {
        sanitized[field] = data[field];
      }
    }
  }
  return sanitized;
};

module.exports = {
  sanitizeString,
  sanitizeObject,
  sanitizeUpdateData
};

