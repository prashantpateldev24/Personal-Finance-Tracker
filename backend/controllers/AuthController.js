const authService = require('../services/AuthService');
const { sendSuccess } = require('../utils/response');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * Authentication Controller - Handles HTTP requests for authentication
 */
class AuthController {
  /**
   * Register a new user
   * @route POST /api/auth/register
   * @access Public
   */
  register = asyncHandler(async (req, res) => {
    const result = await authService.register(req.body);
    sendSuccess(res, result, 'User registered successfully', 201);
  });

  /**
   * Login user
   * @route POST /api/auth/login
   * @access Public
   */
  login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    sendSuccess(res, result, 'Login successful');
  });

  /**
   * Get current authenticated user
   * @route GET /api/auth/me
   * @access Private
   */
  getMe = asyncHandler(async (req, res) => {
    const user = await authService.getCurrentUser(req.user._id);
    sendSuccess(res, { user }, 'User retrieved successfully');
  });
}

module.exports = new AuthController();

