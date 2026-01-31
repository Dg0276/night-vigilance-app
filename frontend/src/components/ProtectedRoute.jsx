import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useAuth();

    // Not authenticated - redirect to login
    if (!user.isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check role access
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard based on role
        if (user.role === 'ADMIN') {
            return <Navigate to="/admin/dashboard" replace />;
        } else if (user.role === 'GUARD') {
            return <Navigate to="/guard/dashboard" replace />;
        }
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
