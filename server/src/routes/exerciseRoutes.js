const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  createExercise,
  getExercises,
  getExercise,
  updateExercise,
  deleteExercise,
} = require("../controllers/exerciseController");

router.get("/", getExercises);

router.get("/:id", getExercise);

router.post("/", protect, admin, createExercise);

router.put("/:id", protect, admin, updateExercise);

router.delete("/:id", protect, admin, deleteExercise);

module.exports = router;