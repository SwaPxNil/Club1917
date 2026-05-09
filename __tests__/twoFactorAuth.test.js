const speakeasy = require('speakeasy');
const {
  generateSecret,
  verifyToken,
} = require('../utils/twoFactorAuth');

describe('twoFactorAuth utils', () => {
  test('generateSecret returns a base32 secret string', () => {
    const secret = generateSecret();

    expect(typeof secret).toBe('string');
    expect(secret.length).toBeGreaterThan(0);
  });

  test('verifyToken accepts a valid current TOTP token', () => {
    const secret = speakeasy.generateSecret({ length: 20 }).base32;
    const token = speakeasy.totp({
      secret,
      encoding: 'base32',
    });

    expect(verifyToken(secret, token)).toBe(true);
    expect(verifyToken(secret, '000000')).toBe(false);
  });
});