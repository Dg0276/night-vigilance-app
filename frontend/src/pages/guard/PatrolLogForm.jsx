import { useState } from 'react';
import api from '../../api/axios';
import Alert from '../../components/Alert';

const PatrolLogForm = () => {
    const [formData, setFormData] = useState({ location: '', remarks: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.location.trim()) {
            newErrors.location = 'Location is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (!validate()) return;

        setLoading(true);

        try {
            const response = await api.post('/guard/patrol', formData);
            setMessage({ type: 'success', text: response.data.message });
            setFormData({ location: '', remarks: '' });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Failed to add patrol log'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    return (
        <div className="container py-4 fade-in">
            <div className="mb-4">
                <h2 className="mb-1" style={{
                    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    📍 Add Patrol Log
                </h2>
                <p className="text-muted mb-0">Record your patrol location and observations</p>
            </div>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4 p-md-5">
                            {message.text && (
                                <Alert
                                    type={message.type}
                                    message={message.text}
                                    onClose={() => setMessage({ type: '', text: '' })}
                                />
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="location" className="form-label fw-bold">
                                        📍 Location <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className={`form-control form-control-lg ${errors.location ? 'is-invalid' : ''}`}
                                        id="location"
                                        name="location"
                                        placeholder="e.g., Building A - Floor 2, Main Entrance"
                                        value={formData.location}
                                        onChange={handleChange}
                                        disabled={loading}
                                        style={{ fontSize: '1rem' }}
                                    />
                                    {errors.location && (
                                        <div className="invalid-feedback">{errors.location}</div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="remarks" className="form-label fw-bold">
                                        📝 Remarks <span className="text-muted fw-normal">(Optional)</span>
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="remarks"
                                        name="remarks"
                                        rows="5"
                                        placeholder="Any observations, notes, or unusual activities during patrol..."
                                        value={formData.remarks}
                                        onChange={handleChange}
                                        disabled={loading}
                                        style={{ fontSize: '1rem', resize: 'none' }}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success btn-lg px-5"
                                    disabled={loading}
                                    style={{ minWidth: '200px' }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" />
                                            Submitting...
                                        </>
                                    ) : (
                                        '✓ Submit Patrol Log'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 mt-4 mt-lg-0">
                    <div className="card border-0 shadow-sm" style={{
                        background: 'linear-gradient(135deg, rgba(17, 153, 142, 0.08) 0%, rgba(56, 239, 125, 0.08) 100%)'
                    }}>
                        <div className="card-body p-4">
                            <h6 className="mb-3" style={{ color: '#11998e', fontWeight: 700 }}>
                                📋 Guidelines
                            </h6>
                            <ul className="mb-0 text-muted" style={{ fontSize: '0.95rem' }}>
                                <li className="mb-3">
                                    <strong>Be specific</strong> about your location (building, floor, area)
                                </li>
                                <li className="mb-3">
                                    <strong>Note unusual activities</strong> like suspicious behavior or unlocked doors
                                </li>
                                <li className="mb-3">
                                    <strong>Include timestamps</strong> if reporting delayed observations
                                </li>
                                <li>
                                    <strong>Log regularly</strong> throughout your patrol shift
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm mt-3" style={{
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)'
                    }}>
                        <div className="card-body p-4">
                            <h6 className="mb-2" style={{ color: '#667eea', fontWeight: 700 }}>
                                💡 Pro Tip
                            </h6>
                            <p className="mb-0 text-muted small">
                                Detailed patrol logs help in incident investigation and improve overall security coverage.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatrolLogForm;
