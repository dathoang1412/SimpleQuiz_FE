import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import api from '../services/authService';
import { ArrowLeft, Save, X, BookOpen, AlertCircle } from 'lucide-react';

const QuizForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEdit);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isAdmin) {
            navigate('/dashboard');
            return;
        }

        if (isEdit) {
            const fetchQuiz = async () => {
                try {
                    const response = await api.get(`/quizzes/${id}`);
                    const { title, description } = response.data.data;
                    setFormData({ title, description });
                } catch (err) {
                    setError('Failed to load quiz data.');
                } finally {
                    setFetching(false);
                }
            };
            fetchQuiz();
        }
    }, [id, isEdit, isAdmin, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isEdit) {
                await api.put(`/quizzes/${id}`, formData);
            } else {
                await api.post('/quizzes', formData);
            }
            navigate('/quizzes');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <Layout activePage="quizzes">
            <div className="d-flex align-items-center justify-content-center min-vh-50">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        </Layout>
    );

    return (
        <Layout activePage="quizzes">
            <div className="mb-4">
                <button
                    onClick={() => navigate('/quizzes')}
                    className="btn btn-link text-decoration-none text-muted p-0 d-flex align-items-center gap-2"
                >
                    <ArrowLeft size={18} />
                    <span className="fw-medium">Back to Quizzes</span>
                </button>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white mx-auto" style={{ maxWidth: '800px' }}>
                <div className="card-header bg-primary text-white p-5 border-0 position-relative overflow-hidden">
                    <BookOpen size={160} className="position-absolute bottom-0 end-0 opacity-10 mb-n5 me-n5" />
                    <div className="position-relative z-1">
                        <div className="bg-white bg-opacity-20 d-inline-flex p-3 rounded-4 mb-3">
                            <BookOpen size={32} />
                        </div>
                        <h1 className="fw-black mb-1">{isEdit ? 'Edit Assessment' : 'New Assessment'}</h1>
                        <p className="mb-0 opacity-75">Configure your quiz details for students.</p>
                    </div>
                </div>

                <div className="card-body p-4 p-md-5">
                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="alert alert-danger d-flex align-items-center gap-3 border-0 rounded-4 shadow-sm mb-4" role="alert">
                                <AlertCircle size={24} />
                                <div className="fw-bold small">{error}</div>
                            </div>
                        )}

                        <div className="mb-4">
                            <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Quiz Title</label>
                            <input
                                type="text"
                                required
                                className="form-control form-control-lg bg-light border-0 py-3 rounded-3"
                                placeholder="e.g., Mathematics Midterm 2024"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="mb-5">
                            <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Description</label>
                            <textarea
                                rows="5"
                                className="form-control bg-light border-0 py-3 rounded-3"
                                placeholder="Briefly describe what this quiz covers..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            ></textarea>
                        </div>

                        <div className="row g-3">
                            <div className="col-md-4">
                                <button
                                    type="button"
                                    onClick={() => navigate('/quizzes')}
                                    className="btn btn-light w-100 py-3 rounded-pill fw-bold text-muted border"
                                >
                                    <X size={20} className="me-2" />
                                    <span>Cancel</span>
                                </button>
                            </div>
                            <div className="col-md-8">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn btn-primary w-100 py-3 rounded-pill fw-black shadow-lg d-flex align-items-center justify-content-center gap-2"
                                >
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    ) : (
                                        <>
                                            <Save size={20} />
                                            <span>{isEdit ? 'SAVE CHANGES' : 'CREATE ASSESSMENT'}</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <style>{`
                .fw-black { font-weight: 900; }
                .tracking-widest { letter-spacing: 0.15em; }
                .min-vh-50 { min-height: 50vh; }
            `}</style>
        </Layout>
    );
};

export default QuizForm;
