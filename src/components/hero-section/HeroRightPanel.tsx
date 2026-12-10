import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const PANEL_NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

// TODO: Replace with actual CV file path in public/ when available
const CV_PLACEHOLDER_PATH = "/cv-placeholder.pdf";

export function HeroRightPanel() {
  return (
    <aside
      aria-label="Profile and Resume"
      className="gsap-hero-panel relative z-30 flex w-full flex-col justify-between gap-5 rounded-[18px] border border-border/70 bg-card/95 p-4 text-card-foreground shadow-xl backdrop-blur-md sm:gap-6 sm:rounded-[20px] sm:p-6 lg:w-[32%] lg:p-6 xl:w-[28%] xl:gap-8 xl:p-7"
    >
      {/* Top Minimal Horizontal Navigation */}
      <nav
        aria-label="Hero section navigation"
        className="gsap-panel-item flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-border pb-3.5 sm:gap-x-4 sm:pb-4"
      >
        {PANEL_NAV_ITEMS.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            className="group relative py-1 text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-card-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
            initial="rest"
            whileHover="hover"
            whileFocus="hover"
          >
            <span>{item.label}</span>
            <motion.span
              aria-hidden="true"
              variants={{
                rest: { scaleX: 0 },
                hover: { scaleX: 1 },
              }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="bg-hero-accent absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full"
            />
          </motion.a>
        ))}
      </nav>

      {/* Tablet 2-Column / Desktop Stacked Body */}
      <div className="flex flex-1 flex-col justify-between gap-6 md:grid md:grid-cols-2 md:items-center md:gap-8 lg:flex lg:flex-col lg:items-stretch lg:gap-6">
        {/* Introduction */}
        <div className="gsap-panel-item py-1 lg:my-auto lg:py-2">
          <p className="text-base font-medium leading-relaxed text-card-foreground sm:text-lg lg:text-[1.12rem] lg:leading-[1.55] xl:text-[1.22rem]">
            Hi, I&apos;m{" "}
            <span className="text-hero-accent font-semibold uppercase">
              Sharafat Hassain Binoy
            </span>
            . I build{" "}
            <span className="text-hero-accent font-semibold">scalable</span>,{" "}
            <span className="text-hero-accent font-semibold">reliable</span> and{" "}
            <span className="text-hero-accent font-semibold">
              high-performance
            </span>{" "}
            backend systems for modern applications.
          </p>
        </div>

        {/* Bottom Resume Card & Availability */}
        <div className="gsap-panel-item flex flex-col gap-3.5 sm:gap-4">
          <div className="relative p-2">
            {/* Corner HUD brackets matching the About connected cards */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-primary"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-8 w-8 border-r-2 border-b-2 border-primary"
            />

            {/* Gradient chamfered border wrapper */}
            <div className="about-chamfer-clip bg-linear-to-br from-primary via-border to-primary/40 p-[1.5px]">
              <div className="about-chamfer-clip bg-background text-card-foreground">
                <div className="bg-muted/40 p-4 transition-colors sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    RÉSUMÉ
                  </p>
                  <div className="mt-2">
                    <h2 className="text-base font-bold tracking-tight text-card-foreground sm:text-lg">
                      MD.SHARAFAT HASSAIN BINOY
                    </h2>
                    <p className="text-hero-accent text-xs font-medium sm:text-sm">
                      Backend Developer
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Building robust APIs, scalable architectures and efficient
                    server-side applications.
                  </p>

                  <motion.a
                    href={CV_PLACEHOLDER_PATH}
                    download="SHARAFAT_Backend_Developer_CV.pdf"
                    title="CV placeholder — replace with actual CV PDF in public/"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="group mt-5 flex w-full items-center justify-between rounded-full bg-foreground py-2 pr-2 pl-5 text-sm font-semibold text-background shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>Download CV</span>
                    <span className="bg-hero-accent flex h-8 w-8 items-center justify-center rounded-full text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </motion.a>
                </div>
              </div>
            </div>
          </div>

          {/* Availability Indicator */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <span
              aria-hidden="true"
              className="bg-hero-accent h-2 w-2 rounded-full motion-safe:animate-pulse"
            />
            <span className="text-hero-accent text-[11px] font-bold uppercase tracking-[0.18em] sm:text-xs">
              AVAILABLE FOR WORK
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
