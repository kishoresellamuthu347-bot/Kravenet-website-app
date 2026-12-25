import type { PortfolioProject } from '../types';

interface ProjectMockupPreviewProps {
  project: PortfolioProject;
}

/**
 * Renders a crisp UI showcase image inside a sleek browser/device frame
 * with a clear Sample Showcase label.
 */
export function ProjectMockupPreview({ project }: ProjectMockupPreviewProps) {
  return (
    <div
      className={`group relative h-52 w-full overflow-hidden rounded-xl border border-[rgba(148,163,184,0.18)] bg-gradient-to-br ${project.accentColor}`}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Subtle gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-navy-950/55" />

      {/* Top browser/device bar */}
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between rounded-lg border border-[rgba(148,163,184,0.18)] bg-black/70 px-3 py-1.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/85" />
          <span className="h-2 w-2 rounded-full bg-amber-400/85" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/85" />
        </div>
        <span className="font-mono text-[10px] tracking-wider text-zinc-200">
          {project.mockupLabel}
        </span>
      </div>

      <span className="absolute bottom-3 right-3 rounded-md border border-amber-400/45 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md">
        Sample Showcase
      </span>
    </div>
  );
}
