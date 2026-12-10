import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Terminal,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { dummyProjectData } from "../../data/project.data";

export function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const projectIndex = dummyProjectData.findIndex((p) => p.id === projectId);
  const project =
    projectIndex >= 0 ? dummyProjectData[projectIndex] : undefined;
  const nextProject =
    dummyProjectData.length > 1 && projectIndex >= 0
      ? dummyProjectData[(projectIndex + 1) % dummyProjectData.length]
      : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [projectId]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || !project) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-pd-left", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".gsap-pd-right", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [project]);

  if (!project) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background px-4 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-destructive">
          404 // Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Project architecture not found
        </h1>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const formattedIndex = String(projectIndex + 1).padStart(2, "0");

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-background px-4 pt-24 pb-20 text-foreground sm:px-8 sm:pt-28 lg:px-16"
    >
      <div className="mx-auto max-w-360">
        {/* Top Navigation Bar */}
        <div className="gsap-pd-left mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5 sm:mb-10">
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary sm:text-sm"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-2 border border-primary/40 bg-primary/10 px-3 py-1">
            <Terminal className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Case // {formattedIndex}
            </span>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN: Architecture Narrative */}
          <div className="space-y-8 lg:col-span-7">
            <div className="gsap-pd-left space-y-3">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
                System_Architecture
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>
            </div>

            {/* Overview */}
            <div className="gsap-pd-left border-l-2 border-primary/60 py-1 pl-4 sm:pl-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Overview
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Key Architectural Features */}
            <div className="gsap-pd-left space-y-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
                Key Architectural Highlights
              </h2>
              <ul className="grid grid-cols-1 gap-3">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3.5 border border-border/70 border-l-2 border-l-primary bg-card/70 p-4"
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {feature}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Impact & Engineering Vision */}
            <div className="gsap-pd-left rounded-xl border border-primary/40 bg-muted/35 p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Impact &amp; Engineering Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.impactAndVision}
              </p>
            </div>

            {/* Next Case Study Link */}
            {nextProject && (
              <div className="gsap-pd-left border-t border-border/70 pt-6">
                <Link
                  to={`/project/${nextProject.id}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 sm:p-5"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      Next Case Study
                    </span>
                    <p className="mt-0.5 truncate text-base font-semibold text-foreground transition-colors group-hover:text-primary sm:text-lg">
                      {nextProject.title}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Chamfered Blueprint & Links */}
          <aside className="gsap-pd-right lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative p-2">
              {/* Corner HUD Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-primary"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-2 border-b-2 border-primary"
              />

              {/* Chamfered Gradient Border Wrapper */}
              <div className="about-chamfer-clip bg-linear-to-br from-primary via-border to-primary/40 p-[1.5px]">
                <div className="about-chamfer-clip bg-background text-card-foreground">
                  <div className="bg-muted/35">
                    {/* Preview Image */}
                    <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-muted">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/85 via-background/15 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 bottom-3 select-none font-sans text-4xl font-black leading-none tracking-tighter text-foreground/20"
                      >
                        {formattedIndex}
                      </span>
                    </div>

                    {/* Core Stack Blueprint */}
                    <div className="border-b border-border/70 p-5 sm:p-6">
                      <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Core Stack Blueprint
                      </h2>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-border bg-background/75 px-3 py-1.5 font-mono text-xs text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-col gap-3 p-5 sm:p-6">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <ExternalLink
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Live Environment</span>
                        </a>
                      )}

                      <div
                        className={`grid grid-cols-1 gap-3 ${
                          project.frontendRepo ? "sm:grid-cols-2" : ""
                        }`}
                      >
                        <a
                          href={project.backendRepo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 border border-border bg-background/70 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                        >
                          <GitBranch
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Backend Repo</span>
                        </a>

                        {project.frontendRepo && (
                          <a
                            href={project.frontendRepo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 border border-border bg-background/70 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                          >
                            <GitBranch
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Frontend Repo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
