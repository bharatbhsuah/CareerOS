const { Router } = require('express');
const { AuthController } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { validationMiddleware } = require('../middleware/validation.middleware');
const {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator
} = require('../validators/auth.validator');

const authRouter = Router();
const authController = new AuthController();

authRouter.post(
  '/register',
  registerValidator,
  validationMiddleware,
  authController.register
);
authRouter.post('/login', loginValidator, validationMiddleware, authController.login);
authRouter.post(
  '/refresh-token',
  authMiddleware,
  authController.refreshToken
);
authRouter.post(
  '/forgot-password',
  forgotPasswordValidator,
  validationMiddleware,
  authController.forgotPassword
);
authRouter.post(
  '/reset-password',
  resetPasswordValidator,
  validationMiddleware,
  authController.resetPassword
);
authRouter.get('/me', authMiddleware, authController.me);

module.exports = { authRouter };
