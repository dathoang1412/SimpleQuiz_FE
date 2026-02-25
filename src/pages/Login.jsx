import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../redux/slices/authSlice';
import { Mail, Lock, LogIn, BookOpen, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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
        dispatch(loginUser({ email, password }));
    };

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden" style={{ maxWidth: '450px', width: '100%' }}>
                <div className="card-body p-5">
                    <div className="text-center mb-4">
                        <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-gradient text-white rounded-3 mb-3" style={{ width: '56px', height: '56px' }}>
                            <BookOpen size={28} />
                        </div>
                        <h2 className="fw-bold text-dark">Welcome Back</h2>
                        <p className="text-muted small">Sign in to QuizHub to continue</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="alert alert-danger d-flex align-items-center gap-2 border-0 shadow-sm mb-4" role="alert">
                                <AlertCircle size={18} />
                                <div className="small">{error}</div>
                            </div>
                        )}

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
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <div className="d-flex justify-content-between">
                                <label className="form-label fw-bold small text-uppercase tracking-wider">Password</label>
                                <a href="#" className="text-decoration-none small fw-bold">Forgot?</a>
                            </div>
                            <div className="input-group">
                                <span className="input-group-text bg-light border-end-0 text-muted">
                                    <Lock size={18} />
                                </span>
                                <input
                                    type="password"
                                    className="form-control bg-light border-start-0 py-2"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm rounded-3"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <LogIn size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="text-center mt-5">
                        <p className="text-muted small mb-0">Don't have an account? <Link to="/register" className="fw-bold text-primary text-decoration-none">Register</Link></p>
                    </div>
                </div>
                <div className="card-footer bg-white border-0 text-center pb-4">
                    <p className="text-muted xx-small mb-0 opacity-75">&copy; 2024 QuizHub Education System</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
