import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import {
  AnimatedBackground,
  CursorSpotlight,
} from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { SectionThemeProvider } from '../components/SectionThemeProvider';

export function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <SectionThemeProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-hidden text-slate-100">
        <AnimatedBackground />
        <CursorSpotlight />
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </SectionThemeProvider>
  );
}
