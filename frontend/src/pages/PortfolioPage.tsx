import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
  TiltCard,
} from '../components/MotionPrimitives';
import { ProjectMockupPreview } from '../components/ProjectMockupPreview';
import { DEMO_PROJECTS } from '../data/kravenetData';
import type { ProjectCategory } from '../types';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Pages',
  'Software Solutions',
  'Billing Software',
  'E-Commerce',
  'Mobile Apps',
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <PageTransition>
      <section className="pb-20 pt-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Portfolio & Concepts"
            title="Explore our"
            highlight="sample blueprints"
            subtitle="Interactive concept previews demonstrating KraveNet’s engineering architecture across web, billing, e-commerce, and mobile solutions."
          />

          {/* Honest Sample / Demo Disclosure Banner */}
          <ScrollReveal className="mt-8">
            <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-5 py-4 text-sm text-amber-100">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              <p>
                <strong>Sample / Demo Showcase:</strong> These projects are
                clearly labeled demonstration concepts created to illustrate our
                capabilities and UI standards until live client case studies are
                added.
              </p>
            </div>
          </ScrollReveal>

          {/* Category Filters */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0E7490] text-white shadow-lg shadow-[#2563EB]/25'
                      : 'border border-[rgba(148,163,184,0.18)] bg-navy-900/70 text-slate-300 hover:border-[#22D3EE]/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Filtered Project Grid */}
          <motion.div
            layout
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <TiltCard className="flex h-full flex-col justify-between p-5">
                    <div>
                      <ProjectMockupPreview project={project} />

                      <div className="mt-5 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#3B82F6]/35 bg-[#0B1628] px-2.5 py-0.5 text-xs font-medium text-[#22D3EE]">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-amber-300">
                          Sample / Demo
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 text-xs text-slate-300"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-slate-800/80 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/5 bg-navy-950/90 px-2 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/enquiry"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        Request something similar
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

