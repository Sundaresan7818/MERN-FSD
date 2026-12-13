const express = require("express");

const router = express.Router();

const {
  addUser,
  getAllUsers,
  getAUser,
  updateUser,
  deleteUser
} = require("../controller/usercontroller");

// Create a new user
router.post("/", addUser);

// Get all users
router.get("/", getAllUsers);

// Get one user by ID
router.get("/:id", getAUser);

// Update user
router.patch("/:id", updateUser);

// Delete user
router.delete("/:id", deleteUser);

module.exports = router;