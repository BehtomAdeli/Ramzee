import { v4 as uuid } from 'uuid';
import pool from '../utils/database';
import logger from '../utils/logger';
import {
  User,
  UserProfile,
  UserRequest,
  UserLoginRequest,
  AuthTokens,
} from '../utils/types';
import {
  hashPassword,
  comparePassword,
  generateTokens,
  extractTokenFromHeader,
  verifyAccessToken,
} from '../utils/auth';

export class UserService {
  /**
   * Register a new user with URI NetID
   */
  async registerUser(data: UserRequest): Promise<{ user: User; tokens: AuthTokens }> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const userId = uuid();
      const hashedPassword = await hashPassword(data.password);

      // Check if user already exists
      const existingUser = await client.query(
        'SELECT id FROM users WHERE email = $1 OR username = $2',
        [data.email, data.username],
      );

      if (existingUser.rows.length > 0) {
        throw new Error('User with this email or username already exists');
      }

      // Insert user
      const result = await client.query(
        `INSERT INTO users (id, email, uri_netid, username, password_hash, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
         RETURNING id, email, uri_netid, username, created_at, updated_at`,
        [userId, data.email, data.uri_netid || null, data.username || data.email, hashedPassword],
      );

      await client.query('COMMIT');

      const user = result.rows[0];
      const tokens = generateTokens(user.id, user.email, user.username);

      logger.info(`User registered: ${user.email}`);

      return {
        user,
        tokens,
      };
    } catch (error) {
      await client.query('ROLLBACK');
      logger.error(`User registration error: ${error}`);
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Login user with email and password
   */
  async loginUser(data: UserLoginRequest): Promise<{ user: UserProfile; tokens: AuthTokens }> {
    const result = await pool.query(
      `SELECT id, email, username, password_hash, profile_bio, avatar_url, created_at
       FROM users
       WHERE email = $1 AND deleted_at IS NULL`,
      [data.email],
    );

    if (result.rows.length === 0) {
      throw new Error('Invalid email or password');
    }

    const user = result.rows[0];
    const passwordMatch = await comparePassword(data.password, user.password_hash);

    if (!passwordMatch) {
      throw new Error('Invalid email or password');
    }

    const tokens = generateTokens(user.id, user.email, user.username);

    // Fetch follower/following counts
    const followStats = await pool.query(
      `SELECT 
        (SELECT COUNT(*) FROM relationships WHERE following_id = $1) as follower_count,
        (SELECT COUNT(*) FROM relationships WHERE follower_id = $1) as following_count,
        (SELECT COUNT(*) FROM bleats WHERE user_id = $1 AND deleted_at IS NULL) as bleat_count`,
      [user.id],
    );

    const stats = followStats.rows[0];
    const userProfile: UserProfile = {
      id: user.id,
      email: user.email,
      username: user.username,
      profile_bio: user.profile_bio,
      avatar_url: user.avatar_url,
      follower_count: parseInt(stats.follower_count, 10),
      following_count: parseInt(stats.following_count, 10),
      bleat_count: parseInt(stats.bleat_count, 10),
      created_at: user.created_at,
    };

    logger.info(`User logged in: ${user.email}`);

    return {
      user: userProfile,
      tokens,
    };
  }

  /**
   * Get user profile by ID
   */
  async getUserProfile(userId: string): Promise<UserProfile> {
    const result = await pool.query(
      `SELECT id, email, username, profile_bio, avatar_url, created_at
       FROM users
       WHERE id = $1 AND deleted_at IS NULL`,
      [userId],
    );

    if (result.rows.length === 0) {
      throw new Error('User not found');
    }

    const user = result.rows[0];

    // Fetch stats
    const stats = await pool.query(
      `SELECT 
        (SELECT COUNT(*) FROM relationships WHERE following_id = $1) as follower_count,
        (SELECT COUNT(*) FROM relationships WHERE follower_id = $1) as following_count,
        (SELECT COUNT(*) FROM bleats WHERE user_id = $1 AND deleted_at IS NULL) as bleat_count`,
      [userId],
    );

    const counts = stats.rows[0];

    return {
      ...user,
      follower_count: parseInt(counts.follower_count, 10),
      following_count: parseInt(counts.following_count, 10),
      bleat_count: parseInt(counts.bleat_count, 10),
    };
  }

  /**
   * Update user profile
   */
  async updateUserProfile(
    userId: string,
    data: Partial<User>,
  ): Promise<UserProfile> {
    const updates: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    if (data.username) {
      updates.push(`username = $${paramIndex++}`);
      values.push(data.username);
    }
    if (data.profile_bio !== undefined) {
      updates.push(`profile_bio = $${paramIndex++}`);
      values.push(data.profile_bio);
    }
    if (data.avatar_url) {
      updates.push(`avatar_url = $${paramIndex++}`);
      values.push(data.avatar_url);
    }

    if (updates.length === 0) {
      return this.getUserProfile(userId);
    }

    updates.push(`updated_at = NOW()`);
    values.push(userId);

    const query = `
      UPDATE users
      SET ${updates.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING id, email, username, profile_bio, avatar_url, created_at, updated_at
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      throw new Error('User not found');
    }

    logger.info(`User profile updated: ${userId}`);

    return this.getUserProfile(userId);
  }

  /**
   * Verify user from JWT token
   */
  async verifyUserFromToken(token: string): Promise<UserProfile> {
    const extractedToken = extractTokenFromHeader(token);
    if (!extractedToken) {
      throw new Error('Invalid token format');
    }

    const payload = verifyAccessToken(extractedToken);
    if (!payload) {
      throw new Error('Invalid or expired token');
    }

    return this.getUserProfile(payload.userId);
  }

  /**
   * Check if email exists
   */
  async emailExists(email: string): Promise<boolean> {
    const result = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );
    return result.rows.length > 0;
  }

  /**
   * Check if username exists
   */
  async usernameExists(username: string): Promise<boolean> {
    const result = await pool.query(
      'SELECT id FROM users WHERE username = $1',
      [username],
    );
    return result.rows.length > 0;
  }
}

export default new UserService();
