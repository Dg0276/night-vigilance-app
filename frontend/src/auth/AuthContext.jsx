import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState({
        token: localStorage.getItem('token'),
        role: localStorage.getItem('role'),
        name: localStorage.getItem('name'),
        isAuthenticated: !!localStorage.getItem('token'),
    });

    const navigate = useNavigate();

    // Auto-logout if token is missing
    useEffect(() => {
        if (!user.token && window.location.pathname !== '/login') {
            navigate('/login');
        }
    }, [user.token, navigate]);

    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, role, name } = response.data;

            // Store in localStorage
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('name', name);

            // Update state
            setUser({
                token,
                role,
                name,
                isAuthenticated: true,
            });

            // Redirect based on role
            if (role === 'ADMIN') {
                navigate('/admin/dashboard');
            } else {
                navigate('/guard/dashboard');
            }

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    };

    const logout = () => {
        // Clear localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('name');

        // Update state
        setUser({
            token: null,
            role: null,
            name: null,
            isAuthenticated: false,
        });

        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
