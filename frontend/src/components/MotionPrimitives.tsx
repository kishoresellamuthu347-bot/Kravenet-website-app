import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect } from 'react';
import type { MouseEvent, ReactNode } from 'react';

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
    left: { x: 28, y: 0 },
    right: { x: -28, y: 0 },
    none: { x: 0, y: 0 },
  };

  const initialOffset = prefersReduced ? { x: 0, y: 0 } : offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), springConfig);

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
      style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className={`glass-card gradient-border-glow rounded-2xl transition-shadow duration-300 hover:shadow-xl hover:shadow-violet-500/20 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive mouse-tracking purple/blue spotlight glow across the viewport.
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
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[400px] w-[400px] rounded-full bg-gradient-to-br from-violet-600/15 via-blue-500/10 to-cyan-400/10 blur-[90px] md:block"
    />
  );
}

export function AnimatedBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950"
    >
      {/* Background Video Layer */}
      {!prefersReduced && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Light Navy Gradient Tint so video stays crisp while text remains readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-navy-950/35 to-navy-950/65" />

      {/* Subtle geometric grid */}
      <div className="cyber-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      {/* Top-left purple orb */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 30, -15, 0], y: [0, -25, 15, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-violet-600/10 blur-[130px]"
      />

      {/* Mid-right electric blue orb */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -35, 20, 0], y: [0, 30, -20, 0], scale: [1, 0.94, 1.08, 1] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-blue-600/10 blur-[130px]"
      />

      {/* Bottom cyan glow */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 20, -20, 0], y: [0, -20, 10, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 left-1/3 h-[22rem] w-[22rem] rounded-full bg-cyan-500/10 blur-[120px]"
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
    <div className="relative overflow-hidden border-y border-white/10 bg-navy-950/60 py-4 backdrop-blur-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-navy-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-navy-950 to-transparent" />
      <div
        className={`flex w-max items-center gap-6 ${
          prefersReduced ? 'flex-wrap justify-center px-4' : 'animate-marquee'
        }`}
      >
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy-900/75 px-4 py-1.5 font-mono text-xs font-medium text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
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
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {badge}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
