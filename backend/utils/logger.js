/**
 * Simple logger utility
 * In production, replace with winston or similar
 */

const isDevelopment = process.env.NODE_ENV !== 'production';

const logger = {
  /**
   * Log info message
   * @param {string} message - Log message
   * @param {object} meta - Additional metadata
   */
  info: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO] ${message}`, Object.keys(meta).length > 0 ? meta : '');
  },

  /**
   * Log error message
   * @param {string} message - Error message
   * @param {Error} error - Error object
   * @param {object} meta - Additional metadata
   */
  error: (message, error = null, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR] ${message}`, error || '', Object.keys(meta).length > 0 ? meta : '');
    if (error && error.stack && isDevelopment) {
      console.error(error.stack);
    }
  },

  /**
   * Log warning message
   * @param {string} message - Warning message
   * @param {object} meta - Additional metadata
   */
  warn: (message, meta = {}) => {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] [WARN] ${message}`, Object.keys(meta).length > 0 ? meta : '');
  },

  /**
   * Log debug message (only in development)
   * @param {string} message - Debug message
   * @param {object} meta - Additional metadata
   */
  debug: (message, meta = {}) => {
    if (isDevelopment) {
      const timestamp = new Date().toISOString();
      console.log(`[${timestamp}] [DEBUG] ${message}`, Object.keys(meta).length > 0 ? meta : '');
    }
  }
};

module.exports = logger;

