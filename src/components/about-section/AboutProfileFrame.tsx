import { motion } from "framer-motion";
import heroImage from "/hero_image.jpg";

export function AboutProfileFrame() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mx-auto w-full max-w-58 lg:max-w-none"
    >
      <div className="relative p-2">
        {/* Corner HUD brackets */}
        <span className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-primary" />

        <span className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-2 border-b-2 border-primary" />

        {/* Gradient chamfered border */}
        <div className="about-chamfer-clip bg-primary/10">
          <div className="about-chamfer-clip relative flex aspect-4/4.5 w-full h-120 items-end justify-center overflow-hidden bg-muted/40 px-4 pt-6 sm:px-6 sm:pt-8">
            <img
              src={heroImage}
              alt="Sharafat Hossain (Binoy)"
              className="h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">Sharafat Hossain</span>
        <span>Backend Developer</span>
      </div>
    </motion.div>
  );
}
