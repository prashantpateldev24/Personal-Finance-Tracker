const logger = require('../utils/logger');
const { AppError } = require('../utils/errors');
const { sendError } = require('../utils/response');

/**
 * Global error handling middleware
 * @param {Error} err - Error object
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {Function} next - Express next function
 */
const errorHandler = (err, req, res, next) => {
  // If error is already an AppError instance, use it directly
  let error = err;

  // Log error
  logger.error('Error occurred', err, {
    path: req.path,
    method: req.method,
    body: req.body
  });

  // If error is already an AppError, use it as is
  if (err instanceof AppError) {
    error = err;
  }
  // Mongoose bad ObjectId
  else if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = new AppError(message, 404);
  }
  // Mongoose duplicate key
  else if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    const message = `${field} already exists`;
    error = new AppError(message, 409);
  }
  // Mongoose validation error
  else if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors || {}).map(e => e.message);
    const message = 'Validation failed';
    error = new AppError(message, 400);
    error.errors = errors;
  }
  // JWT errors
  else if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    error = new AppError(message, 401);
  }
  else if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    error = new AppError(message, 401);
  }
  // Default to 500 server error
  else {
    error = new AppError(
      err.message || 'Server Error',
      500,
      false // Not operational error
    );
  }

  // Send error response
  // Check if response was already sent
  if (!res.headersSent) {
    sendError(
      res,
      error.message || 'Server Error',
      error.statusCode || 500,
      error.errors || null
    );
  } else {
    // If response was already sent, log the error
    logger.error('Error after response was sent', error);
  }
};

module.exports = errorHandler;

