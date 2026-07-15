const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createWorkout,
  getWorkouts,
  getWorkout,
  getTodayWorkout,
  getWeeklyWorkout,
  updateWorkout,
  deleteWorkout,
  completeWorkout,
  searchWorkout,
} = require("../controllers/workoutController");

// Create Workout
router.post("/", protect, createWorkout);

// Search Workout (keep before /:id)
router.get("/search", protect, searchWorkout);

// Today's Workout
router.get("/today", protect, getTodayWorkout);

// Weekly Workout
router.get("/week", protect, getWeeklyWorkout);

// Get All Workouts
router.get("/", protect, getWorkouts);

// Get Single Workout
router.get("/:id", protect, getWorkout);

// Update Workout
router.put("/:id", protect, updateWorkout);

// Delete Workout
router.delete("/:id", protect, deleteWorkout);

// Mark Workout Complete
router.put("/:id/complete", protect, completeWorkout);

module.exports = router;