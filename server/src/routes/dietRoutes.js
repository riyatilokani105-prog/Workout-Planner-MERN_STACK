const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  createDiet,
  getAllDiets,
  getDietById,
  updateDiet,
  deleteDiet,
} = require("../controllers/dietController");

// Public/User
router.get("/", protect, getAllDiets);
router.get("/:id", protect, getDietById);

// Admin
router.post("/", protect, admin, createDiet);
router.put("/:id", protect, admin, updateDiet);
router.delete("/:id", protect, admin, deleteDiet);

module.exports = router;