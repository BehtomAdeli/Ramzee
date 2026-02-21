import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import UserService from '../services/UserService';
import logger from '../utils/logger';
import { ApiResponse } from '../utils/types';

export class AuthController {
  /**
   * Validation middleware for registration
   */
  static registerValidation = [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Invalid email address'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/)
      .withMessage(
        'Password must contain uppercase letter, number, and special character',
      ),
    body('username')
      .optional()
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage('Username must be 3-30 characters'),
    body('uri_netid')
      .optional()
      .trim()
      .matches(/^[a-zA-Z0-9]+$/)
      .withMessage('Invalid URI NetID format'),
  ];

  /**
   * Validation middleware for login
   */
  static loginValidation = [
    body('email')
      .isEmail()
      .normalizeEmail()
      .withMessage('Invalid email address'),
    body('password')
      .notEmpty()
      .withMessage('Password is required'),
  ];

  /**
   * Register a new user
   */
  static async register(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: errors.array()[0].msg,
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const { email, password, username, uri_netid } = req.body;

      // Check if user already exists
      const emailExists = await UserService.emailExists(email);
      if (emailExists) {
        res.status(409).json({
          success: false,
          message: 'Email already registered',
          timestamp: new Date().toISOString(),
        });
        return;
      }

      if (username) {
        const usernameExists = await UserService.usernameExists(username);
        if (usernameExists) {
          res.status(409).json({
            success: false,
            message: 'Username already taken',
            timestamp: new Date().toISOString(),
          });
          return;
        }
      }

      const { user, tokens } = await UserService.registerUser({
        email,
        password,
        username: username || email,
        uri_netid,
      });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: {
            id: user.id,
            email: user.email,
            username: user.username,
          },
          tokens,
        },
        timestamp: new Date().toISOString(),
      });

      logger.info(`User registered: ${email}`);
    } catch (error) {
      logger.error(`Registration error: ${error}`);
      res.status(500).json({
        success: false,
        message: 'Registration failed',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * Login user
   */
  static async login(req: Request, res: Response): Promise<void> {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: errors.array()[0].msg,
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const { email, password } = req.body;

      const { user, tokens } = await UserService.loginUser({
        email,
        password,
      });

      // Set secure HTTP-only cookie for refresh token
      res.cookie('refreshToken', tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user,
          tokens: {
            accessToken: tokens.accessToken,
            expiresIn: tokens.expiresIn,
          },
        },
        timestamp: new Date().toISOString(),
      });

      logger.info(`User logged in: ${email}`);
    } catch (error) {
      logger.error(`Login error: ${error}`);
      res.status(401).json({
        success: false,
        message: 'Login failed',
        error: error instanceof Error ? error.message : 'Invalid credentials',
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * Logout user
   */
  static async logout(req: Request, res: Response): Promise<void> {
    try {
      res.clearCookie('refreshToken');
      res.status(200).json({
        success: true,
        message: 'Logged out successfully',
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      logger.error(`Logout error: ${error}`);
      res.status(500).json({
        success: false,
        message: 'Logout failed',
        timestamp: new Date().toISOString(),
      });
    }
  }

  /**
   * Verify token
   */
  static async verifyToken(req: Request, res: Response): Promise<void> {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        res.status(401).json({
          success: false,
          message: 'No token provided',
          timestamp: new Date().toISOString(),
        });
        return;
      }

      const user = await UserService.verifyUserFromToken(authHeader);

      res.status(200).json({
        success: true,
        message: 'Token is valid',
        data: { user },
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      logger.error(`Token verification error: ${error}`);
      res.status(401).json({
        success: false,
        message: 'Invalid token',
        timestamp: new Date().toISOString(),
      });
    }
  }
}

export default AuthController;
