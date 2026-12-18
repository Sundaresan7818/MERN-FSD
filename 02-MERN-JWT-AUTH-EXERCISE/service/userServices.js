import bcrypt from 'bcryptjs';
import User from '../model/userSchema.js';

export const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  age: user.age,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});

export async function listUsers() {
  return User.find().sort({ createdAt: -1 });
}

export async function findUser(id) {
  return User.findById(id);
}

export async function updateUser(targetId, actor, updates) {
  const allowed = {};

  for (const key of ['name', 'email', 'age']) {
    if (updates[key] !== undefined) {
      allowed[key] = updates[key];
    }
  }

  if (updates.password !== undefined) {
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!strongPassword.test(String(updates.password))) {
      const error = new Error('Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character');
      error.statusCode = 400;
      throw error;
    }

    allowed.password = await bcrypt.hash(updates.password, 12);
  }

  if (updates.role !== undefined) {
    if (actor.role !== 'ADMIN') {
      const error = new Error('Only ADMIN can change a role');
      error.statusCode = 403;
      throw error;
    }

    if (!['USER', 'ADMIN'].includes(updates.role)) {
      const error = new Error('Validation failed');
      error.statusCode = 400;
      throw error;
    }

    allowed.role = updates.role;
  }

  if (Object.keys(allowed).length === 0) {
    const error = new Error('No fields provided to update');
    error.statusCode = 400;
    throw error;
  }

  return User.findByIdAndUpdate(targetId, allowed, {
    new: true,
    runValidators: true
  });
}