import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import ConfirmModal from '../components/ConfirmModal';
import api from '../services/authService';
import { Plus, Search, HelpCircle, CheckCircle2, Trash2, Edit, AlertCircle } from 'lucide-react';

const QuestionList = () => {
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;

    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [questionToDelete, setQuestionToDelete] = useState(null);

    useEffect(() => {
        if (!isAdmin) {
            navigate('/dashboard');
            return;
        }

        const fetchQuestions = async () => {
            try {
                const response = await api.get('/questions');
                setQuestions(response.data.data);
            } catch (error) {
                console.error('Error fetching questions:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, [isAdmin, navigate]);

    const handleDeleteClick = (id) => {
        setQuestionToDelete(id);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!questionToDelete) return;
        try {
            await api.delete(`/questions/${questionToDelete}`);
            setQuestions(prev => prev.filter(q => q._id !== questionToDelete));
        } catch (err) {
            alert('Failed to delete question.');
        } finally {
            setShowDeleteModal(false);
            setQuestionToDelete(null);
        }
    };

    const filteredQuestions = questions.filter(q =>
        q.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.keywords?.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <Layout activePage="questions">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3">
                <div>
                    <h1 className="fw-bold text-dark mb-1">Question Bank</h1>
                    <p className="text-muted mb-0">Manage all your evaluation content in one place.</p>
                </div>
                <Link to="/questions/new" className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 rounded-3 shadow-sm fw-bold">
                    <Plus size={20} />
                    <span>Add New Question</span>
                </Link>
            </div>

            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-3">
                    <div className="input-group">
                        <span className="input-group-text bg-light border-0 text-muted px-3">
                            <Search size={20} />
                        </span>
                        <input
                            type="text"
                            className="form-control bg-light border-0 py-2"
                            placeholder="Search by question text or keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="row g-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="col-12">
                            <div className="card border-0 shadow-sm rounded-4 p-4">
                                <div className="placeholder-glow">
                                    <div className="placeholder col-4 mb-3 py-2 rounded"></div>
                                    <div className="placeholder col-10 mb-4 py-3 rounded"></div>
                                    <div className="row g-2">
                                        <div className="col-6"><div className="placeholder col-12 py-4 rounded-3"></div></div>
                                        <div className="col-6"><div className="placeholder col-12 py-4 rounded-3"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="row g-4">
                    {filteredQuestions.length > 0 ? (
                        filteredQuestions.map((question) => (
                            <div key={question._id} className="col-12">
                                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white hover-shadow transition">
                                    <div className="card-body p-4 p-md-5">
                                        <div className="d-flex flex-column flex-md-row gap-4">
                                            <div className="d-none d-md-flex align-items-center justify-content-center bg-light text-primary rounded-4" style={{ width: '80px', height: '80px', minWidth: '80px' }}>
                                                <HelpCircle size={32} />
                                            </div>
                                            <div className="flex-grow-1">
                                                <div className="d-flex align-items-center justify-content-between mb-2">
                                                    <span className="badge bg-light text-muted border px-2 py-1 rounded-pill small fw-normal">ID: {question._id.slice(-6).toUpperCase()}</span>
                                                    <div className="d-flex gap-2">
                                                        <Link
                                                            to={`/questions/edit/${question._id}`}
                                                            className="btn btn-light border btn-sm rounded-circle p-2 text-primary"
                                                            title="Edit"
                                                        >
                                                            <Edit size={18} />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDeleteClick(question._id)}
                                                            className="btn btn-light border btn-sm rounded-circle p-2 text-danger"
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </div>
                                                <h4 className="fw-bold text-dark mb-4">{question.text}</h4>

                                                <div className="row g-3 mb-4">
                                                    {question.options.map((option, idx) => (
                                                        <div key={idx} className="col-md-6">
                                                            <div className={`p-3 rounded-3 border-2 d-flex align-items-center gap-3 ${idx === question.correctAnswerIndex ? 'bg-success bg-opacity-10 border-success border-opacity-25 text-success-emphasis' : 'bg-light border-transparent'}`}>
                                                                <div className={`rounded-circle d-flex align-items-center justify-content-center fw-bold small ${idx === question.correctAnswerIndex ? 'bg-success text-white' : 'bg-secondary bg-opacity-25 text-secondary'}`} style={{ width: '24px', height: '24px', minWidth: '24px' }}>
                                                                    {String.fromCharCode(65 + idx)}
                                                                </div>
                                                                <span className="fw-medium flex-grow-1">{option}</span>
                                                                {idx === question.correctAnswerIndex && <CheckCircle2 size={18} />}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {question.keywords && question.keywords.length > 0 && (
                                                    <div className="d-flex flex-wrap gap-2">
                                                        {question.keywords.map((kw, kIdx) => (
                                                            <span key={kIdx} className="badge bg-primary bg-opacity-10 text-primary fw-normal px-3 py-2 rounded-pill border border-primary border-opacity-10">
                                                                #{kw}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12 py-5">
                            <div className="card border-0 shadow-sm rounded-4 py-5 text-center">
                                <div className="card-body">
                                    <div className="bg-light d-inline-flex p-4 rounded-circle mb-4 text-muted">
                                        <Search size={48} />
                                    </div>
                                    <h3 className="fw-bold">No questions found</h3>
                                    <p className="text-muted">No items match your search criteria. Try a different term.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <ConfirmModal
                show={showDeleteModal}
                title="Delete Question"
                message="Are you sure you want to delete this question? This action cannot be undone."
                onConfirm={confirmDelete}
                onCancel={() => {
                    setShowDeleteModal(false);
                    setQuestionToDelete(null);
                }}
                confirmText="DELETE QUESTION"
                type="danger"
            />

            <style>{`
                .hover-shadow:hover { transform: translateY(-3px); box-shadow: 0 .5rem 2rem rgba(0,0,0,.1) !important; }
                .transition { transition: all 0.2s ease-in-out; }
            `}</style>
        </Layout>
    );
};

export default QuestionList;
