import request from 'supertest';
import app from '../../src/index';
import UserService from '../../src/services/UserService';
import { hashPassword, generateTokens } from '../../src/utils/auth';

jest.mock('../../src/utils/database');

describe('Auth Controller - Registration', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should register a new user successfully', async () => {
    const newUser = {
      email: 'testuser@uri.edu',
      password: 'TestPassword123!',
      username: 'testuser',
      uri_netid: 'testnetiid',
    };

    const response = await request(app)
      .post('/api/v1/auth/register')
      .send(newUser);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('user');
    expect(response.body.data).toHaveProperty('tokens');
    expect(response.body.data.user.email).toBe(newUser.email);
  });

  it('should reject invalid email', async () => {
    const invalidUser = {
      email: 'invalidemail',
      password: 'TestPassword123!',
      username: 'testuser',
    };

    const response = await request(app)
      .post('/api/v1/auth/register')
      .send(invalidUser);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('should reject weak password', async () => {
    const weakPasswordUser = {
      email: 'test@uri.edu',
      password: 'weak',
      username: 'testuser',
    };

    const response = await request(app)
      .post('/api/v1/auth/register')
      .send(weakPasswordUser);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('should reject duplicate email', async () => {
    const user = {
      email: 'existing@uri.edu',
      password: 'TestPassword123!',
      username: 'testuser1',
    };

    // Mock UserService to return email exists
    jest.spyOn(UserService, 'emailExists').mockResolvedValueOnce(true);

    const response = await request(app)
      .post('/api/v1/auth/register')
      .send(user);

    expect(response.status).toBe(409);
    expect(response.body.success).toBe(false);
  });
});

describe('Auth Controller - Login', () => {
  it('should login user successfully', async () => {
    const credentials = {
      email: 'test@uri.edu',
      password: 'TestPassword123!',
    };

    const response = await request(app)
      .post('/api/v1/auth/login')
      .send(credentials);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty('user');
    expect(response.body.data).toHaveProperty('tokens');
  });

  it('should reject invalid credentials', async () => {
    const credentials = {
      email: 'nonexistent@uri.edu',
      password: 'WrongPassword123!',
    };

    const response = await request(app)
      .post('/api/v1/auth/login')
      .send(credentials);

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });
});
