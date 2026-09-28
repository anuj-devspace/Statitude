import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MunicipalityProvider } from './context/MunicipalityContext';

// Layout
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MunicipalityPage from './pages/MunicipalityPage';
import TaskSearchPage from './pages/TaskSearchPage';
import TaskDetailPage from './pages/TaskDetailPage';
import TaskMapPage from './pages/TaskMapPage';
import ProgressPage from './pages/ProgressPage';
import CivicBotPage from './pages/CivicBotPage';
import FeedbackPage from './pages/FeedbackPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import RoutePlannerPage from './pages/RoutePlannerPage';

// Protected Route Wrapper
function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="app-layout">
      <Header />
      <main className="main-content page-transition" key={location.pathname}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/municipality" element={<MunicipalityPage />} />
          <Route path="/tasks" element={<TaskSearchPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/tasks/:id/map" element={<TaskMapPage />} />
          <Route path="/tasks/:id/progress" element={<TaskDetailPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/chat" element={<CivicBotPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/planner" element={<RoutePlannerPage />} />

          {/* Admin Protected Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MunicipalityProvider>
        <Router>
          <AppRoutes />
        </Router>
      </MunicipalityProvider>
    </AuthProvider>
  );
}
