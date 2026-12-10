import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dummyProjectData } from "../../data/project.data";
import { ProjectShowcaseCard } from "./ProjectShowcaseCard";

gsap.registerPlugin(ScrollTrigger);

export function ProjectSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-projects-header", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 85%",
          once: true,
        },
      });

      const stackItems = gsap.utils.toArray<HTMLElement>(
        ".gsap-project-stack-item",
      );

      stackItems.forEach((item, idx) => {
        const innerCard = item.querySelector<HTMLElement>(
          ".gsap-project-card-inner",
        );
        const nextItem = stackItems[idx + 1];

        if (!innerCard || !nextItem) return;

        gsap.to(innerCard, {
          scale: 0.94,
          opacity: 0.65,
          ease: "none",
          scrollTrigger: {
            trigger: nextItem,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="w-full bg-background container mx-auto"
    >
      <div className="mx-auto max-w-360">
        {/* Editorial Header */}
        <div className="gsap-projects-header mb-10 flex flex-col justify-between gap-4 border-b border-border/70 pb-8 sm:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-5xl space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-6xl"
            >
              A showcase of backend architectures and technical experiments.
            </h2>
          </div>
        </div>

        {/* Alternating Stacking Case Study Showcases */}
        <div className="flex flex-col gap-12 pb-8 sm:gap-16">
          {dummyProjectData.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
