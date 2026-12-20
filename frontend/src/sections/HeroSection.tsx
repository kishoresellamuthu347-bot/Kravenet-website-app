import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../data/kravenetData';

const HERO_PILLS = [
  'Web Pages',
  'Software Solutions',
  'Billing Software',
  'E-Commerce',
  'Android & iOS Apps',
];

const CYCLING_SOLUTIONS = [
  'Business Web Pages',
  'Custom Software',
  'Smart Billing Systems',
  'E-Commerce Storefronts',
  'Android & iOS Apps',
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [solutionIdx, setSolutionIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setSolutionIdx((prev) => (prev + 1) % CYCLING_SOLUTIONS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReduced ? 0 : 0.1 },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Next-Gen IT & Software Studio
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Innovate.{' '}
            <span className="gradient-text">Develop.</span>{' '}
            <span className="block sm:inline">Transform.</span>
          </motion.h1>

          {/* Animated Cycling Capability Line */}
          <motion.div
            variants={itemVariants}
            className="mt-4 flex flex-wrap items-center gap-2 text-base font-semibold text-slate-200 sm:text-lg"
          >
            <span className="text-slate-400">We craft high-impact</span>
            <span className="inline-flex min-w-[215px] items-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-display text-cyan-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={CYCLING_SOLUTIONS[solutionIdx]}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {CYCLING_SOLUTIONS[solutionIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {COMPANY_INFO.description} From sleek websites and billing tools to
            e-commerce stores and mobile applications, we turn ambitious ideas
            into reliable digital products.
          </motion.p>

          {/* Service Pills */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap gap-2"
          >
            {HERO_PILLS.map((pill) => (
              <span
                key={pill}
                className="rounded-lg border border-white/10 bg-navy-900/70 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {pill}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 transition hover:brightness-110"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900/75 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-white"
              >
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Column — Interactive Futuristic Stack Visual */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="glass-card gradient-border-glow relative rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </div>
              <span className="font-mono text-xs text-cyan-300">
                kravenet.architecture
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-violet-500/20 bg-navy-950/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                      <Code2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Modern Web & Mobile UI
                      </p>
                      <p className="text-xs text-slate-400">
                        React · TypeScript · Android & iOS
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    Responsive
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-navy-950/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Custom Software & Billing
                      </p>
                      <p className="text-xs text-slate-400">
                        Automation · Invoices · Analytics
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                    Scalable
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-500/20 bg-navy-950/80 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        Cloud Security & Privacy
                      </p>
                      <p className="text-xs text-slate-400">
                        REST APIs · Validation · PostgreSQL RLS
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                    Protected
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Mini Badge */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-gradient-to-r from-violet-600/20 to-blue-600/20 px-4 py-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <Zap className="h-4 w-4 text-cyan-400" />
                <span>Ready to launch your digital product?</span>
              </div>
              <Link
                to="/enquiry"
                className="text-xs font-semibold text-cyan-300 hover:underline"
              >
                Enquire →
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

