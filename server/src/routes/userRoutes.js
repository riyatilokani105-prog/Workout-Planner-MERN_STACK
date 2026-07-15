const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getUserProfile,
  updateProfile,
  getBMI,
} = require("../controllers/userController");

router.get("/profile", protect, getUserProfile);

router.put("/profile", protect, updateProfile);

router.get("/bmi", protect, getBMI);

module.exports = router;