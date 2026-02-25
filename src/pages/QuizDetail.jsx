import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import ConfirmModal from '../components/ConfirmModal';
import api from '../services/authService';
import { Clock, BookOpen, Trash2, Edit, Play, RefreshCw, Send, HelpCircle, CheckCircle2 } from 'lucide-react';

const QuizDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;

    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [takingQuiz, setTakingQuiz] = useState(false);
    const [answers, setAnswers] = useState({});
    const [score, setScore] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const response = await api.get(`/quizzes/${id}`);
                setQuiz(response.data.data);
            } catch (error) {
                console.error('Error fetching quiz:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [id]);

    const handleDelete = () => {
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            await api.delete(`/quizzes/${id}`);
            navigate('/quizzes');
        } catch (err) {
            alert('Failed to delete quiz.');
        } finally {
            setShowDeleteModal(false);
        }
    };

    const handleAnswerSelect = (questionId, optionIndex) => {
        setAnswers({ ...answers, [questionId]: optionIndex });
    };

    const handleSubmitQuiz = () => {
        let correctCount = 0;
        quiz.questions.forEach(q => {
            if (answers[q._id] === q.correctAnswerIndex) {
                correctCount++;
            }
        });
        setScore({
            correct: correctCount,
            total: quiz.questions.length,
            percent: Math.round((correctCount / quiz.questions.length) * 100)
        });
    };

    const resetQuiz = () => {
        setAnswers({});
        setScore(null);
        setTakingQuiz(false);
    };

    if (loading) return (
        <Layout activePage="quizzes">
            <div className="d-flex align-items-center justify-content-center min-vh-50">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        </Layout>
    );

    if (!quiz) return (
        <Layout activePage="quizzes">
            <div className="alert alert-warning border-0 shadow-sm rounded-4">Quiz not found.</div>
        </Layout>
    );

    return (
        <Layout activePage="quizzes">
            <div className="d-flex align-items-center justify-content-between mb-4">
                <button onClick={() => navigate(-1)} className="btn btn-link text-decoration-none text-muted p-0 d-flex align-items-center gap-2">
                    <RefreshCw size={18} />
                    <span className="fw-medium">Back to Library</span>
                </button>
                {isAdmin && !takingQuiz && (
                    <div className="d-flex gap-2">
                        <Link to={`/quizzes/edit/${quiz._id}`} className="btn btn-outline-dark px-3 py-2 rounded-pill d-flex align-items-center gap-2 fw-bold small">
                            <Edit size={16} />
                            EDIT
                        </Link>
                        <button onClick={handleDelete} className="btn btn-outline-danger px-3 py-2 rounded-pill d-flex align-items-center gap-2 fw-bold small">
                            <Trash2 size={16} />
                            DELETE
                        </button>
                    </div>
                )}
            </div>

            <div className="row g-4">
                <div className={takingQuiz ? "col-12" : "col-lg-8"}>
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                        <div className="card-header bg-dark text-white p-4 p-md-5 border-0">
                            <div className="badge bg-primary bg-opacity-25 text-primary mb-3 px-3 py-2 rounded-pill fw-bold">QUIZ PROFILE</div>
                            <h1 className="fw-black mb-3 display-6">{quiz.title}</h1>
                            <p className="opacity-75 mb-0">{quiz.description}</p>
                        </div>

                        {!takingQuiz ? (
                            <div className="card-body p-4 p-md-5 bg-white text-center">
                                <div className="mx-auto border bg-light p-5 rounded-4 mb-4" style={{ maxWidth: '500px' }}>
                                    <Play size={48} className="text-primary mb-3" />
                                    <h3 className="fw-bold">Ready to Start?</h3>
                                    <p className="text-muted mb-4 text-center">This quiz contains {quiz.questions.length} questions. Complete all questions to see your final score.</p>
                                    <button onClick={() => setTakingQuiz(true)} className="btn btn-primary w-100 py-3 rounded-pill fw-black shadow-lg">
                                        START ASSESSMENT
                                    </button>
                                </div>
                            </div>
                        ) : score ? (
                            <div className="card-body p-4 p-md-5 text-center">
                                <div className="mx-auto" style={{ maxWidth: '600px' }}>
                                    <div className={`display-1 fw-black mb-2 ${score.percent >= 70 ? 'text-success' : score.percent >= 50 ? 'text-warning' : 'text-danger'}`}>
                                        {score.percent}%
                                    </div>
                                    <h2 className="fw-bold mb-4">{score.percent >= 70 ? 'Excellent Work!' : 'Assessment Complete'}</h2>
                                    <div className="p-4 bg-light rounded-4 border mb-5 d-flex justify-content-around">
                                        <div className="text-center">
                                            <div className="text-muted small text-uppercase fw-bold tracking-widest mb-1">Correct</div>
                                            <div className="fs-3 fw-bold">{score.correct}</div>
                                        </div>
                                        <div className="vr opacity-10"></div>
                                        <div className="text-center">
                                            <div className="text-muted small text-uppercase fw-bold tracking-widest mb-1">Total</div>
                                            <div className="fs-3 fw-bold">{score.total}</div>
                                        </div>
                                    </div>
                                    <button onClick={resetQuiz} className="btn btn-dark px-5 py-3 rounded-pill fw-bold shadow">
                                        RETAKE QUIZ
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="card-body p-4 p-md-5">
                                <div className="d-flex align-items-center justify-content-between mb-5 bg-light p-3 px-4 rounded-4 border">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="spinner-grow spinner-grow-sm text-primary" role="status"></div>
                                        <h5 className="fw-bold mb-0">Quiz in Progress</h5>
                                    </div>
                                    <div className="d-flex align-items-center gap-4">
                                        <span className="text-muted fw-bold small text-uppercase">{Object.keys(answers).length} / {quiz.questions.length} answered</span>
                                        <button
                                            onClick={handleSubmitQuiz}
                                            disabled={Object.keys(answers).length < quiz.questions.length}
                                            className="btn btn-dark px-4 py-2 rounded-pill fw-bold shadow-sm d-flex align-items-center gap-2"
                                        >
                                            <Send size={16} />
                                            SUBMIT
                                        </button>
                                    </div>
                                </div>

                                <div className="row g-4">
                                    {quiz.questions.map((question, qIdx) => (
                                        <div key={question._id} className="col-12">
                                            <div className="card border-0 bg-light rounded-4">
                                                <div className="card-body p-4">
                                                    <h5 className="fw-bold mb-4 d-flex gap-3">
                                                        <span className="bg-white px-2 py-1 rounded small border text-primary">Q{qIdx + 1}</span>
                                                        {question.text}
                                                    </h5>
                                                    <div className="row g-3">
                                                        {question.options.map((option, oIdx) => (
                                                            <div key={oIdx} className="col-md-6">
                                                                <button
                                                                    onClick={() => handleAnswerSelect(question._id, oIdx)}
                                                                    className={`btn w-100 p-3 text-start rounded-3 border-2 d-flex align-items-center gap-3 transition ${answers[question._id] === oIdx ? 'bg-white border-primary text-primary fw-bold shadow-sm' : 'bg-white bg-opacity-50 border-transparent text-muted'}`}
                                                                >
                                                                    <div className={`rounded-circle d-flex align-items-center justify-content-center border-2 ${answers[question._id] === oIdx ? 'bg-primary text-white border-primary' : 'bg-light text-muted border-light'}`} style={{ width: '28px', height: '28px', minWidth: '28px' }}>
                                                                        {String.fromCharCode(65 + oIdx)}
                                                                    </div>
                                                                    {option}
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {!takingQuiz && (
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm rounded-4 overlay-hidden mb-4 bg-white">
                            <div className="card-body p-4">
                                <h5 className="fw-bold mb-4">Quiz Information</h5>
                                <div className="d-flex flex-column gap-3">
                                    <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                                        <div className="bg-white p-2 rounded-3 text-primary shadow-sm"><Clock size={20} /></div>
                                        <div>
                                            <div className="x-small text-muted text-uppercase fw-bold tracking-widest">Duration</div>
                                            <div className="fw-bold">Not timed</div>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                                        <div className="bg-white p-2 rounded-3 text-primary shadow-sm"><HelpCircle size={20} /></div>
                                        <div>
                                            <div className="x-small text-muted text-uppercase fw-bold tracking-widest">Questions</div>
                                            <div className="fw-bold">{quiz.questions.length} Items</div>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                                        <div className="bg-white p-2 rounded-3 text-primary shadow-sm"><BookOpen size={20} /></div>
                                        <div>
                                            <div className="x-small text-muted text-uppercase fw-bold tracking-widest">Type</div>
                                            <div className="fw-bold">Standard Quiz</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {isAdmin && (
                            <div className="card border-0 shadow-sm rounded-4 bg-dark text-white p-4">
                                <h5 className="fw-bold mb-3">Questions Management</h5>
                                <p className="small opacity-75 mb-4">Update your quiz content by adding more questions to the bank.</p>
                                <Link to={`/questions/new?quizId=${quiz._id}`} className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm">
                                    ADD QUESTION
                                </Link>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <ConfirmModal
                show={showDeleteModal}
                title="Delete Quiz"
                message={`Are you sure you want to delete "${quiz.title}"? This action cannot be undone and all associated data will be lost.`}
                onConfirm={confirmDelete}
                onCancel={() => setShowDeleteModal(false)}
                confirmText="DELETE PERMANENTLY"
                type="danger"
            />

            <style>{`
                .fw-black { font-weight: 900; }
                .tracking-widest { letter-spacing: 0.1em; }
                .x-small { font-size: 0.7rem; }
                .transition { transition: all 0.2s ease-in-out; }
                .min-vh-50 { min-height: 50vh; }
            `}</style>
        </Layout>
    );
};

export default QuizDetail;
