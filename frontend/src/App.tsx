import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { LoadingScreen } from './components/LoadingScreen';
import { ProtectedAdminRoute } from './components/ProtectedAdminRoute';
import { playIntro } from './kravenet-intro.js';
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

function shouldStartIntro(): { start: boolean; once: boolean } {
  if (typeof window === 'undefined') return { start: false, once: true };
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('intro') === '1') {
      return { start: true, once: false };
    }
    if (window.location.pathname !== '/') {
      return { start: false, once: true };
    }
    return {
      start: sessionStorage.getItem('kn-intro') !== '1',
      once: true,
    };
  } catch {
    return { start: false, once: true };
  }
}

if (typeof document !== 'undefined' && shouldStartIntro().start) {
  document.documentElement.dataset.introPlaying = 'true';
}

export default function App() {
  const introStartedRef = useRef(false);

  useLayoutEffect(() => {
    if (introStartedRef.current) return;
    const { start, once } = shouldStartIntro();
    if (!start) return;
    introStartedRef.current = true;

    const finishIntroDone = () => {
      delete document.documentElement.dataset.introPlaying;
      window.dispatchEvent(new Event('kravenet-intro-done'));
    };

    try {
      playIntro({
        once,
        onDone: finishIntroDone,
      });
    } catch {
      finishIntroDone();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
