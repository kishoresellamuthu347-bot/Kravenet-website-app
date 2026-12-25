import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  PhoneCall,
  PlusCircle,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import {
  COMPANY_INFO,
  EXTRA_FEATURE_ADDONS,
  MAINTENANCE_PLANS,
} from '../data/kravenetData';

export default function SupportPage() {
  return (
    <PageTransition>
      <section className="pb-20 pt-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Support & Maintenance"
            title="Clear post-launch care &"
            highlight="transparent add-ons"
            subtitle="Every KraveNet project includes 3–4 months of complimentary maintenance, flexible ongoing support afterward, and individual pricing if you ever want extra features."
          />

          {/* 1. First Two Core Blocks: 3-4 Months Free + Extended Paid Maintenance */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {MAINTENANCE_PLANS.map((plan, idx) => {
              const isFree = plan.accent === 'emerald';
              return (
                <ScrollReveal key={plan.id} delay={idx * 0.08} className="min-w-0">
                  <div
                    className={`glass-card gradient-border-glow flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9 ${
                      isFree
                        ? 'border-emerald-400/25 bg-gradient-to-br from-emerald-600/10 via-black/60 to-black/80'
                        : 'border-sky-400/25 bg-gradient-to-br from-sky-600/10 via-black/60 to-black/80'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                          isFree
                            ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                            : 'border-sky-400/35 bg-sky-500/15 text-sky-200'
                        }`}
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {plan.badge}
                      </span>

                      <h2 className="mt-5 font-display text-2xl font-bold text-white">
                        {plan.title}
                      </h2>
                      <p
                        className={`mt-1 text-xs font-semibold uppercase tracking-wider ${
                          isFree ? 'text-emerald-300' : 'text-sky-300'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {plan.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {plan.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-zinc-200"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFree ? 'text-emerald-400' : 'text-sky-400'
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-[rgba(148,163,184,0.18)] pt-5">
                      <Link
                        to="/enquiry"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-sky-300"
                      >
                        Discuss Your Project & Support Plan
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 2. Individual Extra Feature Add-Ons */}
          <ScrollReveal className="mt-12">
            <div className="glass-card gradient-border-glow rounded-3xl p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(148,163,184,0.18)] pb-6">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
                    <PlusCircle className="h-3.5 w-3.5" />
                    Individual Add-On Pricing
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    Need Extra Features? Pay Individually, Upfront
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    If you want to add new capabilities beyond your original
                    project scope, each extra feature is quoted individually with
                    a clear upfront amount before we build—no hidden bundles.
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#F8FAFC]">
                  <Wrench className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {EXTRA_FEATURE_ADDONS.map((addon) => (
                  <div
                    key={addon}
                    className="flex items-center gap-3 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 px-4 py-3.5 text-sm font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{addon}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,163,184,0.18)] pt-6">
                <p className="text-xs text-zinc-400">
                  Want a clear quote for a new project or extra feature?
                </p>

                <div className="flex flex-wrap gap-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/enquiry"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      Submit Project Enquiry
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </motion.div>

                  <a
                    href={COMPANY_INFO.telLink}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/20"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    Call
                  </a>

                  <a
                    href={COMPANY_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>

                  <a
                    href={COMPANY_INFO.mailtoLink}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B82F6]/30 bg-[#0B1628] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#3B82F6]/20"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Gmail
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
