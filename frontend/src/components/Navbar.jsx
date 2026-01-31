import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    if (!user.isAuthenticated) return null;

    const isAdmin = user.role === 'ADMIN';
    const isGuard = user.role === 'GUARD';

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark" style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
            <div className="container">
                <Link
                    className="navbar-brand d-flex align-items-center gap-2"
                    to={isAdmin ? '/admin/dashboard' : '/guard/dashboard'}
                >
                    <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                    <span style={{
                        fontWeight: 800,
                        fontSize: '1.3rem',
                        background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Night Vigilance
                    </span>
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    style={{ boxShadow: 'none' }}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        {isAdmin && (
                            <>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`}
                                        to="/admin/dashboard"
                                    >
                                        🏢 Dashboard
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/admin/users') ? 'active' : ''}`}
                                        to="/admin/users"
                                    >
                                        👥 Users
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/admin/incidents') ? 'active' : ''}`}
                                        to="/admin/incidents"
                                    >
                                        ⚠️ Incidents
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/admin/patrol-logs') ? 'active' : ''}`}
                                        to="/admin/patrol-logs"
                                    >
                                        📋 Patrol Logs
                                    </Link>
                                </li>
                            </>
                        )}

                        {isGuard && (
                            <>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/guard/dashboard') ? 'active' : ''}`}
                                        to="/guard/dashboard"
                                    >
                                        🏠 Dashboard
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/guard/attendance') ? 'active' : ''}`}
                                        to="/guard/attendance"
                                    >
                                        ⏰ Attendance
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/guard/patrol') ? 'active' : ''}`}
                                        to="/guard/patrol"
                                    >
                                        📍 Patrol Log
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive('/guard/incident') ? 'active' : ''}`}
                                        to="/guard/incident"
                                    >
                                        🚨 Report Incident
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>

                    <div className="d-flex align-items-center gap-3">
                        <div className="d-flex align-items-center gap-2">
                            <div style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '10px',
                                background: isAdmin
                                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                    : 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                            }}>
                                {user.name?.charAt(0).toUpperCase() || '?'}
                            </div>
                            <div className="text-white d-none d-md-block">
                                <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</div>
                                <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>
                                    {user.role === 'ADMIN' ? '👑 Admin' : '🛡️ Guard'}
                                </div>
                            </div>
                        </div>
                        <button
                            className="btn btn-sm"
                            onClick={logout}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '10px',
                                padding: '0.5rem 1rem',
                                fontWeight: 600,
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.background = 'rgba(235, 51, 73, 0.8)';
                                e.target.style.borderColor = 'transparent';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.background = 'rgba(255,255,255,0.1)';
                                e.target.style.borderColor = 'rgba(255,255,255,0.2)';
                            }}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
