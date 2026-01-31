import { useAuth } from '../../auth/AuthContext';
import { Link } from 'react-router-dom';

const GuardDashboard = () => {
    const { user } = useAuth();

    const actionCards = [
        {
            title: 'Attendance',
            description: 'Check in or check out for your shift',
            icon: '⏰',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            link: '/guard/attendance'
        },
        {
            title: 'Patrol Log',
            description: 'Record your patrol locations and remarks',
            icon: '📍',
            gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            link: '/guard/patrol'
        },
        {
            title: 'Report Incident',
            description: 'Report any security incidents',
            icon: '🚨',
            gradient: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
            link: '/guard/incident'
        }
    ];

    return (
        <div className="container py-4 fade-in">
            <div className="mb-5">
                <h2 className="mb-2" style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: '2rem'
                }}>
                    Welcome back, {user.name}! 👋
                </h2>
                <p className="text-muted mb-0">Guard Dashboard - Security Operations Center</p>
            </div>

            <div className="row g-4">
                {actionCards.map((card, index) => (
                    <div className="col-md-4" key={index}>
                        <Link to={card.link} className="text-decoration-none">
                            <div className="card border-0 shadow-sm h-100 hover-lift" style={{ overflow: 'hidden' }}>
                                <div
                                    className="card-body text-center text-white py-5"
                                    style={{ background: card.gradient }}
                                >
                                    <span style={{
                                        fontSize: '4rem',
                                        display: 'block',
                                        marginBottom: '1rem',
                                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                                    }}>
                                        {card.icon}
                                    </span>
                                    <h4 className="fw-bold mb-2">{card.title}</h4>
                                    <p className="mb-0 opacity-90" style={{ fontSize: '0.95rem' }}>
                                        {card.description}
                                    </p>
                                </div>
                                <div className="card-footer bg-white border-0 text-center py-3">
                                    <span style={{
                                        color: '#667eea',
                                        fontWeight: 600,
                                        fontSize: '0.9rem'
                                    }}>
                                        Go to {card.title} →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            <div className="card border-0 shadow-sm mt-5" style={{
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
                borderRadius: '20px'
            }}>
                <div className="card-body p-4">
                    <h5 className="mb-4" style={{
                        color: '#1a1a2e',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        📋 Quick Reminders
                    </h5>
                    <div className="row g-3">
                        {[
                            { num: 1, text: 'Always check in when starting your shift', color: '#667eea' },
                            { num: 2, text: 'Log patrol locations regularly during your shift', color: '#11998e' },
                            { num: 3, text: 'Report any incidents immediately with proper severity', color: '#eb3349' },
                            { num: 4, text: 'Check out when ending your shift', color: '#764ba2' }
                        ].map((item) => (
                            <div className="col-md-6" key={item.num}>
                                <div className="d-flex align-items-start gap-3 p-3 rounded-3" style={{
                                    background: 'rgba(255,255,255,0.7)'
                                }}>
                                    <span
                                        className="badge rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            background: item.color,
                                            fontSize: '0.9rem',
                                            fontWeight: 700
                                        }}
                                    >
                                        {item.num}
                                    </span>
                                    <span className="text-muted" style={{ fontSize: '0.95rem' }}>
                                        {item.text}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuardDashboard;
