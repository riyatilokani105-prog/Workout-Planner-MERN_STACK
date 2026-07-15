const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  dailyReport,
  weeklyReport,
  monthlyReport,
} = require("../controllers/reportController");

router.get("/daily", protect, dailyReport);

router.get("/weekly", protect, weeklyReport);

router.get("/monthly", protect, monthlyReport);

module.exports = router;