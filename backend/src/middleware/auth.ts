import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, extractTokenFromHeader } from '../utils/auth';
import logger from '../utils/logger';
import UserService from '../services/UserService';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    username: string;
  };
}

/**
 * Middleware to verify JWT token and authenticate user
 */
export const authenticateToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({
        success: false,
        message: 'Authorization header missing',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const token = extractTokenFromHeader(authHeader);
    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Invalid token format',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const payload = verifyAccessToken(token);
    if (!payload) {
      res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    req.user = payload;
    next();
  } catch (error) {
    logger.error(`Authentication error: ${error}`);
    res.status(500).json({
      success: false,
      message: 'Authentication failed',
      timestamp: new Date().toISOString(),
    });
  }
};

/**
 * Middleware for optional authentication (doesn't require token)
 */
export const optionalAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader) {
      const token = extractTokenFromHeader(authHeader);
      if (token) {
        const payload = verifyAccessToken(token);
        if (payload) {
          req.user = payload;
        }
      }
    }

    next();
  } catch (error) {
    logger.error(`Optional auth error: ${error}`);
    next();
  }
};

/**
 * Middleware to check if user is an admin
 */
export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Unauthorized',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // TODO: Check user role in database
    // For now, admins should be implemented with a roles table

    next();
  } catch (error) {
    logger.error(`Admin check error: ${error}`);
    res.status(500).json({
      success: false,
      message: 'Authorization check failed',
      timestamp: new Date().toISOString(),
    });
  }
};
