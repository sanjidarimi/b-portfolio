import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroIconSection } from "./hero-icon-section";
import profilePic from "/hero_image.jpg";
export function HeroLeftContent() {
  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden px-3.5 pt-4 pb-5 sm:px-7 sm:pt-7 sm:pb-7 lg:w-[68%] lg:px-9 lg:pt-8 lg:pb-9 xl:w-[72%] xl:px-10 xl:pb-10">
      {/* Top-Left Branding */}
      <header className="gsap-hero-brand relative flex items-center gap-2.5 sm:gap-3">
        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/40 bg-white/15 shadow-sm sm:h-9 sm:w-9">
          <img
            src={profilePic}
            alt="SHARAFAT avatar"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span className="text-sm font-semibold tracking-wide text-white sm:text-base lg:text-lg">
          SHARAFAT
        </span>
      </header>

      {/* Center Display Typography: Name + Role */}
      <div className="relative my-6 flex flex-1 flex-col justify-center sm:my-10 lg:my-0">
        <div className="gsap-hero-title relative z-10 w-full select-none text-center lg:text-left">
          <h1 className="font-sans text-[clamp(2.35rem,12.5vw,5.5rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-white sm:text-[clamp(3.6rem,13vw,8.5rem)] lg:text-[clamp(4.5rem,8.8vw,10.5rem)] xl:text-[clamp(5.5rem,9.8vw,12.5rem)]">
            SHARAFAT
          </h1>

          {/* Monumental Role Title: Static BACKEND + Animated DEVELOPER */}
          <div className="gsap-hero-role mt-2 flex flex-col items-center sm:mt-3 lg:items-start">
            <p className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 font-sans text-[clamp(1.6rem,7.2vw,3.4rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] sm:gap-x-3.5 sm:text-[clamp(2.2rem,7.5vw,5rem)] lg:justify-start lg:text-[clamp(2.5rem,5vw,6rem)] xl:text-[clamp(3.1rem,5.8vw,7.4rem)]">
              {/* Static Solid White Text */}
              <span className="inline-block text-white">BACKEND</span>
              {/* Continuously Shining & Glowing Text */}
              <motion.span
                animate={{
                  backgroundPosition: ["200% 0%", "-200% 0%"],
                  filter: [
                    "drop-shadow(0 0 8px rgba(255,255,255,0.2))",
                    "drop-shadow(0 0 22px rgba(255,255,255,0.65))",
                    "drop-shadow(0 0 8px rgba(255,255,255,0.2))",
                  ],
                }}
                transition={{
                  backgroundPosition: {
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  filter: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.88) 50%, rgba(255,255,255,0.06) 65%)",
                  backgroundSize: "220% 100%",
                }}
                className="inline-block bg-clip-text text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.92)] sm:[-webkit-text-stroke:1.5px_rgba(255,255,255,0.92)] lg:[-webkit-text-stroke:2px_rgba(255,255,255,0.92)]"
              >
                DEVELOPER
              </motion.span>
            </p>
          </div>

          {/* Tech Stack Marquee */}
          <HeroIconSection />
        </div>
      </div>

      {/* Bottom-Left CTAs & Supporting Statement */}
      <div className="relative z-30 mt-2 flex flex-col items-center gap-4 text-center sm:mt-4 sm:gap-5 lg:max-w-md lg:items-start lg:text-left">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:justify-start">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="gsap-hero-cta group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-sm font-semibold text-neutral-900 shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>View My Projects</span>
            <span className="bg-hero-accent flex h-8 w-8 items-center justify-center rounded-full text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ x: 2 }}
            transition={{ duration: 0.2 }}
            className="gsap-hero-cta text-sm font-medium text-white underline decoration-white/70 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get In Touch
          </motion.a>
        </div>

        {/* Supporting Statement */}
        <div className="gsap-hero-support flex items-center justify-center gap-3 pt-1 lg:justify-start">
          <p className="max-w-72 text-xs leading-relaxed text-white/90 sm:text-sm lg:max-w-67 lg:text-xs">
            Building scalable backend systems and reliable digital experiences.
          </p>
        </div>
      </div>
    </div>
  );
}
