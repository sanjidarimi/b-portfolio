import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import type { BackendService } from "./service.data";

interface ServiceDetailPanelProps {
  service: BackendService;
}

export function ServiceDetailPanel({ service }: ServiceDetailPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const IconComponent = service.icon;

  useEffect(() => {
    const panelEl = panelRef.current;
    if (!panelEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-detail-stagger",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );

      gsap.fromTo(
        ".gsap-detail-index",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );
    }, panelRef);

    return () => {
      ctx.revert();
    };
  }, [service.id]);

  return (
    <div className="gsap-service-stage lg:sticky lg:top-24">
      <div
        ref={panelRef}
        role="tabpanel"
        id={`service-panel-${service.id}`}
        aria-labelledby={`service-tab-${service.id}`}
        className="relative p-2"
      >
        {/* Corner HUD Brackets matching About & Hero aesthetic */}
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
            <div className="relative overflow-hidden bg-muted/35 p-6 sm:p-8 lg:p-9">
              {/* Top Meta & Ghosted Index */}
              <div className="gsap-detail-stagger flex items-start justify-between gap-4 border-b border-border/80 pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center border border-primary/40 bg-primary/10 text-primary">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="pt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {service.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="gsap-detail-index select-none font-sans text-4xl font-black leading-none tracking-tighter text-primary/20 sm:text-5xl"
                >
                  {service.index}
                </span>
              </div>

              {/* Description */}
              <p className="gsap-detail-stagger mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {service.description}
              </p>

              {/* Architectural Deliverables */}
              <div className="gsap-detail-stagger mt-7 space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Core Deliverables
                </p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-primary/60 bg-background/60 py-2 pr-3 pl-3.5 text-xs leading-snug text-foreground sm:text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & Action */}
              <div className="gsap-detail-stagger mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <span>Start a project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
