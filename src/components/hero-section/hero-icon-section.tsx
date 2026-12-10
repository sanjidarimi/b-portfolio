import { Icon } from "@iconify/react";
import { motion, useReducedMotion } from "framer-motion";

interface TechIconItem {
  name: string;
  icon: string;
}

const BACKEND_TECH_STACK: TechIconItem[] = [
  { name: "Node.js", icon: "simple-icons:nodedotjs" },
  { name: "Express.js", icon: "simple-icons:express" },
  { name: "Next.js", icon: "simple-icons:nextdotjs" },
  { name: "TypeScript", icon: "simple-icons:typescript" },
  { name: "Swagger", icon: "simple-icons:swagger" },
  { name: "PostgreSQL", icon: "simple-icons:postgresql" },
  { name: "MongoDB", icon: "simple-icons:mongodb" },
  { name: "Redis", icon: "simple-icons:redis" },
  { name: "Prisma", icon: "simple-icons:prisma" },
  { name: "Docker", icon: "simple-icons:docker" },
  { name: "AWS", icon: "simple-icons:amazonaws" },
  { name: "Vercel", icon: "simple-icons:vercel" },
  { name: "Firebase", icon: "simple-icons:firebase" },
  { name: "Git", icon: "simple-icons:git" },
  { name: "GitHub", icon: "simple-icons:github" },
];

export const HeroIconSection = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        aria-label="Backend technology stack"
        className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 lg:justify-start"
      >
        {BACKEND_TECH_STACK.map((item) => (
          <div
            key={item.name}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm sm:px-3.5 sm:text-sm"
          >
            <Icon
              icon={item.icon}
              className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label="Backend technology stack"
      className="relative mt-5 w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:mt-6"
    >
      <motion.div
        className="flex w-max items-center"
        animate={{ x: ["-50%", "0%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 28,
            ease: "linear",
          },
        }}
      >
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
          >
            {BACKEND_TECH_STACK.map((item) => (
              <div
                key={`${loopIndex}-${item.name}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/35 hover:bg-white/20 sm:px-3.5 sm:py-2 sm:text-sm"
              >
                <Icon
                  icon={item.icon}
                  className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
