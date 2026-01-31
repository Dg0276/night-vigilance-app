import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Alert from '../../components/Alert';

const PatrolLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const response = await api.get('/admin/patrol-logs');
            setLogs(response.data);
            setError('');
        } catch (err) {
            setError('Failed to load patrol logs');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    if (loading) return <Loader message="Loading patrol logs..." />;

    return (
        <div className="container py-4 fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1" style={{
                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        📋 Patrol Logs
                    </h2>
                    <p className="text-muted mb-0">All patrol entries from guards</p>
                </div>
                <button
                    className="btn btn-outline-primary"
                    onClick={fetchLogs}
                    style={{ borderRadius: '12px' }}
                >
                    ↻ Refresh
                </button>
            </div>

            {error && <Alert type="error" message={error} />}

            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead>
                            <tr style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
                                <th className="py-3 px-4">ID</th>
                                <th className="py-3">Guard</th>
                                <th className="py-3">Location</th>
                                <th className="py-3" style={{ minWidth: '250px' }}>Remarks</th>
                                <th className="py-3 px-4">Logged At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5">
                                        <div className="text-muted">
                                            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>📭</span>
                                            No patrol logs found
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                logs.map((log) => (
                                    <tr key={log.id}>
                                        <td className="px-4">
                                            <span className="badge" style={{
                                                background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
                                            }}>
                                                #{log.id}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <div style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '8px',
                                                    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    fontWeight: 700,
                                                    fontSize: '0.8rem'
                                                }}>
                                                    {log.guard_name?.charAt(0).toUpperCase() || '?'}
                                                </div>
                                                <span className="fw-medium">{log.guard_name}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span
                                                className="badge d-inline-flex align-items-center gap-1"
                                                style={{
                                                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                                    padding: '0.5em 1em',
                                                    fontWeight: 500
                                                }}
                                            >
                                                📍 {log.location}
                                            </span>
                                        </td>
                                        <td>
                                            <p className="mb-0 text-muted" style={{ maxWidth: '300px', lineHeight: '1.5' }}>
                                                {log.remarks || <em className="text-secondary opacity-50">No remarks</em>}
                                            </p>
                                        </td>
                                        <td className="text-muted px-4">
                                            <small>{formatDate(log.created_at)}</small>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="card-footer border-0 py-3 px-4" style={{
                    background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%)'
                }}>
                    <small className="text-muted">Total: <strong>{logs.length}</strong> patrol logs</small>
                </div>
            </div>
        </div>
    );
};

export default PatrolLogs;
