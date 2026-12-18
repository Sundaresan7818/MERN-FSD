import { registerUser, authenticateUser } from '../service/authServices.js';
import { publicUser } from '../service/userServices.js';
import { generateToken, cookieOptions } from '../utils/generateToken.js';

export async function register(req, res, next) {
  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password || age === undefined) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: ['Name, email, password and age are required']
      });
    }

    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!strongPassword.test(String(password))) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: ['Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character']
      });
    }

    const user = await registerUser({ name, email, password, age });

    return res.status(201).json({
      message: 'User registered successfully',
      user: publicUser(user)
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await authenticateUser(email, password);

    res.cookie('token', generateToken(user._id), cookieOptions());

    return res.status(200).json({
      message: 'Login successful',
      user: publicUser(user)
    });
  } catch (error) {
    next(error);
  }
}

export function logout(req, res) {
  return res.clearCookie('token', cookieOptions())
    .status(200)
    .json({ message: 'Logged out successfully' });
}

export function me(req, res) {
  return res.status(200).json({ user: publicUser(req.user) });
}