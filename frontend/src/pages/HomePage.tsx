import { ArrowRight, Check, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
  TechMarquee,
} from '../components/MotionPrimitives';
import { useSectionTheme } from '../hooks/useSectionTheme';
import { ServiceCard } from '../components/ServiceCard';
import {
  CLIENT_COMMITMENTS,
  COMPANY_INFO,
  DEVELOPMENT_PROCESS,
  MAINTENANCE_PLANS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../data/kravenetData';
import { CTABanner } from '../sections/CTABanner';
import { HeroSection } from '../sections/HeroSection';

export default function HomePage() {
  const { setScrollTheme } = useSectionTheme();

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-bg-theme]'),
    );
    if (sections.length === 0) return;

    let lastTheme: string | null = null;

    const updateThemeFromScroll = () => {
      const focusPoint = window.innerHeight * 0.42;
      let activeKey = sections[0].dataset.bgTheme ?? 'home-hero';

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= focusPoint) {
          activeKey = section.dataset.bgTheme ?? activeKey;
        }
      }

      if (activeKey !== lastTheme) {
        lastTheme = activeKey;
        setScrollTheme(activeKey);
      }
    };

    updateThemeFromScroll();
    window.addEventListener('scroll', updateThemeFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateThemeFromScroll);
  }, [setScrollTheme]);

  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <div data-bg-theme="home-hero">
        <HeroSection />
      </div>

      {/* Continuous Tech Stack Strip */}
      <TechMarquee />

      {/* 2. Company Introduction */}
      <section data-bg-theme="home-about" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="glass-card rounded-3xl p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                  Who We Are
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  Digital craftsmanship for individuals, startups & growing businesses
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {COMPANY_INFO.description} We combine modern UI/UX aesthetics
                  with clean full-stack architecture so your website or software
                  performs smoothly from day one.
                </p>
              </div>
              <div className="mt-6 grid shrink-0 grid-cols-2 gap-4 lg:mt-0">
                <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 px-5 py-4 text-center">
                  <p className="font-display text-2xl font-bold gradient-text">5</p>
                  <p className="mt-1 text-xs text-slate-400">Core Services</p>
                </div>
                <div className="rounded-2xl border border-[rgba(148,163,184,0.18)] bg-navy-950/70 px-5 py-4 text-center">
                  <p className="font-display text-2xl font-bold gradient-text">100%</p>
                  <p className="mt-1 text-xs text-slate-400">Custom Built</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section id="services" data-bg-theme="home-services" className="scroll-mt-20 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What We Build"
            title="Solutions engineered for"
            highlight="real-world impact"
            subtitle="Explore our five specialized IT & software development services designed to help you launch, automate, and scale."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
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
                <ServiceCard service={service} compact />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose KraveNet */}
      <section data-bg-theme="home-process" className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Why Choose KraveNet"
            title="Built with discipline,"
            highlight="clarity & speed"
            subtitle="We treat every startup and business product like long-term engineering infrastructure—not a quick template."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.07}>
                <div className="glass-card h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB]/25 to-[#0E7490]/25 text-cyan-300 border border-[#3B82F6]/35">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Development Process */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="How We Work"
            title="Our 4-step"
            highlight="development process"
            subtitle="A transparent workflow from first discovery call to production deployment."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {DEVELOPMENT_PROCESS.map((phase, idx) => (
              <ScrollReveal key={phase.step} delay={idx * 0.08}>
                <div className="glass-card relative h-full rounded-2xl p-6">
                  <span className="font-mono text-3xl font-bold gradient-text">
                    {phase.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {phase.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Post-Launch Care & Maintenance */}
      <section id="support" data-bg-theme="home-portfolio" className="scroll-mt-20 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Support & Maintenance"
            title="Post-launch"
            highlight="care & scaling"
            subtitle="Every KraveNet build includes 3–4 months of complimentary launch maintenance, with flexible ongoing care and individual feature add-ons as your business grows."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {MAINTENANCE_PLANS.map((plan, idx) => {
              const isEmerald = plan.accent === 'emerald';
              return (
                <ScrollReveal key={plan.id} delay={idx * 0.08}>
                  <div
                    className={`glass-card flex h-full flex-col justify-between p-7 transition duration-300 ${
                      isEmerald
                        ? 'border-emerald-500/25 hover:border-emerald-400/50'
                        : 'border-sky-500/25 hover:border-sky-400/50'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                            isEmerald
                              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                              : 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                          }`}
                        >
                          {plan.badge}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {plan.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-white">
                        {plan.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {plan.description}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-5">
                        {plan.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isEmerald ? 'text-emerald-400' : 'text-sky-400'
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/support"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-emerald-400 hover:text-white"
            >
              Explore Support & Extra Feature Add-Ons
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Our Startup Commitments */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Promise"
            title="Built for"
            highlight="client confidence"
            subtitle="As a founder-led engineering studio, here is what we guarantee to every individual, startup, and business partner from day one."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CLIENT_COMMITMENTS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.08}>
                <div className="glass-card gradient-border-glow flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-300">
                        {item.badge}
                      </span>
                      <ShieldCheck className="h-5 w-5 text-[#22D3EE]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[rgba(148,163,184,0.18)] pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                      {item.highlight}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <div id="contact" data-bg-theme="home-cta" className="scroll-mt-20">
        <CTABanner />
      </div>
    </PageTransition>
  );
}

