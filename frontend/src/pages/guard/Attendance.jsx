import { useState } from 'react';
import api from '../../api/axios';
import Alert from '../../components/Alert';

const Attendance = () => {
    const [loading, setLoading] = useState({ checkin: false, checkout: false });
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleCheckIn = async () => {
        setLoading({ ...loading, checkin: true });
        setMessage({ type: '', text: '' });

        try {
            const response = await api.post('/guard/attendance/checkin');
            setMessage({ type: 'success', text: response.data.message });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Check-in failed'
            });
        } finally {
            setLoading({ ...loading, checkin: false });
        }
    };

    const handleCheckOut = async () => {
        setLoading({ ...loading, checkout: true });
        setMessage({ type: '', text: '' });

        try {
            const response = await api.post('/guard/attendance/checkout');
            setMessage({ type: 'success', text: response.data.message });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Check-out failed'
            });
        } finally {
            setLoading({ ...loading, checkout: false });
        }
    };

    return (
        <div className="container py-4 fade-in">
            <div className="mb-4">
                <h2 className="mb-1" style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    ⏰ Attendance
                </h2>
                <p className="text-muted mb-0">Mark your shift check-in and check-out</p>
            </div>

            {message.text && (
                <Alert
                    type={message.type}
                    message={message.text}
                    onClose={() => setMessage({ type: '', text: '' })}
                />
            )}

            <div className="row g-4">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100 hover-lift">
                        <div className="card-body text-center py-5" style={{
                            background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.05) 0%, rgba(56, 239, 125, 0.05) 100%)'
                        }}>
                            <div style={{
                                fontSize: '4rem',
                                marginBottom: '1rem',
                                filter: 'drop-shadow(0 4px 8px rgba(17, 153, 142, 0.3))'
                            }}>
                                🟢
                            </div>
                            <h4 style={{
                                background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontWeight: 700
                            }}>
                                Check In
                            </h4>
                            <p className="text-muted mb-4">
                                Start your shift by checking in.<br />This will record your start time.
                            </p>
                            <button
                                className="btn btn-success btn-lg px-5"
                                onClick={handleCheckIn}
                                disabled={loading.checkin}
                                style={{ minWidth: '180px' }}
                            >
                                {loading.checkin ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Checking In...
                                    </>
                                ) : (
                                    '✓ Check In'
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100 hover-lift">
                        <div className="card-body text-center py-5" style={{
                            background: 'linear-gradient(135deg, rgba(235, 51, 73, 0.05) 0%, rgba(244, 92, 67, 0.05) 100%)'
                        }}>
                            <div style={{
                                fontSize: '4rem',
                                marginBottom: '1rem',
                                filter: 'drop-shadow(0 4px 8px rgba(235, 51, 73, 0.3))'
                            }}>
                                🔴
                            </div>
                            <h4 style={{
                                background: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontWeight: 700
                            }}>
                                Check Out
                            </h4>
                            <p className="text-muted mb-4">
                                End your shift by checking out.<br />This will record your end time.
                            </p>
                            <button
                                className="btn btn-danger btn-lg px-5"
                                onClick={handleCheckOut}
                                disabled={loading.checkout}
                                style={{ minWidth: '180px' }}
                            >
                                {loading.checkout ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" />
                                        Checking Out...
                                    </>
                                ) : (
                                    '✕ Check Out'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm mt-4" style={{
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}>
                <div className="card-body">
                    <h6 className="mb-3" style={{ color: '#667eea', fontWeight: 700 }}>💡 Tips</h6>
                    <ul className="mb-0 text-muted">
                        <li className="mb-2">Check in at the start of your shift</li>
                        <li className="mb-2">Check out only when your shift is complete</li>
                        <li>You cannot check out without checking in first</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
