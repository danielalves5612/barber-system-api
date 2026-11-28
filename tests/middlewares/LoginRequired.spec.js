import { jest } from '@jest/globals';
import LoginRequired from '../../src/middlewares/LoginRequired.js';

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
});
