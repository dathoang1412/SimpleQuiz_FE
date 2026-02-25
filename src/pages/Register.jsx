import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../redux/slices/authSlice';
import { User, Mail, Lock, Shield, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        admin: false
    });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
        return () => dispatch(clearError());
    }, [isAuthenticated, navigate, dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(registerUser(formData)).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                navigate('/login');
            }
        });
    };

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden" style={{ maxWidth: '500px', width: '100%' }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-gradient text-white rounded-3 mb-3" style={{ width: '56px', height: '56px' }}>
                            <UserPlus size={28} />
                        </div>
                        <h2 className="fw-bold text-dark">Create Account</h2>
                        <p className="text-muted small">Join QuizHub to start your journey</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="alert alert-danger d-flex align-items-center gap-2 border-0 shadow-sm mb-4" role="alert">
                                <AlertCircle size={18} />
                                <div className="small">{error}</div>
                            </div>
                        )}

                        <div className="mb-3">
                            <label className="form-label fw-bold small text-uppercase tracking-wider">Full Name</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0 text-muted">
                                    <User size={18} />
                                </span>
                                <input
                                    type="text"
                                    className="form-control bg-light border-start-0 py-2"
                                    placeholder="John Doe"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-bold small text-uppercase tracking-wider">Email Address</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0 text-muted">
                                    <Mail size={18} />
                                </span>
                                <input
                                    type="email"
                                    className="form-control bg-light border-start-0 py-2"
                                    placeholder="name@university.edu"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label fw-bold small text-uppercase tracking-wider">Password</label>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0 text-muted">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0 py-2"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-bold small text-uppercase tracking-wider">Account Role</label>
                            <div className="d-flex gap-2">
                                <button
                                    type="button"
                                    className={`btn flex-fill d-flex align-items-center justify-content-center gap-2 py-2 fw-medium ${!formData.admin ? 'btn-primary shadow-sm' : 'btn-outline-secondary'}`}
                                    onClick={() => setFormData({ ...formData, admin: false })}
                                >
                                    <User size={16} />
                                    <span>Student</span>
                                </button>
                                <button
                                    type="button"
                                    className={`btn flex-fill d-flex align-items-center justify-content-center gap-2 py-2 fw-medium ${formData.admin ? 'btn-dark shadow-sm' : 'btn-outline-secondary'}`}
                                    onClick={() => setFormData({ ...formData, admin: true })}
                                >
                                    <Shield size={16} />
                                    <span>Instructor</span>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm rounded-3 mt-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <UserPlus size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-muted small mb-0">Already have an account? <Link to="/login" className="fw-bold text-primary text-decoration-none">Sign In</Link></p>
                    </div>
                </div>
                <div className="card-footer bg-white border-0 text-center pb-4">
                    <p className="text-muted xx-small mb-0 opacity-75">&copy; 2024 QuizHub Education System</p>
                </div>
            </div>
        </div>
    );
};

export default Register;
