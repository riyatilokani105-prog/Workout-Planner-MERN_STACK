const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  dashboard,
  getUsers,
  getUser,
  updateRole,
  deleteUser,
} = require("../controllers/adminController");

router.get("/dashboard", protect, admin, dashboard);

router.get("/users", protect, admin, getUsers);

router.get("/users/:id", protect, admin, getUser);

router.put("/users/:id/role", protect, admin, updateRole);

router.delete("/users/:id", protect, admin, deleteUser);

module.exports = router;