import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AssessmentsPage from './pages/AssessmentsPage';
import AssessmentTestPage from './pages/AssessmentTestPage';
import DashboardLayout from './pages/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';
import CareersPage from './pages/CareersPage';
import SkillGapsPage from './pages/SkillGapsPage';
import PlacementsPage from './pages/PlacementsPage';
import RoadmapPage from './pages/RoadmapPage';
import MLInsightsPage from './pages/MLInsightsPage';
import ProfilePage from './pages/ProfilePage';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" />;
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/dashboard" /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

      <Route path="/assessments" element={<ProtectedRoute><AssessmentsPage /></ProtectedRoute>} />
      <Route path="/assessment/:testId" element={<ProtectedRoute><AssessmentTestPage /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

      <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<DashboardOverview />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="skill-gaps" element={<SkillGapsPage />} />
        <Route path="ml-insights" element={<MLInsightsPage />} />
        <Route path="placements" element={<PlacementsPage />} />
        <Route path="roadmap" element={<RoadmapPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
