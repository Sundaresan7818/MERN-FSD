import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../model/userSchema.js';
import connectDB from '../config/db.js';

try {
  if (
    !process.env.ADMIN_NAME ||
    !process.env.ADMIN_EMAIL ||
    !process.env.ADMIN_PASSWORD ||
    !process.env.ADMIN_AGE
  ) {
    throw new Error(
      'Set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_AGE in .env first'
    );
  }

  await connectDB();

  // Check whether an ADMIN already exists
  const existingAdmin = await User.findOne({ role: 'ADMIN' });

  if (existingAdmin) {
    console.log('An ADMIN account already exists. No new admin was created.');
  } else {
    const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

    // Check whether the email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('An account with this email already exists. No admin was created.');
    } else {
      const password = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        12
      );

      const admin = await User.create({
        name: process.env.ADMIN_NAME,
        email,
        password,
        age: Number(process.env.ADMIN_AGE),
        role: 'ADMIN'
      });

      console.log(`Admin created: ${admin.email}`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}