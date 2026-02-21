import express from 'express';
import AuthController from '../controllers/AuthController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

/**
 * POST /api/v1/auth/register
 * Register a new user
 */
router.post(
  '/register',
  AuthController.registerValidation,
  AuthController.register,
);

/**
 * POST /api/v1/auth/login
 * Login user
 */
router.post(
  '/login',
  AuthController.loginValidation,
  AuthController.login,
);

/**
 * POST /api/v1/auth/logout
 * Logout user
 */
router.post('/logout', authenticateToken, AuthController.logout);

/**
 * POST /api/v1/auth/verify
 * Verify JWT token
 */
router.get('/verify', authenticateToken, AuthController.verifyToken);

export default router;
