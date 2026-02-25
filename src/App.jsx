import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import QuizList from './pages/QuizList';
import QuizDetail from './pages/QuizDetail';
import QuestionList from './pages/QuestionList';
import QuizForm from './pages/QuizForm';
import QuestionForm from './pages/QuestionForm';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <div className="app-main-container bg-light min-vh-100">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/quizzes" element={<ProtectedRoute><QuizList /></ProtectedRoute>} />
          <Route path="/quizzes/new" element={<ProtectedRoute><QuizForm /></ProtectedRoute>} />
          <Route path="/quizzes/edit/:id" element={<ProtectedRoute><QuizForm /></ProtectedRoute>} />
          <Route path="/quizzes/:id" element={<ProtectedRoute><QuizDetail /></ProtectedRoute>} />

          <Route path="/questions" element={<ProtectedRoute><QuestionList /></ProtectedRoute>} />
          <Route path="/questions/new" element={<ProtectedRoute><QuestionForm /></ProtectedRoute>} />
          <Route path="/questions/edit/:id" element={<ProtectedRoute><QuestionForm /></ProtectedRoute>} />

          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<div className="container py-5 text-center text-muted"><h4>404 Page Not Found</h4></div>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
