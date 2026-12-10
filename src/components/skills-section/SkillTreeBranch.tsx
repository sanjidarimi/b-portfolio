import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "framer-motion";
import type { SkillBranch } from "./skills.data";

interface SkillTreeBranchProps {
  branch: SkillBranch;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export function SkillTreeBranch({
  branch,
  isActive,
  onSelect,
}: SkillTreeBranchProps) {
  const prefersReducedMotion = useReducedMotion();
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const CategoryIcon = branch.categoryIcon;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setHighlightedIndex((prev) => (prev + 1) % branch.skills.length);
    }, 1600);

    return () => window.clearInterval(interval);
  }, [branch.skills.length, prefersReducedMotion]);

  return (
    <div className="gsap-tree-branch relative flex flex-col items-stretch pl-7 md:pl-0">
      {/* Mobile Tree Spine Arm */}
      <span
        aria-hidden="true"
        className={`absolute top-10 left-0 h-0.5 w-7 transition-colors duration-300 md:hidden ${
          isActive ? "bg-primary" : "bg-border"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-8 -left-1.25 h-3 w-3 rounded-full border-2 transition-colors duration-300 md:hidden ${
          isActive
            ? "border-primary bg-primary"
            : "border-primary/60 bg-background"
        }`}
      />

      {/* Desktop / Tablet Vertical Drop Connector */}
      <div aria-hidden="true" className="hidden flex-col items-center md:flex">
        <span
          className={`gsap-tree-drop h-8 w-0.5 origin-top transition-colors duration-300 ${
            isActive ? "bg-primary" : "bg-border"
          }`}
        />
        <span
          className={`-mt-1 mb-2.5 h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 ${
            isActive
              ? "border-primary bg-primary"
              : "border-primary/60 bg-background"
          }`}
        />
      </div>

      {/* Card Container (About-section HUD brackets + chamfered gradient border) */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(branch.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(branch.id);
          }
        }}
        aria-pressed={isActive}
        className="group relative h-full w-full cursor-pointer p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {/* Corner HUD brackets matching the About section */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 transition-colors duration-300 ${
            isActive
              ? "border-primary"
              : "border-primary/50 group-hover:border-primary"
          }`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 bottom-0 h-8 w-8 border-r-2 border-b-2 transition-colors duration-300 ${
            isActive
              ? "border-primary"
              : "border-primary/50 group-hover:border-primary"
          }`}
        />

        {/* Gradient chamfered border wrapper */}
        <div
          className={`about-chamfer-clip h-full p-[1.5px] transition-all duration-300 ${
            isActive
              ? "bg-linear-to-br from-primary via-border to-primary/40"
              : "bg-linear-to-br from-border via-border/60 to-primary/30 group-hover:from-primary/70 group-hover:via-border group-hover:to-primary/40"
          }`}
        >
          <div className="about-chamfer-clip flex h-full flex-col bg-background text-card-foreground">
            <div className="flex h-full flex-col justify-between bg-muted/40 p-6 sm:p-7">
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {branch.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {branch.subtitle}
                  </p>
                </div>

                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-300 ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background/60 text-primary group-hover:border-primary/50"
                  }`}
                >
                  <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              {/* Animated Tech Stack Grid Inside Each Card */}
              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReducedMotion ? 0 : 0.055,
                    },
                  },
                }}
                className="mt-6 flex flex-wrap gap-2.5 border-t border-border/70 pt-5"
              >
                {branch.skills.map((skill, idx) => {
                  const LeafLucide = skill.lucide;
                  const isSequentialActive =
                    !prefersReducedMotion && idx === highlightedIndex;

                  return (
                    <motion.li
                      key={skill.name}
                      variants={
                        prefersReducedMotion
                          ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                          : {
                              hidden: { opacity: 0, y: 10, scale: 0.94 },
                              visible: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                transition: { duration: 0.32, ease: "easeOut" },
                              },
                            }
                      }
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { y: -3, scale: 1.04 }
                      }
                      animate={
                        isSequentialActive
                          ? {
                              y: -2,
                              scale: 1.03,
                            }
                          : {
                              y: 0,
                              scale: 1,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 24,
                      }}
                      className={`inline-flex items-center gap-2 border px-3 py-2 text-xs font-medium transition-colors duration-300 sm:text-sm ${
                        isSequentialActive
                          ? "border-primary bg-primary/15 text-foreground shadow-sm"
                          : "border-border/80 bg-background/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {skill.iconify && (
                        <Icon
                          icon={skill.iconify}
                          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                            isSequentialActive
                              ? "scale-110 text-primary"
                              : "text-primary/80"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      {LeafLucide && (
                        <LeafLucide
                          className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                            isSequentialActive
                              ? "scale-110 text-primary"
                              : "text-primary/80"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{skill.name}</span>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
