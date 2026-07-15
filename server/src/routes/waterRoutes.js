const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addWater,
  getTodayWater,
  getWaterHistory,
  deleteWater,
} = require("../controllers/waterController");

router.post("/", protect, addWater);

router.get("/today", protect, getTodayWater);

router.get("/history", protect, getWaterHistory);

router.delete("/:id", protect, deleteWater);

module.exports = router;