
const express = require("express");

const router = express.Router();

const {
  addUser,
  getAllUsers,
  updateUser,
  deleteUser
} = require("../controller/usercontroller");

// Add user
router.post("/add-user", addUser);

// Get all users
router.get("/get-all-users", getAllUsers);

// Update user
router.put("/update-user/:id", updateUser);

// Delete user
router.delete("/delete-user/:id", deleteUser);

module.exports = router;
