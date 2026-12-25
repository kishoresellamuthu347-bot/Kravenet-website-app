import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  MessageCircle,
  PhoneCall,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { COMPANY_INFO, SERVICES } from '../data/kravenetData';

export default function ServiceQuotePage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = SERVICES.find((item) => item.id === serviceId);

  if (!service) {
    return (
      <PageTransition>
        <section className="flex min-h-[70vh] items-center justify-center px-4 py-20 text-center">
          <div className="glass-card max-w-md rounded-3xl p-8">
            <h1 className="font-display text-2xl font-bold text-white">
              Service Solution Not Found
            </h1>
            <p className="mt-2 text-sm text-zinc-300">
              We couldn’t find that service blueprint. Explore all five KraveNet
              solutions below.
            </p>
            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              View All Services
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="pb-20 pt-10 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back Breadcrumb */}
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 px-3.5 py-2 text-xs font-semibold text-zinc-300 backdrop-blur-md transition hover:border-white/30 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Services
          </Link>

          {/* 1. Solution Hero & Visual Overview */}
          <div className="glass-card gradient-border-glow mt-6 overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Solution Blueprint & Quote Details
                </span>

                <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-2 text-base font-medium text-sky-300 sm:text-lg">
                  {service.shortTagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {service.detailedOverview}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Ideal For
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-sky-400" />
                      Typical Build Timeline
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {service.estimatedTimeline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-60 overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950 sm:h-72">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                    KraveNet Architecture
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. How We Build It (Step-by-Step) */}
          <div className="mt-16">
            <SectionHeader
              badge="Engineering Process"
              title="How KraveNet"
              highlight="builds this solution"
              subtitle={`Our structured 4-stage execution workflow for ${service.title}.`}
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {service.buildSteps.map((step, idx) => (
                <ScrollReveal key={step.step} delay={idx * 0.06}>
                  <div className="glass-card h-full rounded-2xl p-6">
                    <span className="font-mono text-3xl font-bold gradient-text">
                      {step.step}
                    </span>
                    <h2 className="mt-3 font-display text-lg font-bold text-white">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 3. Tools & Technologies We Use */}
          <div className="mt-16">
            <SectionHeader
              badge="Tools & Tech Stack"
              title="Tools & technologies"
              highlight="powering your build"
              subtitle="Every tool is selected for speed, security, and long-term maintainability."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {service.toolStack.map((tool, idx) => (
                <ScrollReveal key={tool.name} delay={idx * 0.06}>
                  <div className="glass-card h-full rounded-2xl p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#F8FAFC]">
                          <Wrench className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {tool.name}
                          </h3>
                          <span className="font-mono text-[11px] text-sky-300">
                            {tool.role}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {tool.purpose}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 4. Included Deliverables */}
          <ScrollReveal className="mt-14">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-sky-400" />
                <h2 className="font-display text-xl font-bold text-white">
                  What’s Included in {service.title}
                </h2>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 px-4 py-3 text-sm font-medium text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* 5. Optional Next Step (Enquiry or Direct Call/Chat) */}
          <ScrollReveal className="mt-14">
            <div className="glass-card gradient-border-glow rounded-3xl p-7 text-center sm:p-10">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Want a custom proposal for{' '}
                <span className="gradient-text">{service.title}?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
                If you’re ready to share your requirements and budget, submit a
                Project Enquiry—or reach out directly by phone, WhatsApp, or
                Gmail.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to={`/enquiry?service=${encodeURIComponent(service.enquiryValue)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 shadow-xl shadow-[#2563EB]/20"
                  >
                    Proceed to Project Enquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <a
                  href={COMPANY_INFO.telLink}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/20"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Us
                </a>

                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>

                <a
                  href={COMPANY_INFO.mailtoLink}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3B82F6]/35 bg-[#0B1628] px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition hover:bg-[#3B82F6]/20"
                >
                  <Mail className="h-4 w-4" />
                  Gmail
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
