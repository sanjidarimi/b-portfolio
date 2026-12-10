import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GitFork } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SKILL_TREE_BRANCHES } from "./skills.data";
import { SkillTreeBranch } from "./SkillTreeBranch";

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const [activeBranchId, setActiveBranchId] = useState<string>(
    SKILL_TREE_BRANCHES[0].id,
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "transform,opacity" },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
          once: true,
        },
      });

      tl.from(".gsap-skills-header", {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          ".gsap-tree-root",
          {
            scale: 0.94,
            y: 16,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.25",
        )
        .from(
          ".gsap-tree-trunk",
          {
            scaleY: 0,
            duration: 0.4,
          },
          "-=0.2",
        )
        .from(
          ".gsap-tree-bus",
          {
            scaleX: 0,
            duration: 0.45,
          },
          "-=0.15",
        )
        .from(
          ".gsap-tree-drop",
          {
            scaleY: 0,
            duration: 0.35,
            stagger: 0.08,
          },
          "-=0.2",
        )
        .from(
          ".gsap-tree-branch",
          {
            y: 22,
            opacity: 0,
            duration: 0.5,
            stagger: 0.12,
          },
          "-=0.25",
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="w-full bg-background px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-360">
        {/* Section Header */}
        <div className="gsap-skills-header mb-12 flex flex-col justify-between gap-4 border-b border-border/70 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-5xl space-y-2">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
              My_Skills
            </p>
            <h2
              id="skills-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-6xl"
            >
              Technical stack, agentic workflows, and engineering mindset.
            </h2>
          </div>
        </div>

        {/* Tree Root Node (No Personal Name) */}
        <div className="flex flex-col items-center">
          <div className="gsap-tree-root inline-flex items-center gap-3.5 rounded-2xl border border-primary/50 bg-card px-6 py-3.5 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <GitFork className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-sm font-bold tracking-wide text-foreground sm:text-base">
              My Skills & Tech Stack
            </p>
          </div>

          {/* Desktop / Tablet Vertical Trunk + Horizontal Bus */}
          <div
            aria-hidden="true"
            className="hidden w-full flex-col items-center md:flex"
          >
            <span className="gsap-tree-trunk h-8 w-0.5 origin-top bg-primary/70" />
            <div className="relative w-full max-w-[52%]">
              <span className="gsap-tree-bus block h-0.5 w-full origin-center bg-border" />
            </div>
          </div>
        </div>

        {/* Tree Branches: Mobile Left-Spine Tree / Tablet & Desktop 2x2 Connected Tree */}
        <div className="relative mt-6 border-l-2 border-border md:mt-0 md:border-l-0">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {SKILL_TREE_BRANCHES.map((branch) => (
              <SkillTreeBranch
                key={branch.id}
                branch={branch}
                isActive={branch.id === activeBranchId}
                onSelect={setActiveBranchId}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
