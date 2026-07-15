const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addFood,
  getTodayCalories,
  getHistory,
  deleteFood,
} = require("../controllers/calorieController");

router.post("/", protect, addFood);

router.get("/today", protect, getTodayCalories);

router.get("/history", protect, getHistory);

router.delete("/:id", protect, deleteFood);

module.exports = router;