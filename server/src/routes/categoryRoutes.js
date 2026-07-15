const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.get("/", getCategories);

router.get("/:id", getCategory);

router.post("/", protect, admin, createCategory);

router.put("/:id", protect, admin, updateCategory);

router.delete("/:id", protect, admin, deleteCategory);

module.exports = router;