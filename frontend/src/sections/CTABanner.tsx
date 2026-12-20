import { motion } from 'framer-motion';
import { ArrowRight, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/kravenetData';

export function CTABanner() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-card gradient-border-glow relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="mx-auto max-w-3xl">
              <span className="inline-block rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-zinc-200">
                Start Building Today
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Have an idea? Let’s{' '}
                <span className="gradient-text">build it together.</span>
              </h2>
              <p className="mt-4 text-base text-zinc-300 sm:text-lg">
                Submit a detailed project brief, call us directly, or connect on
                WhatsApp and Gmail.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/enquiry"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 shadow-xl shadow-violet-600/20"
                  >
                    Submit Project Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href={COMPANY_INFO.telLink}
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/20"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call Now
                  </a>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href={COMPANY_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href={COMPANY_INFO.mailtoLink}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/10 px-5 py-3.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/20"
                  >
                    <Mail className="h-4 w-4" />
                    Gmail
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
