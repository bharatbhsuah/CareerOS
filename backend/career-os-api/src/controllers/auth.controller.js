const { successResponse } = require('../utils/api-response');
const { AuthService } = require('../services/auth.service');

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  register = async (req, res, next) => {
    try {
      const data = await this.authService.register(req.body);
      res.status(201).json(successResponse('Registration completed successfully', data));
    } catch (error) {
      next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const data = await this.authService.login(req.body);
      res.json(successResponse('Login completed successfully', data));
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (req, res, next) => {
    try {
      const data = await this.authService.refreshToken(req.user.id);
      res.json(successResponse('Token refreshed successfully', data));
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (req, res, next) => {
    try {
      const data = await this.authService.forgotPassword(req.body);
      res.json(successResponse('Password reset instructions processed', data));
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (req, res, next) => {
    try {
      const data = await this.authService.resetPassword(req.body);
      res.json(successResponse('Password reset successfully', data));
    } catch (error) {
      next(error);
    }
  };

  me = async (req, res, next) => {
    try {
      const data = await this.authService.me(req.user.id);
      res.json(successResponse('Current user fetched successfully', data));
    } catch (error) {
      next(error);
    }
  };
}

module.exports = { AuthController };
