const express = require("express");
const router = express.Router();

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const {
  createUser,
  getAllUsers,
  toggleUserStatus,
  getAllIncidents,
  getAllPatrolLogs,
  getDashboardStats
} = require("../controllers/adminController");




router.post("/users", verifyToken, isAdmin, createUser);
router.get("/users", verifyToken, isAdmin, getAllUsers);
router.put("/users/:id/status", verifyToken, isAdmin, toggleUserStatus);
// Get all incidents
router.get("/incidents", verifyToken, isAdmin, getAllIncidents);
// Get all patrol logs
router.get("/patrol-logs", verifyToken, isAdmin, getAllPatrolLogs);
// Dashboard stats
router.get("/dashboard-stats", verifyToken, isAdmin, getDashboardStats);

module.exports = router;
