import jwt from 'jsonwebtoken';

export function generateToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing from .env');
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
}

export function cookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 24 * 60 * 60 * 1000, path: '/' };
}
