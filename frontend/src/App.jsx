import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import Incidents from './pages/admin/Incidents';
import PatrolLogs from './pages/admin/PatrolLogs';
import GuardDashboard from './pages/guard/GuardDashboard';
import Attendance from './pages/guard/Attendance';
import PatrolLogForm from './pages/guard/PatrolLogForm';
import IncidentForm from './pages/guard/IncidentForm';

// Layout wrapper for authenticated pages
const AuthenticatedLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
  </>
);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />

          {/* Admin routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AuthenticatedLayout>
                  <AdminDashboard />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AuthenticatedLayout>
                  <Users />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/incidents"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AuthenticatedLayout>
                  <Incidents />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/patrol-logs"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AuthenticatedLayout>
                  <PatrolLogs />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />

          {/* Guard routes */}
          <Route
            path="/guard/dashboard"
            element={
              <ProtectedRoute allowedRoles={['GUARD']}>
                <AuthenticatedLayout>
                  <GuardDashboard />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/guard/attendance"
            element={
              <ProtectedRoute allowedRoles={['GUARD']}>
                <AuthenticatedLayout>
                  <Attendance />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/guard/patrol"
            element={
              <ProtectedRoute allowedRoles={['GUARD']}>
                <AuthenticatedLayout>
                  <PatrolLogForm />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/guard/incident"
            element={
              <ProtectedRoute allowedRoles={['GUARD']}>
                <AuthenticatedLayout>
                  <IncidentForm />
                </AuthenticatedLayout>
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
