const db = require("../config/db");

// Guard Check-In
exports.checkIn = (req, res) => {
  const userId = req.user.id;

  db.query(
    `INSERT INTO attendance (user_id, check_in)
     VALUES (?, NOW())`,
    [userId],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Check-in failed" });
      }
      res.json({ message: "Check-in successful" });
    }
  );
};

// Guard Check-Out
exports.checkOut = (req, res) => {
  const userId = req.user.id;

  db.query(
    `UPDATE attendance
     SET check_out = NOW()
     WHERE user_id = ? AND check_out IS NULL`,
    [userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Check-out failed" });
      }
      if (result.affectedRows === 0) {
        return res.status(400).json({ message: "No active check-in found" });
      }
      res.json({ message: "Check-out successful" });
    }
  );
};

// Add Patrol Log
exports.addPatrolLog = (req, res) => {
  const userId = req.user.id;
  const { location, remarks } = req.body;

  if (!location) {
    return res.status(400).json({ message: "Location is required" });
  }

  db.query(
    `INSERT INTO patrol_logs (user_id, location, remarks)
     VALUES (?, ?, ?)`,
    [userId, location, remarks || null],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to add patrol log" });
      }
      res.json({ message: "Patrol log added successfully" });
    }
  );
};

// Report Incident
exports.reportIncident = (req, res) => {
  const userId = req.user.id;
  const { description, severity } = req.body;

  if (!description || !severity) {
    return res
      .status(400)
      .json({ message: "Description and severity required" });
  }

  db.query(
    `INSERT INTO incidents (user_id, description, severity)
     VALUES (?, ?, ?)`,
    [userId, description, severity],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to report incident" });
      }
      res.json({ message: "Incident reported successfully" });
    }
  );
};
