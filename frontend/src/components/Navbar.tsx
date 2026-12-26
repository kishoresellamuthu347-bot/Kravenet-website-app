import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home', sectionId: 'home' },
  { to: '/about', label: 'About Us', sectionId: 'about' },
  { to: '/services', label: 'Services', sectionId: 'services' },
  { to: '/support', label: 'Support & Care', sectionId: 'support' },
  { to: '/contact', label: 'Contact', sectionId: 'contact' },
] as const;

export function Navbar() {
  const location = useLocation();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const isHome = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const mobileOpen = openForPath === location.pathname;

  function toggleMobileMenu() {
    setOpenForPath((prev) =>
      prev === location.pathname ? null : location.pathname,
    );
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for Home Page sections using 40% viewport line + bottom check
  useEffect(() => {
    if (!isHome) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const threshold = window.innerHeight * 0.4;
      let current = 'home';

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.sectionId);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.sectionId;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActiveSection);
    };

    // Initial check + delayed recheck for lazy-loaded HomePage sections
    updateActiveSection();
    const initTimer = window.setTimeout(updateActiveSection, 150);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(initTimer);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isHome]);

  const handleNavClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      if (!isHome) return;
      e.preventDefault();
      setOpenForPath(null);
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [isHome],
  );

  return (
    <header
      style={{
        transition: 'background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        ...(scrolled
          ? {
            background: 'rgba(18, 12, 32, 0.85)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }
          : {
            background: 'transparent',
            borderBottom: '1px solid transparent',
          }),
      }}
      className={`fixed left-0 top-0 z-[1000] w-full ${scrolled ? 'shadow-lg shadow-black/30' : ''
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <BrandLogo />

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 rounded-full border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 p-1 backdrop-blur-xl md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={(e) => handleNavClick(e, item.sectionId)}
              className={({ isActive }) => {
                const active = isHome ? activeSection === item.sectionId : isActive;
                return `relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`;
              }}
            >
              {({ isActive }) => {
                const active = isHome ? activeSection === item.sectionId : isActive;
                return (
                  <>
                    {active && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-gradient-to-r from-[#2563EB] to-[#0E7490] shadow-md shadow-black/40"
                      />
                    )}
                    {item.label}
                  </>
                );
              }}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 shadow-lg shadow-[#2563EB]/20 transition hover:brightness-110"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-900/80 text-slate-200 transition hover:border-[#22D3EE]/50 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-b border-[rgba(148,163,184,0.18)] bg-navy-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1.5 px-4 pb-5 pt-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={(e) => handleNavClick(e, item.sectionId)}
                  className={({ isActive }) => {
                    const active = isHome ? activeSection === item.sectionId : isActive;
                    return `block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-gradient-to-r from-[#2563EB]/25 to-[#0E7490]/25 text-white border border-[#3B82F6]/35'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`;
                  }}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/enquiry"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/20"
              >
                Start a Project Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#0E7490]"
      />
    </header>
  );
}
