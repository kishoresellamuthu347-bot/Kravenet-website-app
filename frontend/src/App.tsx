import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Component, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { CinematicIntro } from './components/CinematicIntro';
import { LoadingScreen } from './components/LoadingScreen';
import { ProtectedAdminRoute } from './components/ProtectedAdminRoute';
import { MainLayout } from './layouts/MainLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceQuotePage = lazy(() => import('./pages/ServiceQuotePage'));
const SupportPage = lazy(() => import('./pages/SupportPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const EnquiryPage = lazy(() => import('./pages/EnquiryPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const ROUTE_TITLES: Record<string, string> = {
  '/': 'KraveNet | Innovate. Develop. Transform.',
  '/about': 'About Us | KraveNet',
  '/services': 'Our Services | KraveNet',
  '/support': 'Support & Maintenance | KraveNet',
  '/contact': 'Contact Us | KraveNet',
  '/enquiry': 'Project Enquiry | KraveNet',
  '/admin/login': 'Admin Login | KraveNet',
  '/admin/dashboard': 'Admin Dashboard | KraveNet',
};

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] ?? 'KraveNet';
  }, [location.pathname]);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:serviceId" element={<ServiceQuotePage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function shouldShowIntroInitially(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('intro') === '1') return true;
    if (window.location.pathname !== '/') return false;
    return sessionStorage.getItem('kravenet_intro_seen') !== '1';
  } catch {
    return false;
  }
}

interface IntroBoundaryProps {
  onError: () => void;
  children: ReactNode;
}

class IntroErrorBoundary extends Component<
  IntroBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);
  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {showIntro && (
          <IntroErrorBoundary onError={handleIntroComplete}>
            <CinematicIntro onComplete={handleIntroComplete} />
          </IntroErrorBoundary>
        )}
        <div data-app-shell>
          <AnimatedRoutes />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}