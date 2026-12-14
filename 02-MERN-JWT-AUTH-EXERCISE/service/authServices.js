import bcrypt from 'bcryptjs';
import User from '../model/userSchema.js';

export async function registerUser({ name, email, password, age }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    const error = new Error('Email already exists'); error.statusCode = 409; throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  return User.create({ name, email: normalizedEmail, password: hashedPassword, age, role: 'USER' });
}

export async function authenticateUser(email, password) {
  const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select('+password');
  if (!user) { const error = new Error('User not found with this email'); error.statusCode = 404; throw error; }
  if (!(await bcrypt.compare(password, user.password))) { const error = new Error('Incorrect password'); error.statusCode = 401; throw error; }
  return user;
}
