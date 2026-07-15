const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  register,
  login,
  getProfile,
  updateProfile,
} = require("../controllers/authController");

// ================= AUTH =================

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// ================= PROFILE =================

// Get Logged-in User Profile
router.get("/profile", protect, getProfile);

// Update Logged-in User Profile
router.put("/profile", protect, updateProfile);

module.exports = router;