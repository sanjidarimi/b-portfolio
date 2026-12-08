import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeroLeftContent } from "./HeroLeftContent";
import { HeroRightPanel } from "./HeroRightPanel";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "transform,opacity" },
      });

      tl.from(".gsap-hero-container", {
        opacity: 0,
        scale: 0.985,
        duration: 0.5,
      }).from(
        ".gsap-hero-title",
        {
          y: 44,
          opacity: 0,
          duration: 0.7,
        },
        "-=0.25",
      );

      if (root.querySelector(".gsap-hero-image")) {
        tl.from(
          ".gsap-hero-image",
          {
            scale: 0.92,
            opacity: 0,
            duration: 0.75,
          },
          "-=0.45",
        );
      }

      tl.from(
          ".gsap-hero-brand",
          {
            y: -10,
            opacity: 0,
            duration: 0.45,
          },
          "-=0.5",
        )
        .from(
          ".gsap-hero-role",
          {
            y: 16,
            opacity: 0,
            duration: 0.45,
          },
          "-=0.4",
        )
        .from(
          ".gsap-hero-cta",
          {
            y: 18,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
          },
          "-=0.3",
        )
        .from(
          ".gsap-hero-support",
          {
            opacity: 0,
            duration: 0.5,
          },
          "-=0.25",
        )
        .from(
          ".gsap-hero-panel",
          {
            x: 32,
            opacity: 0,
            duration: 0.6,
          },
          0.25,
        )
        .from(
          ".gsap-panel-item",
          {
            y: 14,
            opacity: 0,
            duration: 0.4,
            stagger: 0.09,
          },
          0.45,
        );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      aria-label="Hero"
      className="relative flex min-h-screen w-full items-stretch overflow-x-hidden p-2 sm:p-4 lg:p-5"
    >
      <div className="gsap-hero-container bg-hero-surface border-hero-primary shadow-hero-soft relative mx-auto flex w-full max-w-360 flex-col gap-3 overflow-hidden rounded-[20px] border p-2.5 sm:gap-4 sm:rounded-[24px] sm:p-3.5 lg:flex-row lg:gap-4 lg:p-4">
        <div
          aria-hidden="true"
          className="bg-hero-pattern pointer-events-none absolute inset-0 opacity-60"
        />
        <HeroLeftContent />
        <HeroRightPanel />
      </div>
    </section>
  );
}
