import { useState } from 'react';
import api from '../../api/axios';
import Alert from '../../components/Alert';

const IncidentForm = () => {
    const [formData, setFormData] = useState({ description: '', severity: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [errors, setErrors] = useState({});

    const severityOptions = [
        { value: 'LOW', label: 'Low', color: '#11998e', gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', icon: '🟢', description: 'Minor issue, routine follow-up' },
        { value: 'MEDIUM', label: 'Medium', color: '#f7971e', gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)', icon: '🟡', description: 'Moderate issue, needs attention' },
        { value: 'CRITICAL', label: 'Critical', color: '#eb3349', gradient: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)', icon: '🔴', description: 'Serious issue, immediate action' }
    ];

    const validate = () => {
        const newErrors = {};
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }
        if (!formData.severity) {
            newErrors.severity = 'Please select a severity level';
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
            const response = await api.post('/guard/incident', formData);
            setMessage({ type: 'success', text: response.data.message });
            setFormData({ description: '', severity: '' });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Failed to report incident'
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
                    background: 'linear-gradient(135deg, #eb3349 0%, #f45c43 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    🚨 Report Incident
                </h2>
                <p className="text-muted mb-0">Report any security incidents or concerns immediately</p>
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
                                    <label className="form-label fw-bold">
                                        ⚠️ Severity Level <span className="text-danger">*</span>
                                    </label>
                                    <div className="row g-3">
                                        {severityOptions.map((option) => (
                                            <div className="col-md-4" key={option.value}>
                                                <div
                                                    className={`card border-2 h-100 ${formData.severity === option.value ? 'border-0' : 'border-light'}`}
                                                    style={{
                                                        cursor: 'pointer',
                                                        transition: 'all 0.3s ease',
                                                        background: formData.severity === option.value
                                                            ? option.gradient
                                                            : 'white',
                                                        transform: formData.severity === option.value ? 'scale(1.02)' : 'scale(1)',
                                                        boxShadow: formData.severity === option.value
                                                            ? `0 8px 25px ${option.color}40`
                                                            : 'none'
                                                    }}
                                                    onClick={() => {
                                                        setFormData({ ...formData, severity: option.value });
                                                        if (errors.severity) setErrors({ ...errors, severity: '' });
                                                    }}
                                                >
                                                    <div className="card-body text-center py-3">
                                                        <span style={{ fontSize: '1.5rem' }}>{option.icon}</span>
                                                        <h6 className={`mb-1 mt-2 ${formData.severity === option.value ? 'text-white' : ''}`}
                                                            style={{ fontWeight: 700 }}>
                                                            {option.label}
                                                        </h6>
                                                        <small className={formData.severity === option.value ? 'text-white-50' : 'text-muted'}>
                                                            {option.description}
                                                        </small>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    {errors.severity && (
                                        <div className="text-danger small mt-2">{errors.severity}</div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="description" className="form-label fw-bold">
                                        📝 Description <span className="text-danger">*</span>
                                    </label>
                                    <textarea
                                        className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                        id="description"
                                        name="description"
                                        rows="6"
                                        placeholder="Describe the incident in detail:&#10;• What happened?&#10;• Where did it occur?&#10;• When did you notice it?&#10;• Who was involved (if applicable)?"
                                        value={formData.description}
                                        onChange={handleChange}
                                        disabled={loading}
                                        style={{ fontSize: '1rem', resize: 'none' }}
                                    />
                                    {errors.description && (
                                        <div className="invalid-feedback">{errors.description}</div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-danger btn-lg px-5"
                                    disabled={loading}
                                    style={{ minWidth: '200px' }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" />
                                            Submitting...
                                        </>
                                    ) : (
                                        '🚨 Report Incident'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4 mt-4 mt-lg-0">
                    <div className="card border-0 shadow-sm" style={{
                        background: 'linear-gradient(135deg, rgba(235, 51, 73, 0.08) 0%, rgba(244, 92, 67, 0.08) 100%)'
                    }}>
                        <div className="card-body p-4">
                            <h6 className="mb-3" style={{ color: '#eb3349', fontWeight: 700 }}>
                                ⚡ Important Guidelines
                            </h6>
                            <ul className="mb-0 text-muted" style={{ fontSize: '0.95rem' }}>
                                <li className="mb-3">
                                    <strong>Report immediately</strong> - Don't delay incident reports
                                </li>
                                <li className="mb-3">
                                    <strong>Be accurate</strong> - Include all relevant details
                                </li>
                                <li className="mb-3">
                                    <strong>Choose correct severity</strong> - This affects response priority
                                </li>
                                <li className="mb-3">
                                    <strong>For emergencies</strong> - Contact security command first via radio
                                </li>
                                <li>
                                    <strong>All reports are logged</strong> and reviewed by supervisors
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="card border-0 shadow-sm mt-3" style={{
                        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                        color: 'white'
                    }}>
                        <div className="card-body p-4">
                            <h6 className="mb-2" style={{ fontWeight: 700 }}>
                                📞 Emergency Contact
                            </h6>
                            <p className="mb-0 opacity-75 small">
                                For life-threatening emergencies, call <strong>100</strong> immediately before filing a report.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IncidentForm;
