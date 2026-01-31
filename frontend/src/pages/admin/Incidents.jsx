import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Alert from '../../components/Alert';

const Incidents = () => {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchIncidents();
    }, []);

    const fetchIncidents = async () => {
        try {
            const response = await api.get('/admin/incidents');
            setIncidents(response.data);
            setError('');
        } catch (err) {
            setError('Failed to load incidents');
        } finally {
            setLoading(false);
        }
    };

    const getSeverityStyle = (severity) => {
        const styles = {
            LOW: {
                gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                icon: '🟢'
            },
            MEDIUM: {
                gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
                icon: '🟡'
            },
            CRITICAL: {
                gradient: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
                icon: '🔴'
            }
        };
        return styles[severity] || { gradient: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', icon: '⚪' };
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    if (loading) return <Loader message="Loading incidents..." />;

    return (
        <div className="container py-4 fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1" style={{
                        background: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        ⚠️ Incident Reports
                    </h2>
                    <p className="text-muted mb-0">All reported security incidents</p>
                </div>
                <button
                    className="btn btn-outline-primary"
                    onClick={fetchIncidents}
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
                                <th className="py-3" style={{ minWidth: '300px' }}>Description</th>
                                <th className="py-3">Severity</th>
                                <th className="py-3 px-4">Reported At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {incidents.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-5">
                                        <div className="text-muted">
                                            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>✅</span>
                                            No incidents reported
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                incidents.map((incident) => (
                                    <tr key={incident.id}>
                                        <td className="px-4">
                                            <span className="badge" style={{
                                                background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
                                            }}>
                                                #{incident.id}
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
                                                    {incident.guard_name?.charAt(0).toUpperCase() || '?'}
                                                </div>
                                                <span className="fw-medium">{incident.guard_name}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <p className="mb-0 text-wrap" style={{ maxWidth: '400px', lineHeight: '1.5' }}>
                                                {incident.description}
                                            </p>
                                        </td>
                                        <td>
                                            <span
                                                className="badge d-inline-flex align-items-center gap-1"
                                                style={{
                                                    background: getSeverityStyle(incident.severity).gradient,
                                                    padding: '0.5em 1em'
                                                }}
                                            >
                                                {getSeverityStyle(incident.severity).icon} {incident.severity}
                                            </span>
                                        </td>
                                        <td className="text-muted px-4">
                                            <small>{formatDate(incident.reported_at)}</small>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="card-footer border-0 py-3 px-4" style={{
                    background: 'linear-gradient(135deg, rgba(235, 51, 73, 0.05) 0%, rgba(244, 92, 67, 0.05) 100%)'
                }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">Total: <strong>{incidents.length}</strong> incidents</small>
                        <div className="d-flex gap-3">
                            <small className="text-muted">
                                🔴 Critical: <strong>{incidents.filter(i => i.severity === 'CRITICAL').length}</strong>
                            </small>
                            <small className="text-muted">
                                🟡 Medium: <strong>{incidents.filter(i => i.severity === 'MEDIUM').length}</strong>
                            </small>
                            <small className="text-muted">
                                🟢 Low: <strong>{incidents.filter(i => i.severity === 'LOW').length}</strong>
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Incidents;
