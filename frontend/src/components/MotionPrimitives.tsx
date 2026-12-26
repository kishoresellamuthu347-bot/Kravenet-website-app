import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useSectionTheme } from '../hooks/useSectionTheme';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  const offsets = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: 20, y: 0 },
    right: { x: -20, y: 0 },
    none: { x: 0, y: 0 },
  };

  const initialOffset = prefersReduced ? { x: 0, y: 0 } : offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px 180px 0px' }}
      transition={{
        duration: 0.36,
        delay: Math.min(delay, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4.5, -4.5]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4.5, 4.5]), springConfig);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 950 }}
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className={`glass-card gradient-border-glow rounded-2xl transition-all duration-300 hover:border-white/25 hover:shadow-2xl hover:shadow-violet-500/15 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Route-specific and Home-scroll-section color moods blended smoothly over
 * the monochrome plexus video.
 */
interface PageColorTheme {
  baseTint: string;
  orbPrimary: string;
  orbSecondary: string;
}

const PAGE_COLOR_THEMES: Record<string, PageColorTheme> = {
  // Route Themes
  '/': {
    baseTint: 'rgba(88, 28, 135, 0.34)',
    orbPrimary: 'rgba(139, 92, 246, 0.34)',
    orbSecondary: 'rgba(37, 99, 235, 0.30)',
  },
  '/about': {
    baseTint: 'rgba(157, 23, 77, 0.34)',
    orbPrimary: 'rgba(236, 72, 153, 0.30)',
    orbSecondary: 'rgba(99, 102, 241, 0.28)',
  },
  '/services': {
    baseTint: 'rgba(3, 105, 161, 0.36)',
    orbPrimary: 'rgba(14, 165, 233, 0.34)',
    orbSecondary: 'rgba(99, 102, 241, 0.28)',
  },
  '/support': {
    baseTint: 'rgba(4, 120, 87, 0.34)',
    orbPrimary: 'rgba(16, 185, 129, 0.32)',
    orbSecondary: 'rgba(56, 189, 248, 0.26)',
  },
  '/contact': {
    baseTint: 'rgba(15, 118, 110, 0.34)',
    orbPrimary: 'rgba(20, 184, 166, 0.32)',
    orbSecondary: 'rgba(59, 130, 246, 0.26)',
  },
  '/enquiry': {
    baseTint: 'rgba(107, 33, 168, 0.36)',
    orbPrimary: 'rgba(168, 85, 247, 0.34)',
    orbSecondary: 'rgba(59, 130, 246, 0.30)',
  },
  '/admin/login': {
    baseTint: 'rgba(51, 65, 85, 0.34)',
    orbPrimary: 'rgba(139, 92, 246, 0.26)',
    orbSecondary: 'rgba(148, 163, 184, 0.22)',
  },
  '/admin/dashboard': {
    baseTint: 'rgba(30, 58, 138, 0.34)',
    orbPrimary: 'rgba(59, 130, 246, 0.30)',
    orbSecondary: 'rgba(139, 92, 246, 0.26)',
  },

  // Home Scroll-Section Themes
  'home-hero': {
    baseTint: 'rgba(88, 28, 135, 0.36)',
    orbPrimary: 'rgba(139, 92, 246, 0.36)',
    orbSecondary: 'rgba(37, 99, 235, 0.30)',
  },
  'home-about': {
    baseTint: 'rgba(157, 23, 77, 0.34)',
    orbPrimary: 'rgba(236, 72, 153, 0.30)',
    orbSecondary: 'rgba(99, 102, 241, 0.28)',
  },
  'home-services': {
    baseTint: 'rgba(3, 105, 161, 0.36)',
    orbPrimary: 'rgba(14, 165, 233, 0.34)',
    orbSecondary: 'rgba(99, 102, 241, 0.28)',
  },
  'home-process': {
    baseTint: 'rgba(67, 56, 202, 0.36)',
    orbPrimary: 'rgba(124, 58, 237, 0.32)',
    orbSecondary: 'rgba(56, 189, 248, 0.28)',
  },
  'home-portfolio': {
    baseTint: 'rgba(4, 120, 87, 0.34)',
    orbPrimary: 'rgba(16, 185, 129, 0.32)',
    orbSecondary: 'rgba(56, 189, 248, 0.26)',
  },
  'home-cta': {
    baseTint: 'rgba(15, 118, 110, 0.36)',
    orbPrimary: 'rgba(20, 184, 166, 0.32)',
    orbSecondary: 'rgba(139, 92, 246, 0.28)',
  },
};

function getTheme(pathname: string, activeThemeKey: string | null): PageColorTheme {
  if (activeThemeKey && PAGE_COLOR_THEMES[activeThemeKey]) {
    return PAGE_COLOR_THEMES[activeThemeKey];
  }
  if (pathname.startsWith('/services/')) {
    return PAGE_COLOR_THEMES['/services'];
  }
  return PAGE_COLOR_THEMES[pathname] ?? PAGE_COLOR_THEMES['/'];
}

/**
 * Interactive mouse-tracking metallic/violet spotlight synced with the plexus background.
 */
export function CursorSpotlight() {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: globalThis.MouseEvent) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[440px] w-[440px] rounded-full bg-gradient-to-br from-white/[0.06] via-violet-500/[0.10] to-sky-400/[0.07] blur-[95px] md:block"
    />
  );
}

export function AnimatedBackground() {
  const prefersReduced = useReducedMotion();
  const { pathname } = useLocation();
  const { activeThemeKey } = useSectionTheme();
  const theme = getTheme(pathname, activeThemeKey);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [introPaused, setIntroPaused] = useState(
    () =>
      typeof document !== 'undefined' &&
      document.documentElement.dataset.introPlaying === 'true',
  );

  useEffect(() => {
    const handleIntroDone = () => {
      setIntroPaused(false);
    };
    window.addEventListener('kravenet-intro-done', handleIntroDone);
    return () => window.removeEventListener('kravenet-intro-done', handleIntroDone);
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || prefersReduced) return;
    if (introPaused) {
      vid.pause();
    } else {
      void vid.play().catch(() => undefined);
    }
  }, [introPaused, prefersReduced]);

  const pauseMotion = prefersReduced || introPaused;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950"
    >
      {/* Crisp Monochrome Geometric Plexus Video Layer */}
      {!prefersReduced && (
        <video
          ref={videoRef}
          autoPlay={!introPaused}
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-80 contrast-110"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dynamic Route & Scroll-Section Color Wash over the silver plexus mesh */}
      <motion.div
        animate={{ backgroundColor: theme.baseTint }}
        transition={{ duration: 0.75, ease: 'easeInOut' }}
        className="absolute inset-0 opacity-60"
      />
      <motion.div
        animate={{ backgroundColor: theme.orbPrimary }}
        transition={{ duration: 0.75, ease: 'easeInOut' }}
        className="absolute inset-0 opacity-35 mix-blend-color"
      />

      {/* Balanced Obsidian Vignette keeping text super readable */}
      <div className="plexus-vignette absolute inset-0" />

      {/* Top-left dynamic ambient aura */}
      <motion.div
        animate={
          pauseMotion
            ? { backgroundColor: theme.orbPrimary }
            : {
                backgroundColor: theme.orbPrimary,
                x: [0, 24, -12, 0],
                y: [0, -18, 12, 0],
              }
        }
        transition={{
          backgroundColor: { duration: 0.75, ease: 'easeInOut' },
          x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -left-28 -top-28 h-[28rem] w-[28rem] rounded-full blur-[135px]"
      />

      {/* Bottom-right dynamic ambient aura */}
      <motion.div
        animate={
          pauseMotion
            ? { backgroundColor: theme.orbSecondary }
            : {
                backgroundColor: theme.orbSecondary,
                x: [0, -24, 16, 0],
                y: [0, 20, -16, 0],
              }
        }
        transition={{
          backgroundColor: { duration: 0.75, ease: 'easeInOut' },
          x: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-[135px]"
      />
    </div>
  );
}

const TECH_STACK_ITEMS = [
  'React 19',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Python',
  'FastAPI',
  'Supabase',
  'PostgreSQL',
  'Android & iOS',
  'REST APIs',
];

export function TechMarquee() {
  const prefersReduced = useReducedMotion();
  const items = prefersReduced
    ? TECH_STACK_ITEMS
    : [...TECH_STACK_ITEMS, ...TECH_STACK_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-navy-950/75 py-4 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-navy-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-navy-950 to-transparent" />
      <div
        className={`flex w-max items-center gap-5 ${
          prefersReduced ? 'flex-wrap justify-center px-4' : 'animate-marquee'
        }`}
      >
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs font-medium text-zinc-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  badge: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <ScrollReveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-zinc-200 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
        {badge}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
