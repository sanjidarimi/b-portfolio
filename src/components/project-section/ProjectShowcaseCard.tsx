import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../../types/project.types";

interface ProjectShowcaseCardProps {
  project: Project;
  index: number;
}

export function ProjectShowcaseCard({
  project,
  index,
}: ProjectShowcaseCardProps) {
  const formattedIndex = String(index + 1).padStart(2, "0");
  const isReversed = index % 2 === 1;

  return (
    <div
      style={{ top: `calc(5.25rem + ${index * 1.15}rem)` }}
      className="gsap-project-stack-item sticky"
    >
      <article className="gsap-project-card-inner group relative bg-background p-2">
      {/* Corner HUD Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-9 w-9 border-t-2 border-l-2 border-primary/70 transition-colors duration-300 group-hover:border-primary"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-9 w-9 border-r-2 border-b-2 border-primary/70 transition-colors duration-300 group-hover:border-primary"
      />

      {/* Chamfered Gradient Border Wrapper */}
      <div className="about-chamfer-clip bg-linear-to-br from-primary/60 via-border to-primary/30 p-[1.5px] transition-all duration-300 group-hover:from-primary group-hover:to-primary/50">
        <div className="about-chamfer-clip bg-background text-card-foreground">
          <div className="grid grid-cols-1 items-stretch bg-muted/35 lg:grid-cols-12">
            {/* Visual Media Pane */}
            <div
              className={`relative overflow-hidden border-b border-border/70 lg:col-span-6 lg:border-b-0 ${
                isReversed
                  ? "lg:order-2 lg:border-l lg:border-border/70"
                  : "lg:order-1 lg:border-r lg:border-border/70"
              }`}
            >
              <div className="relative aspect-[16/10] h-full min-h-[220px] w-full overflow-hidden bg-muted sm:min-h-[280px]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/85 via-background/20 to-transparent"
                />

                {/* Top-Left Case Study Tag */}
                <div className="absolute top-4 left-4 flex items-center gap-2 border border-primary/40 bg-background/85 px-3 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                    Case // {formattedIndex}
                  </span>
                </div>

                {/* Bottom-Right Ghosted Index */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-3 select-none font-sans text-4xl font-black leading-none tracking-tighter text-foreground/20 sm:text-5xl"
                >
                  {formattedIndex}
                </span>
              </div>
            </div>

            {/* Details & Specs Pane */}
            <div
              className={`flex flex-col justify-between p-5 sm:p-7 lg:col-span-6 lg:p-8 ${
                isReversed ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    System Architecture
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.technologies.length} modules
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-[1.65rem]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {project.description}
                </p>

                {/* Key Highlights */}
                {project.features.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {project.features.slice(0, 2).map((feature) => (
                      <li
                        key={feature}
                        className="border-l-2 border-primary/60 bg-background/60 py-1.5 pr-3 pl-3 text-xs leading-snug text-foreground/90 sm:text-sm"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={project.backendRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Backend Repo</span>
                  </a>

                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Docs</span>
                    </a>
                  )}
                </div>

                <Link
                  to={`/project/${project.id}`}
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                >
                  <span>Inspect Details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      </article>
    </div>
  );
}
