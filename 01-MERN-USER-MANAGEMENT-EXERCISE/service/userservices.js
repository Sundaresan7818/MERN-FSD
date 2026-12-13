const User = require("../model/userschema");
const mongoose = require("mongoose");

// Validate user ID
const validateUserId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    throw error;
  }
};

// Add user
const addUser = async (userData) => {
  const user = await User.create(userData);
  return await User.findById(user._id);
};

// Get all users
const getAllUsers = async () => {
  return await User.find().select("-password");
};

// Get one user by ID
const getAUser = async (id) => {
  validateUserId(id);

  const user = await User.findById(id).select("-password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

// Update user
const updateUser = async (id, userData) => {
  validateUserId(id);

  if (!userData || Object.keys(userData).length === 0) {
    const error = new Error("Request body cannot be empty");
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["name", "email", "password", "age", "role"];

  allowedFields.forEach((field) => {
    if (userData[field] !== undefined) {
      user[field] = userData[field];
    }
  });

  await user.save();

  return await User.findById(id).select("-password");
};

// Delete user
const deleteUser = async (id) => {
  validateUserId(id);

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

module.exports = {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser
};