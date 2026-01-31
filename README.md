# 🛡️ Night Vigilance App

A complete **Security Guard Management System** with role-based access control, built with React and Node.js.

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

---

## ✨ Features

### 👑 Admin Features
- **Dashboard** - Real-time stats (users, guards, incidents, patrol logs)
- **User Management** - View, activate, and suspend guards
- **Incident Reports** - View all reported incidents with severity levels
- **Patrol Logs** - Monitor guard patrol activities

### 🛡️ Guard Features
- **Attendance** - Check-in and check-out for shifts
- **Patrol Logs** - Record patrol locations with remarks
- **Incident Reporting** - Report security incidents with severity (Low/Medium/Critical)

### 🔐 Security
- JWT-based authentication
- Role-based access control (ADMIN / GUARD)
- Password hashing with bcrypt
- Protected routes

---

## 🖼️ Screenshots

### Login Page
Premium dark-themed login with gradient background and floating decorative elements.

### Admin Dashboard
Stats cards with gradient styling, quick actions, and responsive design.

### Guard Dashboard
Action cards for attendance, patrol logs, and incident reporting.

---

## 🚀 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MySQL | Database |
| JWT | Authentication |
| bcrypt | Password hashing |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite | Build tool |
| React Router v6 | Routing |
| Bootstrap 5 | Styling |
| Axios | HTTP client |

---

## 📁 Project Structure

```
night-vigilance-app/
├── backend/
│   ├── config/
│   │   └── db.js              # MySQL connection
│   ├── controllers/
│   │   ├── adminController.js # Admin logic
│   │   ├── authController.js  # Login logic
│   │   └── guardController.js # Guard logic
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT verification
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   └── guardRoutes.js
│   ├── seed.js                # Database seeder
│   └── index.js               # Entry point
│
└── frontend/
    └── src/
        ├── api/
        │   └── axios.jsx      # API configuration
        ├── auth/
        │   └── AuthContext.jsx # Auth state management
        ├── components/
        │   ├── Alert.jsx
        │   ├── Loader.jsx
        │   ├── Navbar.jsx
        │   └── ProtectedRoute.jsx
        ├── pages/
        │   ├── Login.jsx
        │   ├── admin/
        │   │   ├── AdminDashboard.jsx
        │   │   ├── Users.jsx
        │   │   ├── Incidents.jsx
        │   │   └── PatrolLogs.jsx
        │   └── guard/
        │       ├── GuardDashboard.jsx
        │       ├── Attendance.jsx
        │       ├── PatrolLogForm.jsx
        │       └── IncidentForm.jsx
        ├── App.jsx
        ├── main.jsx
        └── index.css          # Custom styles
```

---

## 🔧 Installation

### Prerequisites
- Node.js 20+
- MySQL 8.0+
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/Dg0276/night-vigilance-app.git
cd night-vigilance-app
```

### 2. Setup MySQL Database
```sql
CREATE DATABASE night_vigilance;

USE night_vigilance;

CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role_id INT,
  is_active BOOLEAN DEFAULT true,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE attendance (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  check_in DATETIME,
  check_out DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE patrol_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  location VARCHAR(255),
  remarks TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE incidents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  description TEXT,
  severity ENUM('LOW', 'MEDIUM', 'CRITICAL'),
  reported_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### 3. Setup Backend
```bash
cd backend
npm install

# Update config/db.js with your MySQL credentials

npm run dev
```

### 4. Seed Database (Create test users)
```bash
cd backend
node seed.js
```

### 5. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| 👑 Admin | admin@test.com | admin123 |
| 🛡️ Guard | guard@test.com | guard123 |

---

## 🌐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |

### Admin Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard-stats` | Get dashboard statistics |
| GET | `/api/admin/users` | Get all users |
| PUT | `/api/admin/users/:id/status` | Toggle user status |
| GET | `/api/admin/incidents` | Get all incidents |
| GET | `/api/admin/patrol-logs` | Get all patrol logs |

### Guard Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/guard/attendance/checkin` | Check in |
| POST | `/api/guard/attendance/checkout` | Check out |
| POST | `/api/guard/patrol` | Add patrol log |
| POST | `/api/guard/incident` | Report incident |

---

## 🎨 UI Features

- **Premium Design** - Gradient color scheme with glassmorphism effects
- **Smooth Animations** - Fade-in, hover lifts, and transitions
- **Responsive** - Mobile-friendly layout
- **Dark Navbar** - Professional security theme
- **Interactive Elements** - Hover effects, loading states, feedback alerts

---

## 📝 Environment Variables

### Backend (.env)
```
JWT_SECRET=your_secret_key_here
```

---

## 🚀 Deployment

### Backend
Deploy to any Node.js hosting (Heroku, Railway, Render, etc.)

### Frontend
```bash
cd frontend
npm run build
```
Deploy the `dist` folder to any static hosting (Vercel, Netlify, etc.)

---

## 📜 License

MIT License - feel free to use this project for learning or commercial purposes.

---

## 👨‍💻 Author

**Dg0276**

---

⭐ Star this repo if you find it helpful!
