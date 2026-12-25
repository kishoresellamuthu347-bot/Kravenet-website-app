import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/kravenetData';
import type { ServiceItem } from '../types';

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);

  function handleSelectService(service: ServiceItem) {
    setSelectedService(service);
    const el = document.getElementById('service-details-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  return (
    <PageTransition>
      <section className="pb-16 pt-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Services"
            title="Full-spectrum digital"
            highlight="engineering services"
            subtitle="Choose any service below to inspect deliverables and technologies, or click Get a Quote to pre-fill your Project Enquiry."
          />

          {/* 5 Service Cards (3 on top row, 2 full-width-aligned on bottom row) */}
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((service, idx) => (
              <ScrollReveal
                key={service.id}
                delay={idx * 0.06}
                className={
                  idx < 3
                    ? 'lg:col-span-2'
                    : idx === 4
                      ? 'md:col-span-2 lg:col-span-3'
                      : 'lg:col-span-3'
                }
              >
                <div id={service.id} className="h-full scroll-mt-24">
                  <ServiceCard
                    service={service}
                    onSelectDetails={handleSelectService}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Service Details Section */}
      <section id="service-details-panel" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card gradient-border-glow rounded-3xl p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(148,163,184,0.18)] pb-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
                    <Layers className="h-3.5 w-3.5" />
                    Service Deep-Dive
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    Explore Deliverables & Tech Stack
                  </h2>
                </div>

                {/* Service Switcher Tabs */}
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((item) => {
                    const active = item.id === selectedService.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedService(item)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'bg-gradient-to-r from-[#2563EB] to-[#0E7490] text-white shadow-lg shadow-[#2563EB]/20'
                            : 'border border-[rgba(148,163,184,0.18)] bg-navy-950/70 text-slate-300 hover:border-[#22D3EE]/50 hover:text-white'
                        }`}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 grid gap-8 lg:grid-cols-12"
                >
                  <div className="space-y-5 lg:col-span-7">
                    <div className="relative h-56 overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950 sm:h-64">
                      <img
                        src={selectedService.image}
                        alt={selectedService.imageAlt}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-full border border-white/20 bg-black/65 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-md">
                        {selectedService.title}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {selectedService.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-sky-300">
                        {selectedService.shortTagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {selectedService.detailedOverview}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/80 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Ideal For
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {selectedService.idealFor}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 lg:col-span-5">
                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-5">
                      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                        Included Capabilities
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {selectedService.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 p-5">
                      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                        Core Technologies
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedService.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0B1628] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                          >
                            <Sparkles className="h-3 w-3 text-cyan-300" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/services/${selectedService.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#2563EB]/25 transition hover:brightness-110"
                    >
                      View Solution & Quote Details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}

