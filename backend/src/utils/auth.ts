import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import config from '../config';
import { JWTPayload, AuthTokens } from './types';
import logger from './logger';

// JWT Token Generation
export const generateTokens = (
  userId: string,
  email: string,
  username: string,
): AuthTokens => {
  const payload: JWTPayload = {
    userId,
    email,
    username,
  };

  const accessToken = jwt.sign(payload, config.JWT.secret, {
    expiresIn: config.JWT.expiresIn,
  });

  const refreshToken = jwt.sign(payload, config.JWT.refreshSecret, {
    expiresIn: config.JWT.refreshExpiresIn,
  });

  return {
    accessToken,
    refreshToken,
    expiresIn: config.JWT.expiresIn,
  };
};

// JWT Token Verification
export const verifyAccessToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, config.JWT.secret) as JWTPayload;
  } catch (error) {
    logger.debug(`Invalid access token: ${error}`);
    return null;
  }
};

export const verifyRefreshToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, config.JWT.refreshSecret) as JWTPayload;
  } catch (error) {
    logger.debug(`Invalid refresh token: ${error}`);
    return null;
  }
};

// Password Hashing
const SALT_ROUNDS = 10;

export const hashPassword = async (password: string): Promise<string> => {
  return bcryptjs.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  return bcryptjs.compare(password, hash);
};

// Token from Header
export const extractTokenFromHeader = (bearerToken: string): string | null => {
  if (!bearerToken || !bearerToken.startsWith('Bearer ')) {
    return null;
  }
  return bearerToken.slice(7);
};

// Decode Token (without verification - for inspection)
export const decodeToken = (token: string): JWTPayload | null => {
  try {
    return jwt.decode(token) as JWTPayload;
  } catch (error) {
    logger.debug(`Error decoding token: ${error}`);
    return null;
  }
};
