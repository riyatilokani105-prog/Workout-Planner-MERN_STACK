const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createGoal,
  getGoals,
  updateProgress,
  deleteGoal,
} = require("../controllers/goalController");

router.post("/", protect, createGoal);

router.get("/", protect, getGoals);

router.put("/:id", protect, updateProgress);

router.delete("/:id", protect, deleteGoal);

module.exports = router;