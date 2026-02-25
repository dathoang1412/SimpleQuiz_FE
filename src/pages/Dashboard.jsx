import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from '../components/Layout';
import { BookOpen, HelpCircle, Users, BarChart, Plus, ChevronRight, Award } from 'lucide-react';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const isAdmin = user?.admin === true;

    const stats = [
        { label: 'Total Quizzes', value: '12', icon: BookOpen, color: 'primary' },
        { label: 'Total Questions', value: '45', icon: HelpCircle, color: 'info' },
        { label: 'Active Users', value: '250', icon: Users, color: 'success' },
        { label: 'Avg Score', value: '82%', icon: BarChart, color: 'warning' },
    ];

    const recentActivity = [
        { id: 1, action: 'Quiz Created', target: 'Geography Master', time: '2h ago', icon: BookOpen },
        { id: 2, action: 'Score Logged', target: 'User "JaneDoe"', time: '5h ago', icon: BarChart },
        { id: 3, action: 'Question Added', target: 'History 101', time: '1d ago', icon: HelpCircle },
    ];

    return (
        <Layout activePage="dashboard">
            {/* Dashboard Welcome */}
            <div className="mb-5">
                <h1 className="fw-bold text-dark mb-1">Welcome, <span className="text-primary">{user?.username?.split(' ')[0]}!</span></h1>
                <p className="text-muted">Manage your quizzes and assessment bank below.</p>
            </div>

            <div className="row g-4">
                {/* Main Content Actions */}
                <div className="col-lg-12">
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4 p-md-5">
                            <h5 className="fw-bold mb-4">Quick Access</h5>
                            <div className="row g-4">
                                <div className="col-md-4">
                                    <Link to="/quizzes" className="text-decoration-none">
                                        <div className="p-4 border rounded-4 hover-bg-light transition d-flex flex-column align-items-center text-center gap-3 h-100 justify-content-center">
                                            <div className="bg-primary bg-opacity-10 text-primary p-4 rounded-circle">
                                                <BookOpen size={40} />
                                            </div>
                                            <div>
                                                <h5 className="mb-1 fw-bold text-dark">Take a Quiz</h5>
                                                <p className="mb-0 text-muted small px-3">Explore available assessments and prove your knowledge.</p>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                {isAdmin && (
                                    <div className="col-md-4">
                                        <Link to="/quizzes/new" className="text-decoration-none">
                                            <div className="p-4 border rounded-4 hover-bg-light transition d-flex flex-column align-items-center text-center gap-3 h-100 justify-content-center">
                                                <div className="bg-success bg-opacity-10 text-success p-4 rounded-circle">
                                                    <Plus size={40} />
                                                </div>
                                                <div>
                                                    <h5 className="mb-1 fw-bold text-dark">Create Quiz</h5>
                                                    <p className="mb-0 text-muted small px-3">Design new assessments and add them to the library.</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                )}
                                {isAdmin && (
                                    <div className="col-md-4">
                                        <Link to="/questions" className="text-decoration-none">
                                            <div className="p-4 border rounded-4 hover-bg-light transition d-flex flex-column align-items-center text-center gap-3 h-100 justify-content-center">
                                                <div className="bg-info bg-opacity-10 text-info p-4 rounded-circle">
                                                    <HelpCircle size={40} />
                                                </div>
                                                <div>
                                                    <h5 className="mb-1 fw-bold text-dark">Question Bank</h5>
                                                    <p className="mb-0 text-muted small px-3">Manage and organize your collection of questions.</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .transition { transition: all 0.2s ease-in-out; }
                .hover-bg-light:hover { background-color: #f8f9fa; border-color: var(--bs-primary) !important; transform: translateY(-2px); }
            `}</style>
        </Layout>
    );
};

export default Dashboard;
