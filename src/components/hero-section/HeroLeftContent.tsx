import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroLeftContent() {
  return (
    <div className="relative flex w-full flex-col justify-between overflow-hidden px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8 lg:w-[72%] lg:px-10 lg:pt-8 lg:pb-10">
      {/* Top-Left Branding */}
      <header className="gsap-hero-brand relative flex items-center gap-3">
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/40 bg-white/15 shadow-sm">
          <img
            src="/hero_image.png"
            alt="SHARAFAT avatar"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span className="text-base font-semibold tracking-wide text-white sm:text-lg">
          B.SHARAFAT
        </span>
      </header>

      {/* Center Display Typography: Name + Role */}
      <div className="relative my-8 flex flex-1 flex-col justify-center sm:my-10 lg:my-0">
        <div className="gsap-hero-title relative z-10 w-full select-none text-center lg:text-left">
          <h1 className="font-sans text-[clamp(4.2rem,16.5vw,12rem)] font-black uppercase leading-[0.82] tracking-[-0.04em] text-white lg:text-[clamp(5.5rem,12vw,13rem)]">
            SHARAFAT
          </h1>

          {/* Monumental Role Title: Static BACKEND + Animated DEVELOPER */}
          <div className="gsap-hero-role mt-2 flex flex-col items-center lg:mt-3 lg:items-start">
            <p className="font-sans text-[clamp(2.5rem,9.8vw,7.2rem)] font-black uppercase leading-[0.86] tracking-[-0.03em] lg:text-[clamp(3.3rem,7.2vw,7.8rem)]">
              {/* Static Solid White Text */}
              <span className="inline-block text-white">BACKEND</span>{" "}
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
                  WebkitTextStroke: "2px rgba(255, 255, 255, 0.92)",
                  backgroundImage:
                    "linear-gradient(110deg, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.88) 50%, rgba(255,255,255,0.06) 65%)",
                  backgroundSize: "220% 100%",
                }}
                className="inline-block bg-clip-text text-transparent"
              >
                DEVELOPER
              </motion.span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom-Left CTAs & Supporting Statement */}
      <div className="relative z-30 mt-4 flex flex-col gap-5 sm:mt-6 lg:max-w-md">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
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
        <div className="gsap-hero-support flex items-center gap-3 pt-1">
          <p className="max-w-67 text-xs leading-snug text-white/90">
            Building scalable backend systems and reliable digital experiences.
          </p>
        </div>
      </div>
    </div>
  );
}
