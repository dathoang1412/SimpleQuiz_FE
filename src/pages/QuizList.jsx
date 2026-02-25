import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import api from '../services/authService';
import { Plus, Search, Filter, BookOpen, Clock, HelpCircle, Edit3, Eye } from 'lucide-react';

const QuizList = () => {
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const response = await api.get('/quizzes');
                setQuizzes(response.data.data);
            } catch (error) {
                console.error('Error fetching quizzes:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    const filteredQuizzes = quizzes.filter(quiz =>
        quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quiz.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Layout activePage="quizzes">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3">
                <div>
                    <h1 className="fw-bold text-dark mb-1">Quiz Library</h1>
                    <p className="text-muted mb-0">Browse and manage available assessments.</p>
                </div>
                {isAdmin && (
                    <Link to="/quizzes/new" className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 rounded-3 shadow-sm">
                        <Plus size={20} />
                        <span className="fw-bold">Create New Quiz</span>
                    </Link>
                )}
            </div>

            {/* Filters Bar */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-3">
                    <div className="input-group">
                        <span className="input-group-text bg-light border-0 text-muted px-3">
                            <Search size={22} />
                        </span>
                        <input
                            type="text"
                            className="form-control bg-light border-0 py-3"
                            placeholder="Search quizzes by title, description or keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="row g-4">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="col-12 col-md-6 col-lg-4">
                            <div className="card border-0 shadow-sm rounded-4 overflow-hidden" style={{ minHeight: '280px' }}>
                                <div className="placeholder-glow">
                                    <div className="placeholder w-100 mb-2" style={{ height: '6px', background: '#e9ecef' }}></div>
                                    <div className="p-4">
                                        <div className="placeholder col-8 mb-3 py-3 rounded"></div>
                                        <div className="placeholder col-11 mb-2"></div>
                                        <div className="placeholder col-9 mb-4"></div>
                                        <div className="d-flex gap-2">
                                            <div className="placeholder col-5 py-3 rounded"></div>
                                            <div className="placeholder col-5 py-3 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="row g-4">
                    {filteredQuizzes.length > 0 ? (
                        filteredQuizzes.map((quiz) => (
                            <div key={quiz._id} className="col-12 col-md-6 col-lg-4">
                                <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden hover-shadow transition">
                                    <div className="bg-primary" style={{ height: '6px' }}></div>
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <div className="bg-primary bg-opacity-10 text-primary p-2 rounded-3 leading-none">
                                                <BookOpen size={24} />
                                            </div>
                                            <span className="badge bg-light text-dark rounded-pill fw-normal px-3 py-2 border">General</span>
                                        </div>
                                        <h5 className="card-title fw-bold mb-2 text-dark">{quiz.title}</h5>
                                        <p className="card-text text-muted small mb-4 line-clamp-2">
                                            {quiz.description || 'No description available for this quiz.'}
                                        </p>

                                        <div className="d-flex align-items-center gap-4 text-muted x-small fw-medium">
                                            <div className="d-flex align-items-center gap-1">
                                                <HelpCircle size={16} className="text-primary" />
                                                <span>{quiz.questions?.length || 0} Questions</span>
                                            </div>
                                            <div className="d-flex align-items-center gap-1">
                                                <Clock size={16} className="text-warning" />
                                                <span>15 Mins</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer bg-white border-0 p-4 pt-0">
                                        <div className="row g-2">
                                            <div className="col-6">
                                                <Link to={`/quizzes/${quiz._id}`} className="btn btn-primary btn-sm w-100 py-2 rounded-3 d-flex align-items-center justify-content-center gap-2 fw-bold shadow-sm">
                                                    <Eye size={16} /> <span>View</span>
                                                </Link>
                                            </div>
                                            {isAdmin && (
                                                <div className="col-6">
                                                    <Link to={`/quizzes/edit/${quiz._id}`} className="btn btn-outline-secondary btn-sm w-100 py-2 rounded-3 d-flex align-items-center justify-content-center gap-2 fw-bold">
                                                        <Edit3 size={16} /> <span>Edit</span>
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12">
                            <div className="card border-0 shadow-sm rounded-4 py-5 text-center">
                                <div className="card-body">
                                    <div className="bg-light d-inline-flex p-4 rounded-circle mb-4 text-muted">
                                        <Search size={48} />
                                    </div>
                                    <h3 className="fw-bold">No quizzes found</h3>
                                    <p className="text-muted">Try adjusting your search criteria or explore other categories.</p>
                                    <button onClick={() => setSearchTerm('')} className="btn btn-link text-primary fw-bold text-decoration-none">Clear all filters</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <style>{`
                .hover-shadow:hover { 
                    transform: translateY(-5px); 
                    box-shadow: 0 .5rem 1.5rem rgba(0,0,0,.08) !important;
                }
                .transition { transition: all 0.25s ease-in-out; }
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;  
                    overflow: hidden;
                }
            `}</style>
        </Layout>
    );
};

export default QuizList;
