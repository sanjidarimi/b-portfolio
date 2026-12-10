import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ContactFormCard } from "./ContactFormCard";
import { ContactInfoPanel } from "./ContactInfoPanel";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-contact-left", {
        x: -24,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".gsap-contact-right", {
        x: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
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
      aria-labelledby="contact-heading"
      className="w-full overflow-hidden bg-background px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-360 grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-5">
          <ContactInfoPanel />
        </div>
        <div className="lg:col-span-7">
          <ContactFormCard />
        </div>
      </div>
    </section>
  );
}
