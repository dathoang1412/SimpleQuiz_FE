import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import {
    LayoutDashboard,
    BookOpen,
    HelpCircle,
    LogOut,
    Bell,
    User as UserIcon,
    Menu,
    Plus
} from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, children }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 mb-1 ${isActive ? 'bg-primary text-white shadow-sm' : 'text-secondary hover-bg-light'}`}
    >
        <Icon size={18} />
        <span>{children}</span>
    </NavLink>
);

const MainLayout = ({ children, activePage }) => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const isAdmin = user?.admin === true;

    return (
        <div className="d-flex flex-column min-vh-100">
            {/* Top Navbar */}
            <nav className="navbar navbar-expand-lg navbar-white bg-white border-bottom sticky-top py-2">
                <div className="container-fluid px-4">
                    <div className="d-flex align-items-center">
                        <button
                            className="btn btn-link link-dark p-0 me-3 d-lg-none"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        >
                            <Menu size={24} />
                        </button>
                        <Link to="/dashboard" className="navbar-brand d-flex align-items-center gap-2 fw-bold text-primary">
                            <div className="bg-primary text-white rounded-2 d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>Q</div>
                            <span className="fs-4">QuizHub</span>
                        </Link>
                    </div>

                    <div className="d-flex align-items-center gap-3">
                        <div className="d-none d-md-block text-end me-2">
                            <div className="fw-bold small text-dark">{user?.username}</div>
                            <div className="text-muted xx-small text-uppercase tracking-wider">{isAdmin ? 'Administrator' : 'Student Account'}</div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="d-flex flex-grow-1">
                {/* Fixed/Sticky Sidebar for Desktop */}
                <aside
                    className={`bg-white border-end py-4 px-3 d-lg-block shadow-sm ${isSidebarOpen ? 'd-block' : 'd-none'}`}
                    style={{
                        width: '260px',
                        minWidth: '260px',
                        height: 'calc(100vh - 60px)',
                        position: 'sticky',
                        top: '60px',
                        zIndex: 1020
                    }}
                >
                    <div className="nav flex-column h-100">
                        <div className="mb-4 px-3">
                            <h6 className="text-uppercase text-muted fw-bold x-small tracking-widest mb-3">Menu</h6>
                            <SidebarLink to="/dashboard" icon={LayoutDashboard}>Dashboard</SidebarLink>
                            <SidebarLink to="/quizzes" icon={BookOpen}>Quizzes</SidebarLink>
                            {isAdmin && <SidebarLink to="/questions" icon={HelpCircle}>Question Bank</SidebarLink>}
                        </div>

                        {isAdmin && (
                            <div className="mb-4 px-3">
                                <h6 className="text-uppercase text-muted fw-bold x-small tracking-widest mb-3">Admin Tools</h6>
                                <SidebarLink to="/quizzes/new" icon={Plus}>Create Quiz</SidebarLink>
                            </div>
                        )}

                        <div className="mt-auto pt-4 border-top">
                            <div className="d-flex align-items-center gap-3 px-3 mb-4">
                                <div className="bg-light text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                    <UserIcon size={20} />
                                </div>
                                <div className="overflow-hidden">
                                    <h6 className="mb-0 text-truncate fw-bold">{user?.username?.split(' ')[0]}</h6>
                                    <p className="mb-0 x-small text-muted">{isAdmin ? 'Admin' : 'Student'}</p>
                                </div>
                            </div>
                            <button className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 py-2 fw-medium shadow-sm" onClick={handleLogout}>
                                <LogOut size={18} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-grow-1 bg-light p-4">
                    <div className="container-fluid p-0">
                        {children}
                    </div>
                </main>
            </div>

            <style>{`
                .hover-bg-light:hover {
                    background-color: #f8f9fa;
                }
                .x-small {
                    font-size: 0.75rem;
                }
                .tracking-widest {
                    letter-spacing: 0.1em;
                }
                .xx-small {
                    font-size: 0.65rem;
                }
            `}</style>
        </div>
    );
};

export default MainLayout;
