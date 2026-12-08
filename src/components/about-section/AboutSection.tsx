import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AboutConnectedCards } from "./AboutConnectedCards";
import { AboutProfileFrame } from "./AboutProfileFrame";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_WORDS = [
  "A",
  "bit",
  "about",
  "who",
  "I",
  "am,",
  "what",
  "I",
  "study,",
  "and",
  "how",
  "I",
  "approach",
  "building",
  "software.",
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headerEl = headerRef.current;
    const eyebrowEl = eyebrowRef.current;
    const words = wordRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    );

    if (!sectionEl || !headerEl || words.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (eyebrowEl) {
        gsap.fromTo(
          eyebrowEl,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerEl,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.4,
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.fromTo(
        words,
        { yPercent: 85, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.045,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headerEl,
            start: "top 90%",
            end: "top 52%",
            scrub: 0.5,
            once: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="w-full bg-background px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24"
    >
      <div className="mx-auto ">
        <div ref={headerRef} className="mb-10 max-w-5xl space-y-2 sm:mb-12">
          <p
            ref={eyebrowRef}
            className="text-xs font-medium uppercase tracking-[0.2em] text-primary"
          >
            About Me
          </p>
          <h2
            id="about-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-6xl"
          >
            {HEADLINE_WORDS.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.28em] inline-block overflow-hidden align-bottom last:mr-0"
              >
                <span
                  ref={(el) => {
                    wordRefs.current[index] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-5">
            <AboutProfileFrame />
          </div>
          <div className="lg:col-span-7">
            <AboutConnectedCards />
          </div>
        </div>
      </div>
    </section>
  );
}
