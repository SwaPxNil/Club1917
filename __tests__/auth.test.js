const jwt = require('jsonwebtoken');
const {
  generateToken,
  verifyToken,
  hashPassword,
  comparePassword,
} = require('../utils/auth');

describe('auth utils', () => {
  test('generateToken creates a token that can be verified', () => {
    const payload = { userId: 'user-123', role: 'admin' };
    const secret = 'test-secret';

    const token = generateToken(payload, secret, '1h');
    const decoded = jwt.verify(token, secret);

    expect(decoded).toMatchObject(payload);
  });

  test('verifyToken returns null for invalid tokens', () => {
    expect(verifyToken('not-a-token', 'test-secret')).toBeNull();
  });

  test('hashPassword and comparePassword work together', async () => {
    const password = 'P@ssw0rd!';

    const hashedPassword = await hashPassword(password);

    await expect(comparePassword(password, hashedPassword)).resolves.toBe(true);
    await expect(comparePassword('wrong-password', hashedPassword)).resolves.toBe(false);
  });
});