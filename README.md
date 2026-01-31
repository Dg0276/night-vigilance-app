# Night Vigilance App

A complete security guard management system with role-based access control.

## 🛡️ Features

### Admin Features
- Dashboard with stats (users, guards, incidents, patrol logs)
- User management (activate/suspend users)
- View all incidents and patrol logs

### Guard Features
- Check-in/Check-out attendance
- Add patrol logs with location and remarks
- Report security incidents with severity levels

## 🚀 Tech Stack

### Backend
- Node.js + Express
- MySQL database
- JWT authentication
- bcrypt password hashing

### Frontend
- React 18 + Vite
- React Router v6
- Bootstrap 5
- Axios for API calls
- Custom CSS with gradients and animations

## 📁 Project Structure

```
night-vigilance-app/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── index.js
└── frontend/
    └── src/
        ├── api/
        ├── auth/
        ├── components/
        ├── pages/
        └── App.jsx
```

## 🔧 Setup

### Prerequisites
- Node.js 20+
- MySQL

### Backend Setup
```bash
cd backend
npm install
# Configure database in config/db.js
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Seed Database
```bash
cd backend
node seed.js
```

## 🔐 Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | admin123 |
| Guard | guard@test.com | guard123 |

## 🌐 URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5001

## 📜 License

MIT
