import type { Project } from "@/lib/data";
import { ArrowUpRight, ChevronRight } from "./icons";

type Props = {
  project: Project;
  variant?: "featured" | "compact";
};

const statusClasses: Record<Project["status"], string> = {
  live: "dot-live",
  review: "dot-amber",
  "open-source": "",
};

export default function ProjectCard({ project, variant = "featured" }: Props) {
  if (variant === "compact") {
    return (
      <a
        href={project.links[0]?.url}
        target="_blank"
        rel="noreferrer"
        className="card block group"
      >
        <div className="card-bar">
          <span className={`dot ${statusClasses[project.status]}`} />
          <span>{project.statusLabel}</span>
          <ArrowUpRight
            size={11}
            className="ml-auto text-ink-faint group-hover:text-emerald transition-colors"
          />
        </div>
        <div className="p-5">
          <div className="font-display italic text-[24px] text-ink leading-none mb-3">
            {project.name}
          </div>
          <p className="text-[12.5px] leading-relaxed text-ink-dim mb-4">
            {project.tagline}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </a>
    );
  }

  return (
    <article className="card">
      {/* file-viewer top bar */}
      <div className="card-bar">
        <span className={`dot ${statusClasses[project.status]}`} />
        <span>{project.statusLabel}</span>
        {project.meta && (
          <>
            <span className="text-ink-ghost">·</span>
            <span>{project.meta}</span>
          </>
        )}
      </div>

      <div className="p-6 lg:p-8">
        {/* name + tagline */}
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-3">
          <h3 className="font-display italic text-[36px] sm:text-[44px] text-ink leading-none">
            {project.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10.5px] tracking-wider uppercase text-ink-faint hover:text-emerald transition-colors"
              >
                {link.label}
                <ArrowUpRight size={10} />
              </a>
            ))}
          </div>
        </div>

        <p className="max-w-prose text-[14px] leading-relaxed text-ink-dim mb-6">
          {project.tagline}
        </p>

        {/* tech stack chips */}
        <div className="flex flex-wrap gap-1.5 mb-7">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        {/* wins */}
        {project.wins.length > 0 && (
          <div>
            <div className="eyebrow mb-4">Engineering wins</div>
            <ul className="space-y-3 max-w-[68ch]">
              {project.wins.map((w, i) => (
                <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-ink-dim">
                  <ChevronRight
                    size={12}
                    className="text-emerald shrink-0 mt-1"
                  />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
