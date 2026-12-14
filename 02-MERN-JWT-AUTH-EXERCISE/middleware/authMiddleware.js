import jwt from 'jsonwebtoken';
import User from '../model/userSchema.js';

export async function protect(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ message: 'Not authorized, please login' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: 'User no longer exists' });
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') return res.status(401).json({ message: 'Token expired, please login again' });
    if (error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') return res.status(401).json({ message: 'Invalid token' });
    next(error);
  }
}

export function authorizeRoles(...roles) {
  return (req, res, next) => req.user && roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ message: 'Access denied: ADMIN role required' });
}

export function ownProfileOrAdmin(req, res, next) {
  if (req.user.role === 'ADMIN' || req.user._id.toString() === req.params.id) return next();
  return res.status(403).json({ message: 'Access denied: you can only access your own profile' });
}
