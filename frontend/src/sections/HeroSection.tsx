import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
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

const TRUST_HIGHLIGHTS = [
  'Clean Full-Stack Architecture',
  'Mobile-First & Responsive',
  'Security-First Engineering',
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

  function scrollToOverview() {
    const el = document.getElementById('hero-overview');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }

  return (
    <>
      {/* 1. Monumental Company Name Opening + Scroll Down Button */}
      <section className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-5xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B1628]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
            Technology & Software Development Studio
          </span>

          {/* Official KraveNet Logo Mark */}
          <motion.div
            data-intro-logo
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto mt-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-[#050d21] shadow-2xl shadow-blue-500/20 sm:h-28 sm:w-28"
          >
            <img
              src="/images/kravenet-logo.jpg"
              alt="KraveNet Official Logo"
              className="h-full w-full object-contain"
            />
          </motion.div>

          {/* Giant Company Name in Syne Display Font */}
          <h1
            data-intro-title
            className="mt-5 font-brand text-5xl font-extrabold leading-none tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[6.25rem]"
          >
            Krave<span className="gradient-text">Net</span>
          </h1>

          <p
            data-intro-tagline
            className="mt-5 font-display text-lg font-medium tracking-[0.28em] text-zinc-300 uppercase sm:text-2xl"
          >
            Innovate · Develop · Transform
          </p>

          {/* Animated Cycling Capability Pill */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-sm font-semibold text-zinc-200 sm:text-base">
            <span className="text-zinc-400">Building next-gen</span>
            <span className="inline-flex min-w-[225px] items-center justify-center rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-1.5 font-display text-white backdrop-blur-md">
              <span className="mr-2 h-2 w-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]" />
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
          </div>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 shadow-xl shadow-[#2563EB]/25 transition hover:brightness-110"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#0B1628]/90 px-7 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition hover:border-white/40 hover:bg-white/10"
              >
                Explore Services
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Scroll Down Button */}
        <motion.button
          type="button"
          onClick={scrollToOverview}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="group mt-14 inline-flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 transition hover:text-white focus:outline-none"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0B1628]/90 backdrop-blur-md transition group-hover:border-[#22D3EE] group-hover:shadow-lg group-hover:shadow-[#22D3EE]/25"
          >
            <ArrowDown className="h-4 w-4 text-sky-300" />
          </motion.span>
        </motion.button>
      </section>

      {/* 2. Below-the-Fold Executive Overview + Architecture Console */}
      <section
        id="hero-overview"
        className="relative scroll-mt-20 overflow-hidden pb-20 pt-10 sm:pb-24 sm:pt-14"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#0B1628] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#F8FAFC]">
              Engineering Digital Growth
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Software crafted to{' '}
              <span className="gradient-text">scale your vision</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {COMPANY_INFO.description} We combine modern UI/UX aesthetics with
              fast backends and strict data security so individuals, startups,
              and businesses launch with confidence.
            </p>

            {/* Service Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/80 px-3 py-1 text-xs font-medium text-zinc-300 backdrop-blur-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Trust Highlights */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[rgba(148,163,184,0.18)] pt-5 text-xs text-zinc-400">
              {TRUST_HIGHLIGHTS.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column — Plexus-Harmonized Architecture Console */}
          <div className="relative lg:col-span-5">
            <div className="glass-card gradient-border-glow relative rounded-3xl p-6 sm:p-7">
              <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />

              <div className="flex items-center justify-between border-b border-[rgba(148,163,184,0.18)] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  kravenet.core
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 p-4 transition hover:border-white/20">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.18)] bg-white/[0.06] text-zinc-100">
                        <Code2 className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Modern Web & Mobile UI
                        </p>
                        <p className="text-xs text-zinc-400">
                          React · TypeScript · Android & iOS
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[rgba(148,163,184,0.18)] bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                      Responsive
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 p-4 transition hover:border-white/20">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#3B82F6]/15 text-[#22D3EE]">
                        <Layers className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Custom Software & Billing
                        </p>
                        <p className="text-xs text-zinc-400">
                          Automation · Invoices · Analytics
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#F8FAFC]">
                      Scalable
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 p-4 transition hover:border-white/20">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/15 text-sky-300">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Cloud Security & Privacy
                        </p>
                        <p className="text-xs text-zinc-400">
                          REST APIs · Validation · PostgreSQL RLS
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-200">
                      Protected
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-5 flex items-center justify-between rounded-xl border border-[rgba(148,163,184,0.18)] bg-gradient-to-r from-[#0B1628] via-[#3B82F6]/10 to-[#22D3EE]/10 px-4 py-3"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                  <Zap className="h-4 w-4 text-sky-400" />
                  <span>Ready to launch your digital product?</span>
                </div>
                <Link
                  to="/enquiry"
                  className="text-xs font-semibold text-white hover:text-sky-300 hover:underline"
                >
                  Enquire →
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
