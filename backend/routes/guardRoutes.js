const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const {
  checkIn,
  checkOut,
  addPatrolLog,
  reportIncident
} = require("../controllers/guardController");

// Guard attendance
router.post("/attendance/checkin", verifyToken, checkIn);
router.post("/attendance/checkout", verifyToken, checkOut);

// Guard patrol logs
router.post("/patrol", verifyToken, addPatrolLog);

// Incident reporting
router.post("/incident", verifyToken, reportIncident);

module.exports = router;
