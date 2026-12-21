import { ArrowRight, Check, Quote, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
  TechMarquee,
  TiltCard,
} from '../components/MotionPrimitives';
import { useSectionTheme } from '../hooks/useSectionTheme';
import { ProjectMockupPreview } from '../components/ProjectMockupPreview';
import { ServiceCard } from '../components/ServiceCard';
import {
  COMPANY_INFO,
  DEMO_PROJECTS,
  DEMO_TESTIMONIALS,
  DEVELOPMENT_PROCESS,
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
                <div className="rounded-2xl border border-white/10 bg-navy-950/70 px-5 py-4 text-center">
                  <p className="font-display text-2xl font-bold gradient-text">5</p>
                  <p className="mt-1 text-xs text-slate-400">Core Services</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-navy-950/70 px-5 py-4 text-center">
                  <p className="font-display text-2xl font-bold gradient-text">100%</p>
                  <p className="mt-1 text-xs text-slate-400">Custom Built</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section data-bg-theme="home-services" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What We Build"
            title="Solutions engineered for"
            highlight="real-world impact"
            subtitle="Explore our five specialized IT & software development services designed to help you launch, automate, and scale."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.06}>
                <ServiceCard service={service} compact />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose KraveNet */}
      <section data-bg-theme="home-process" className="py-20">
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
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 text-cyan-300 border border-violet-500/30">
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
      <section className="py-20">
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

      {/* 6. Featured Projects (Clearly Labeled Sample / Demo) */}
      <section data-bg-theme="home-portfolio" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Sample / Demo Showcase"
            title="Featured"
            highlight="concept blueprints"
            subtitle="Representative sample projects illustrating our UI craft and full-stack capabilities. Clearly marked as demo concepts until real client case studies are published."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEMO_PROJECTS.slice(0, 3).map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.07}>
                <TiltCard className="flex h-full flex-col justify-between p-5">
                  <div>
                    <ProjectMockupPreview project={project} />
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-xs font-medium text-violet-300">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono text-amber-300">
                        Demo Concept
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-navy-950/90 px-2 py-1 font-mono text-[11px] text-slate-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-400 hover:text-white"
            >
              View All Sample Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials (Clearly Labeled Sample / Demo) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Sample / Demo Feedback"
            title="Designed for"
            highlight="client confidence"
            subtitle="Illustrative sample testimonials showing the product standards we deliver. Real client reviews will replace these demo cards as engagements go live."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {DEMO_TESTIMONIALS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.08}>
                <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-violet-400/70" />
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                        <Sparkles className="h-3 w-3" />
                        Sample Demo
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <p className="font-display text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-400">{item.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-cyan-300">
                      {item.projectType}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact CTA */}
      <div data-bg-theme="home-cta">
        <CTABanner />
      </div>
    </PageTransition>
  );
}

