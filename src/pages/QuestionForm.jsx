import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import api from '../services/authService';
import { ArrowLeft, Save, X, HelpCircle, AlertCircle } from 'lucide-react';

const QuestionForm = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const quizIdFromQuery = searchParams.get('quizId');
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        text: '',
        options: ['', '', '', ''],
        correctAnswerIndex: 0,
        keywords: '',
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
            const fetchQuestion = async () => {
                try {
                    const response = await api.get(`/questions/${id}`);
                    const { text, options, correctAnswerIndex, keywords } = response.data.data;
                    setFormData({
                        text,
                        options,
                        correctAnswerIndex,
                        keywords: keywords ? keywords.join(', ') : ''
                    });
                } catch (err) {
                    setError('Failed to load question data.');
                } finally {
                    setFetching(false);
                }
            };
            fetchQuestion();
        }
    }, [id, isEdit, isAdmin, navigate]);

    const handleOptionChange = (index, value) => {
        const newOptions = [...formData.options];
        newOptions[index] = value;
        setFormData({ ...formData, options: newOptions });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const payload = {
            ...formData,
            keywords: formData.keywords.split(',').map(kw => kw.trim()).filter(kw => kw !== '')
        };

        try {
            if (isEdit) {
                await api.put(`/questions/${id}`, payload);
            } else {
                if (quizIdFromQuery) {
                    await api.post(`/quizzes/${quizIdFromQuery}/question`, payload);
                } else {
                    await api.post('/questions', payload);
                }
            }
            navigate(quizIdFromQuery ? `/quizzes/${quizIdFromQuery}` : '/questions');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <Layout activePage="questions">
            <div className="d-flex align-items-center justify-content-center min-vh-50">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        </Layout>
    );

    return (
        <Layout activePage="questions">
            <div className="mb-4">
                <button
                    onClick={() => navigate(-1)}
                    className="btn btn-link text-decoration-none text-muted p-0 d-flex align-items-center gap-2"
                >
                    <ArrowLeft size={18} />
                    <span className="fw-medium">Back</span>
                </button>
            </div>

            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white mx-auto" style={{ maxWidth: '900px' }}>
                <div className="card-header bg-dark text-white p-5 border-0 position-relative overflow-hidden">
                    <HelpCircle size={160} className="position-absolute bottom-0 end-0 opacity-10 mb-n5 me-n5" />
                    <div className="position-relative z-1">
                        <div className="bg-white bg-opacity-20 d-inline-flex p-3 rounded-4 mb-3">
                            <HelpCircle size={32} />
                        </div>
                        <h1 className="fw-black mb-1">{isEdit ? 'Edit Question' : 'New Question'}</h1>
                        <p className="mb-0 opacity-75">Craft a challenging question for your assessments.</p>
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
                            <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Question Text</label>
                            <textarea
                                required
                                rows="4"
                                className="form-control bg-light border-0 py-3 rounded-3"
                                placeholder="What is the capital of France?"
                                value={formData.text}
                                onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                            ></textarea>
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-bold small text-uppercase tracking-wider text-muted mb-3">Answer Options</label>
                            <p className="text-muted small mb-3">Select the radio button next to the correct answer.</p>

                            <div className="row g-3">
                                {formData.options.map((option, index) => (
                                    <div key={index} className="col-12">
                                        <div className={`input-group transition p-1 bg-light rounded-3 border-2 ${formData.correctAnswerIndex === index ? 'border-success' : 'border-transparent'}`}>
                                            <div className="input-group-text bg-transparent border-0 pe-0">
                                                <div className="form-check m-0">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="correctAnswer"
                                                        checked={formData.correctAnswerIndex === index}
                                                        onChange={() => setFormData({ ...formData, correctAnswerIndex: index })}
                                                        style={{ cursor: 'pointer' }}
                                                    />
                                                </div>
                                            </div>
                                            <input
                                                type="text"
                                                required
                                                className="form-control bg-transparent border-0 py-3 ps-3"
                                                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                                                value={option}
                                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                            />
                                            {formData.correctAnswerIndex === index && (
                                                <div className="input-group-text bg-transparent border-0">
                                                    <span className="badge bg-success rounded-pill px-3 py-2 fw-bold x-small">CORRECT</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mb-5">
                            <label className="form-label fw-bold small text-uppercase tracking-wider text-muted">Keywords (Optional)</label>
                            <input
                                type="text"
                                className="form-control bg-light border-0 py-3 rounded-3"
                                placeholder="e.g., geography, europe, capitals (comma separated)"
                                value={formData.keywords}
                                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                            />
                        </div>

                        <div className="row g-3">
                            <div className="col-md-4">
                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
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
                                    className="btn btn-dark w-100 py-3 rounded-pill fw-black shadow-lg d-flex align-items-center justify-content-center gap-2"
                                >
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    ) : (
                                        <>
                                            <Save size={20} />
                                            <span>{isEdit ? 'UPDATE QUESTION' : 'SAVE QUESTION'}</span>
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
                .transition { transition: all 0.2s ease-in-out; }
                .x-small { font-size: 0.7rem; }
            `}</style>
        </Layout>
    );
};

export default QuestionForm;
