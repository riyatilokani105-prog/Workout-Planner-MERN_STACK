const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addSleep,
  getSleep,
  weekSummary,
  deleteSleep,
} = require("../controllers/sleepController");

router.post("/", protect, addSleep);

router.get("/", protect, getSleep);

router.get("/summary", protect, weekSummary);

router.delete("/:id", protect, deleteSleep);

module.exports = router;