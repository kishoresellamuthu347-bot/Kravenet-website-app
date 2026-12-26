import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { Footer } from '../components/Footer';
import {
  AnimatedBackground,
  CursorSpotlight,
} from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { SectionThemeProvider } from '../components/SectionThemeProvider';

const scrollPositions = new Map<string, number>();

export function MainLayout() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const isRestoringRef = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Save scroll position for the current history entry while the user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (isRestoringRef.current) return;
      if (window.location.pathname !== pathname) return;
      scrollPositions.set(key, window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [key, pathname]);

  // Restore scroll position on Browser Back/Forward (POP) after AnimatePresence/lazy mount,
  // otherwise scroll to hash or top.
  useEffect(() => {
    if (navigationType === 'POP') {
      const savedY = scrollPositions.get(key);
      if (typeof savedY === 'number' && savedY > 0) {
        isRestoringRef.current = true;
        let attempts = 0;
        let rafId = 0;

        const tryRestore = () => {
          attempts += 1;
          const maxScrollable =
            document.documentElement.scrollHeight - window.innerHeight;
          if (maxScrollable >= savedY || attempts >= 45) {
            window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
            isRestoringRef.current = false;
            return;
          }
          rafId = requestAnimationFrame(tryRestore);
        };

        rafId = requestAnimationFrame(tryRestore);
        return () => {
          cancelAnimationFrame(rafId);
          isRestoringRef.current = false;
        };
      }
    }

    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [key, pathname, hash, navigationType]);

  return (
    <SectionThemeProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip text-slate-100">
        <AnimatedBackground />
        <CursorSpotlight />
        <Navbar />
        <main className="flex-1 pt-[72px]">
          <Outlet />
        </main>
        <Footer />
      </div>
    </SectionThemeProvider>
  );
}
