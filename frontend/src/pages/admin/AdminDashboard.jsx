import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Alert from '../../components/Alert';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/admin/dashboard-stats');
            setStats(response.data);
            setError('');
        } catch (err) {
            setError('Failed to load dashboard stats');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader message="Loading dashboard..." />;

    const statCards = [
        {
            title: 'Total Users',
            value: stats?.totalUsers || 0,
            icon: '👥',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            description: 'Registered users in the system',
            link: '/admin/users'
        },
        {
            title: 'Active Guards',
            value: stats?.activeGuards || 0,
            icon: '🛡️',
            gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            description: 'Currently active security guards',
            link: '/admin/users'
        },
        {
            title: 'Total Incidents',
            value: stats?.totalIncidents || 0,
            icon: '⚠️',
            gradient: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
            description: 'Reported security incidents',
            link: '/admin/incidents'
        },
        {
            title: 'Patrol Logs',
            value: stats?.totalPatrolLogs || 0,
            icon: '📋',
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            description: 'Completed patrol entries',
            link: '/admin/patrol-logs'
        }
    ];

    return (
        <div className="container py-4 fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1" style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        🏢 Admin Dashboard
                    </h2>
                    <p className="text-muted mb-0">Overview of security operations</p>
                </div>
                <button
                    className="btn btn-outline-primary"
                    onClick={fetchStats}
                    style={{ borderRadius: '12px' }}
                >
                    ↻ Refresh
                </button>
            </div>

            {error && <Alert type="error" message={error} />}

            <div className="row g-4">
                {statCards.map((stat, index) => (
                    <div className="col-md-6 col-lg-3" key={index}>
                        <Link to={stat.link} className="text-decoration-none">
                            <div className="card border-0 shadow-sm h-100 hover-lift" style={{ overflow: 'hidden' }}>
                                <div
                                    className="text-white p-4"
                                    style={{ background: stat.gradient }}
                                >
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span style={{
                                            fontSize: '2.5rem',
                                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                                        }}>
                                            {stat.icon}
                                        </span>
                                        <div className="text-end">
                                            <h2 className="mb-0 text-white" style={{
                                                fontSize: '2.5rem',
                                                fontWeight: 800,
                                                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }}>
                                                {stat.value}
                                            </h2>
                                            <span className="text-white-50 text-uppercase small fw-bold">
                                                {stat.title}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="card-body py-3">
                                    <p className="text-muted small mb-0">{stat.description}</p>
                                </div>
                                <div className="card-footer bg-transparent border-0 py-2">
                                    <small style={{ color: '#667eea', fontWeight: 600 }}>
                                        View details →
                                    </small>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            <div className="card border-0 shadow-sm mt-5" style={{ borderRadius: '20px' }}>
                <div className="card-header bg-transparent border-0 py-4 px-4">
                    <h5 className="mb-0" style={{ fontWeight: 700 }}>⚡ Quick Actions</h5>
                </div>
                <div className="card-body px-4 pb-4">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <Link to="/admin/users" className="btn btn-outline-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                                <span style={{ fontSize: '1.2rem' }}>👥</span> Manage Users
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/admin/incidents" className="btn btn-outline-danger w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                                <span style={{ fontSize: '1.2rem' }}>⚠️</span> View Incidents
                            </Link>
                        </div>
                        <div className="col-md-4">
                            <Link to="/admin/patrol-logs" className="btn btn-outline-info w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                                <span style={{ fontSize: '1.2rem' }}>📋</span> View Patrol Logs
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
