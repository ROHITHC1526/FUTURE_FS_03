import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './store/store';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/layout/CustomCursor';
import AuthModal from './components/auth/AuthModal';
import BookingModal from './components/booking/BookingModal';
import HomePage from './pages/HomePage';
import WorkoutsPage from './pages/WorkoutsPage';
import TrainersPage from './pages/TrainersPage';
import MembershipPage from './pages/MembershipPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import BlogPage from './pages/BlogPage';
import DashboardPage from './pages/DashboardPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import RefundPolicy from "./pages/RefundPolicy";
import './index.css';

/**
 * TITAN FITNESS — Root Application
 */
export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="relative min-h-screen bg-black text-white">
          {/* Custom Cursor */}
          <CustomCursor />

          {/* Navigation */}
          <Navbar />

          {/* Main Content */}
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/workouts" element={<WorkoutsPage />} />
              <Route path="/trainers" element={<TrainersPage />} />
              <Route path="/membership" element={<MembershipPage />} />
              <Route path="/success-stories" element={<SuccessStoriesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

          {/* Global Modals */}
          <AuthModal />
          <BookingModal />

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#111111',
                color: '#ffffff',
                border: '1px solid #2a2a2a',
                borderRadius: '8px',
                fontFamily: 'Barlow, sans-serif',
              },
            }}
          />
        </div>
      </Router>
    </Provider>
  );
}
