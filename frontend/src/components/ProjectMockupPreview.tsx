import type { PortfolioProject } from '../types';

interface ProjectMockupPreviewProps {
  project: PortfolioProject;
}

/**
 * Renders a crisp, custom UI-frame mockup inside portfolio cards so every demo
 * project has a high-resolution, responsive visual preview without external image dependencies.
 */
export function ProjectMockupPreview({ project }: ProjectMockupPreviewProps) {
  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${project.accentColor} p-4`}
    >
      {/* Top browser/device bar */}
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-navy-950/80 px-3 py-1.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-cyan-300">
          {project.mockupLabel}
        </span>
      </div>

      {/* Abstract interactive dashboard skeleton */}
      <div className="mt-3 grid grid-cols-12 gap-2.5">
        <div className="col-span-4 space-y-2 rounded-lg border border-white/10 bg-navy-950/65 p-2.5">
          <div className="h-2 w-14 rounded bg-violet-400/60" />
          <div className="h-6 rounded bg-white/5" />
          <div className="h-2 w-10 rounded bg-slate-600/60" />
          <div className="h-2 w-12 rounded bg-slate-700/60" />
        </div>
        <div className="col-span-8 space-y-2 rounded-lg border border-white/10 bg-navy-950/65 p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded bg-cyan-400/60" />
            <div className="h-4 w-12 rounded-full bg-violet-500/30" />
          </div>
          <div className="flex items-end gap-1.5 pt-2">
            <div className="h-8 w-full rounded-t bg-violet-500/40" />
            <div className="h-12 w-full rounded-t bg-blue-500/50" />
            <div className="h-6 w-full rounded-t bg-cyan-400/40" />
            <div className="h-14 w-full rounded-t bg-gradient-to-t from-violet-500/60 to-cyan-400/70" />
            <div className="h-10 w-full rounded-t bg-blue-500/45" />
          </div>
        </div>
      </div>

      <span className="absolute bottom-2.5 right-3 rounded-md border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200">
        Sample Showcase
      </span>
    </div>
  );
}

