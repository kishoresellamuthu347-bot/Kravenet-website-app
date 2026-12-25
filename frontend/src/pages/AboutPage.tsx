import { Compass, Layers, Rocket, Shield, Target } from 'lucide-react';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { COMPANY_INFO, DEVELOPMENT_PROCESS } from '../data/kravenetData';
import { CTABanner } from '../sections/CTABanner';

const GOALS = [
  {
    icon: Rocket,
    title: 'Empower Startups & Creators',
    description:
      'Give early-stage founders and solo creators access to agency-grade websites, mobile apps, and software without bloated timelines.',
  },
  {
    icon: Layers,
    title: 'Digitize Local & Small Businesses',
    description:
      'Replace error-prone spreadsheets and paper bills with clean billing software, inventory tracking, and online storefronts.',
  },
  {
    icon: Shield,
    title: 'Champion Security & Maintainability',
    description:
      'Write well-structured code with strict validation, protected APIs, and scalable databases that stand the test of time.',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="pb-14 pt-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="About KraveNet"
            title="Engineering modern digital products with"
            highlight="purpose & precision"
            subtitle={COMPANY_INFO.description}
          />

          {/* Vision & Mission */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <ScrollReveal direction="up" className="min-w-0">
              <div className="glass-card gradient-border-glow h-full rounded-3xl p-7 sm:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#22D3EE]">
                  <Compass className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  To become a trusted technology partner for ambitious
                  individuals, startups, and growing businesses—transforming
                  ideas into intuitive, secure, and impactful digital software.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.08} className="min-w-0">
              <div className="glass-card gradient-border-glow h-full rounded-3xl p-7 sm:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  To deliver clean web pages, custom business software, billing
                  systems, e-commerce platforms, and Android/iOS applications
                  built on modern architectures, honest engineering, and clear
                  communication.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Goals */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Goals"
            title="What drives"
            highlight="every project"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {GOALS.map((goal, idx) => {
              const Icon = goal.icon;
              return (
                <ScrollReveal key={goal.title} delay={idx * 0.08}>
                  <div className="glass-card h-full rounded-2xl p-6 sm:p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB]/25 to-[#0E7490]/25 text-cyan-300 border border-[rgba(148,163,184,0.18)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {goal.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {goal.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Development Approach */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Development Approach"
            title="Structured from blueprint"
            highlight="to production"
            subtitle="We separate UI experience, API validation, and database security cleanly so your software stays fast and maintainable."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DEVELOPMENT_PROCESS.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.06}>
                <div className="glass-card flex gap-5 rounded-2xl p-6">
                  <span className="font-mono text-2xl font-bold gradient-text">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </PageTransition>
  );
}

