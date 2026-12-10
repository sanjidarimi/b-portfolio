import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BACKEND_SERVICES } from "./service.data";
import { ServiceDetailPanel } from "./ServiceDetailPanel";
import { ServiceList } from "./ServiceList";

gsap.registerPlugin(ScrollTrigger);

export function ServiceSection() {
  const [activeServiceId, setActiveServiceId] = useState<string>(
    BACKEND_SERVICES[0].id,
  );
  const sectionRef = useRef<HTMLElement>(null);

  const activeService =
    BACKEND_SERVICES.find((service) => service.id === activeServiceId) ??
    BACKEND_SERVICES[0];

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-service-header", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".gsap-service-item", {
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".gsap-service-stage", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="w-full bg-background px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-360">
        {/* Editorial Section Header */}
        <div className="gsap-service-header mb-10 flex flex-col justify-between gap-4 border-b border-border/70 pb-8 sm:mb-14 max-w-6xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
            Backend_Services
          </p>
          <h2
            id="services-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-6xl"
          >
            Systems built for scale, clarity, and production load.
          </h2>
        </div>

        {/* Split Interactive Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-6">
            <ServiceList
              services={BACKEND_SERVICES}
              activeId={activeService.id}
              onSelect={setActiveServiceId}
            />
          </div>

          <div className="lg:col-span-6">
            <ServiceDetailPanel service={activeService} />
          </div>
        </div>
      </div>
    </section>
  );
}
