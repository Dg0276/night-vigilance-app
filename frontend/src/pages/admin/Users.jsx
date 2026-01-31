import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import Alert from '../../components/Alert';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users');
            setUsers(response.data);
            setError('');
        } catch (err) {
            setError('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const toggleStatus = async (userId, currentStatus) => {
        setActionLoading(userId);
        setError('');
        setSuccess('');

        try {
            await api.put(`/admin/users/${userId}/status`, {
                is_active: !currentStatus
            });

            setUsers(users.map(user =>
                user.id === userId
                    ? { ...user, is_active: !currentStatus }
                    : user
            ));

            setSuccess(`User ${!currentStatus ? 'activated' : 'suspended'} successfully`);
        } catch (err) {
            setError('Failed to update user status');
        } finally {
            setActionLoading(null);
        }
    };

    if (loading) return <Loader message="Loading users..." />;

    return (
        <div className="container py-4 fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1" style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        👥 User Management
                    </h2>
                    <p className="text-muted mb-0">Manage system users and their status</p>
                </div>
                <button
                    className="btn btn-outline-primary"
                    onClick={fetchUsers}
                    style={{ borderRadius: '12px' }}
                >
                    ↻ Refresh
                </button>
            </div>

            {error && <Alert type="error" message={error} onClose={() => setError('')} />}
            {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px', overflow: 'hidden' }}>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead>
                            <tr style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
                                <th className="py-3 px-4">ID</th>
                                <th className="py-3">Name</th>
                                <th className="py-3">Email</th>
                                <th className="py-3">Role</th>
                                <th className="py-3">Status</th>
                                <th className="py-3 text-end px-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-5">
                                        <div className="text-muted">
                                            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>📭</span>
                                            No users found
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id}>
                                        <td className="px-4">
                                            <span className="badge bg-secondary" style={{
                                                background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
                                            }}>
                                                #{user.id}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <div style={{
                                                    width: '36px',
                                                    height: '36px',
                                                    borderRadius: '10px',
                                                    background: user.role === 'ADMIN'
                                                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                                        : 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'white',
                                                    fontWeight: 700,
                                                    fontSize: '0.9rem'
                                                }}>
                                                    {user.name.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="fw-medium">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="text-muted">{user.email}</td>
                                        <td>
                                            <span className={`badge ${user.role === 'ADMIN' ? 'bg-primary' : 'bg-info'}`}>
                                                {user.role === 'ADMIN' ? '👑 ' : '🛡️ '}{user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${user.is_active ? 'bg-success' : 'bg-danger'}`}
                                                style={{ minWidth: '90px' }}>
                                                {user.is_active ? '✓ Active' : '✕ Suspended'}
                                            </span>
                                        </td>
                                        <td className="text-end px-4">
                                            <button
                                                className={`btn btn-sm ${user.is_active ? 'btn-outline-danger' : 'btn-outline-success'}`}
                                                onClick={() => toggleStatus(user.id, user.is_active)}
                                                disabled={actionLoading === user.id}
                                                style={{ minWidth: '100px', borderRadius: '8px' }}
                                            >
                                                {actionLoading === user.id ? (
                                                    <span className="spinner-border spinner-border-sm" />
                                                ) : user.is_active ? (
                                                    '✕ Suspend'
                                                ) : (
                                                    '✓ Activate'
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="card-footer border-0 py-3 px-4" style={{
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
                }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">Total: <strong>{users.length}</strong> users</small>
                        <small className="text-muted">
                            Active: <strong>{users.filter(u => u.is_active).length}</strong> |
                            Suspended: <strong>{users.filter(u => !u.is_active).length}</strong>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Users;
