import { jest } from '@jest/globals';
import LoginRequired from '../../src/middlewares/LoginRequired.js';
import jwt from 'jsonwebtoken';

const TOKEN_SECRET = 'token-secret';
beforeAll(() => {
  process.env.TOKEN_SECRET = TOKEN_SECRET;
});
const payload = { id: 1, email: 'teste@example.com' };

const createMocks = (headerValue) => {
  const req = { headers: headerValue };
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };
  const next = jest.fn();
  return { req, res, next };
};

describe('LoginRequired', () => {
  it('should return 401 when no authorization header', () => {
    const { req, res, next } = createMocks({});

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the authorization type is incorrect', () => {
    const { req, res, next } = createMocks({ authorization: 'Basic abc' });

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the token is missing', () => {
    const { req, res, next } = createMocks({ authorization: 'Bearer ' });

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the token is malformed', () => {
    const { req, res, next } = createMocks({ authorization: 'Bearer abc' });

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the token is signed with a different key', () => {
    const token = jwt.sign(payload, 'other-secret');
    const { req, res, next } = createMocks({
      authorization: `Bearer ${token}`,
    });

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the token is expired', () => {
    const token = jwt.sign(payload, TOKEN_SECRET, { expiresIn: '-10s' });
    const { req, res, next } = createMocks({
      authorization: `Bearer ${token}`,
    });

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should proceed when the token is valid', () => {
    const token = jwt.sign(payload, TOKEN_SECRET, { expiresIn: '1h' });
    const { req, res, next } = createMocks({
      authorization: `Bearer ${token}`,
    });

    LoginRequired(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(req.userId).toBe(1);
    expect(req.userEmail).toBe('teste@example.com');
    expect(res.status).not.toHaveBeenCalled();
  });
});
