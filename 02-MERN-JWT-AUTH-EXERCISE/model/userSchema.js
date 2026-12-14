import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 60 },
  email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true, match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email'] },
  password: { type: String, required: [true, 'Password is required'], select: false, minlength: 8 },
  age: { type: Number, required: [true, 'Age is required'], min: [18, 'Age must be at least 18'] },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' }
}, { timestamps: true, versionKey: false });

const User = mongoose.model('User', userSchema);
export default User;
