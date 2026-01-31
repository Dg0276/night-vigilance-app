const db = require("../config/db");
const bcrypt = require("bcrypt");
exports.createUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  db.query(
    `INSERT INTO users (name, email, password, role_id)
     VALUES (?, ?, ?, 2)`,
    [name, email, hashedPassword],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "User creation failed" });
      }
      res.json({ message: "Guard created successfully" });
    }
  );
};
exports.getAllUsers = (req, res) => {
  db.query(
    `SELECT users.id, users.name, users.email, roles.name AS role, users.is_active
     FROM users
     JOIN roles ON users.role_id = roles.id`,
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: "Failed to fetch users" });
      }
      res.json(results);
    }
  );
};
exports.toggleUserStatus = (req, res) => {
  const userId = req.params.id;
  const { is_active } = req.body;
  db.query(
    `UPDATE users SET is_active = ? WHERE id = ?`,
    [is_active, userId],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Status update failed" });
      }
      res.json({ message: "User status updated" });
    }
  );
};
// Get all incidents (Admin)
exports.getAllIncidents = (req, res) => {
  const query = `
    SELECT 
      incidents.id,
      users.name AS guard_name,
      incidents.description,
      incidents.severity,
      incidents.reported_at
    FROM incidents
    JOIN users ON incidents.user_id = users.id
    ORDER BY incidents.reported_at DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch incidents" });
    }
    res.json(results);
  });
};
// Get all patrol logs (Admin)
exports.getAllPatrolLogs = (req, res) => {
  const query = `
  SELECT 
    patrol_logs.id,
    users.name AS guard_name,
    patrol_logs.location,
    patrol_logs.remarks,
    patrol_logs.created_at
  FROM patrol_logs
  JOIN users ON patrol_logs.user_id = users.id
  ORDER BY patrol_logs.created_at DESC
`;


db.query(query, (err, results) => {
  if (err) {
    console.error("PATROL LOG ERROR:", err);
    return res.status(500).json({ message: "Failed to fetch patrol logs" });
  }
  res.json(results);
});
};
// Admin dashboard stats
exports.getDashboardStats = (req, res) => {
  const stats = {};

  const queries = {
    totalUsers: "SELECT COUNT(*) AS count FROM users",
    activeGuards: `
      SELECT COUNT(*) AS count 
      FROM users 
      JOIN roles ON users.role_id = roles.id
      WHERE roles.name = 'GUARD' AND users.is_active = TRUE
    `,
    totalIncidents: "SELECT COUNT(*) AS count FROM incidents",
    totalPatrolLogs: "SELECT COUNT(*) AS count FROM patrol_logs"
  };

  db.query(queries.totalUsers, (err, result) => {
    if (err) return res.status(500).json({ message: "Stats error" });
    stats.totalUsers = result[0].count;

    db.query(queries.activeGuards, (err, result) => {
      if (err) return res.status(500).json({ message: "Stats error" });
      stats.activeGuards = result[0].count;

      db.query(queries.totalIncidents, (err, result) => {
        if (err) return res.status(500).json({ message: "Stats error" });
        stats.totalIncidents = result[0].count;

        db.query(queries.totalPatrolLogs, (err, result) => {
          if (err) return res.status(500).json({ message: "Stats error" });
          stats.totalPatrolLogs = result[0].count;

          res.json(stats);
        });
      });
    });
  });
};
