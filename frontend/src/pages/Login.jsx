import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import Alert from '../components/Alert';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        const result = await login(email, password);
        setLoading(false);

        if (!result.success) {
            setError(result.message);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center"
            style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}>

            {/* Background decorative elements */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-20%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-30%',
                right: '-10%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(118, 75, 162, 0.3) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)'
            }} />

            <div className="login-container fade-in" style={{ position: 'relative', zIndex: 1 }}>
                <div className="card shadow-lg border-0">
                    <div className="card-header text-white text-center py-5"
                        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🛡️</div>
                        <h3 className="mb-2 fw-bold">Night Vigilance</h3>
                        <p className="mb-0 opacity-75" style={{ fontSize: '0.95rem' }}>
                            Security Management System
                        </p>
                    </div>

                    <div className="card-body p-4 p-md-5">
                        {error && <Alert type="error" message={error} onClose={() => setError('')} />}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label htmlFor="email" className="form-label">
                                    📧 Email Address
                                </label>
                                <input
                                    type="email"
                                    className="form-control form-control-lg"
                                    id="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                    autoComplete="email"
                                    style={{ fontSize: '1rem' }}
                                />
                            </div>

                            <div className="mb-4">
                                <label htmlFor="password" className="form-label">
                                    🔒 Password
                                </label>
                                <input
                                    type="password"
                                    className="form-control form-control-lg"
                                    id="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                    autoComplete="current-password"
                                    style={{ fontSize: '1rem' }}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100 mt-2"
                                disabled={loading}
                                style={{
                                    padding: '1rem',
                                    fontSize: '1.1rem',
                                    fontWeight: '700',
                                    letterSpacing: '0.02em'
                                }}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status" />
                                        Signing in...
                                    </>
                                ) : (
                                    '🚀 Sign In'
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="card-footer text-center py-3"
                        style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
                        <small className="text-muted">
                            🔐 Secure access for authorized personnel only
                        </small>
                    </div>
                </div>

                <p className="text-center text-white-50 mt-4 small">
                    © 2026 Night Vigilance Security Systems
                </p>
            </div>
        </div>
    );
};

export default Login;
