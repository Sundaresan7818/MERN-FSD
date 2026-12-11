
const User = require("../model/userschema");

// Add user
const addUser = async (userData) => {
  const user = await User.create(userData);
  return await User.findById(user._id);
};

// Get all users
const getAllUsers = async () => {
  return await User.find().select("-password");
};

// Update user
const updateUser = async (id, userData) => {
  const user = await User.findById(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["name", "email", "password", "age"];

  allowedFields.forEach((field) => {
    if (userData[field] !== undefined) {
      user[field] = userData[field];
    }
  });

  await user.save();

  return await User.findById(id);
};

// Delete user
const deleteUser = async (id) => {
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
  updateUser,
  deleteUser
};
