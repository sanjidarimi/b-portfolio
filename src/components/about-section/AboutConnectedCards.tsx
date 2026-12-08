import { motion } from "framer-motion";

const PURPOSE_POINTS = [
  "Write software that solves an actual problem rather than existing as a demo.",
  "Turn rough ideas into working, maintainable tools through steady iteration.",
  "Learn by debugging my own mistakes, reading docs, and testing assumptions.",
  "Build a dependable career through consistency rather than shortcuts.",
] as const;

export function AboutConnectedCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
      className="relative p-2"
    >
      {/* Corner HUD brackets matching the profile frame */}
      <span className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-primary" />

      <span className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-2 border-b-2 border-primary" />

      {/* Gradient chamfered border wrapper */}
      <div className="about-chamfer-clip bg-linear-to-br from-primary via-border to-primary/40 p-[1.5px]">
        <div className="about-chamfer-clip bg-background text-card-foreground">
          <div className="divide-y divide-border bg-muted/40">
            {/* Introduction & Education */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Sharafat Hossain
                </h3>
                <span className="border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-primary">
                  Binoy
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                I spend most of my time working on the server side of web
                applications—designing APIs, structuring databases, and figuring
                out why things break when data or traffic grows. I enjoy
                understanding how systems behave under the hood more than
                polishing surface-level details.
              </p>

              <div className="mt-6 flex flex-col gap-1 border-l-2 border-primary/60 bg-muted/30 py-2 pr-4 pl-4">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Education
                </span>
                <p className="text-sm font-semibold text-foreground sm:text-base">
                  Diploma in Engineering
                </p>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Computer Science and Technology Student
                </p>
              </div>
            </div>

            {/* Ambition & Purpose */}
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-6 transition-colors duration-200 hover:bg-muted/25 sm:p-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  My Ambition
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Right now, my goal is to become a reliable backend engineer. I
                  want to understand system architecture, database performance,
                  and clean API design well enough to ship software that holds
                  up in production, not just in local tests.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  I prefer steady progress—picking up harder problems over time
                  and getting comfortable with how real-world systems fail and
                  recover.
                </p>
              </div>

              <div className="bg-muted/20 p-6 transition-colors duration-200 hover:bg-muted/35 sm:p-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  My Purpose
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                  {PURPOSE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
