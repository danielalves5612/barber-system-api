import { jest } from '@jest/globals';
import LoginRequired from '../../src/middlewares/LoginRequired.js';
import jwt from 'jsonwebtoken';

describe('LoginRequired', () => {
  it('should return 401 when no authorization header', () => {
    const req = { headers: {} };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when the authorization type is incorrect', () => {
    const req = { headers: { authorization: 'Basic abc' } };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    LoginRequired(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenLastCalledWith({ error: 'Login Required' });
    expect(next).not.toHaveBeenCalled();
  });
});
