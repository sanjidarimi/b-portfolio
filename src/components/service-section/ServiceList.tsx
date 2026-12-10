import { ArrowUpRight } from "lucide-react";
import type { BackendService } from "./service.data";

interface ServiceListProps {
  services: BackendService[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function ServiceList({
  services,
  activeId,
  onSelect,
}: ServiceListProps) {
  return (
    <div
      role="tablist"
      aria-label="Backend services"
      className="flex flex-col divide-y divide-border/50 border-y border-border/50"
    >
      {services.map((service) => {
        const isActive = service.id === activeId;

        return (
          <button
            key={service.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`service-panel-${service.id}`}
            id={`service-tab-${service.id}`}
            onClick={() => onSelect(service.id)}
            className="gsap-service-item group relative flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:py-6"
          >
            {/* Active Left Accent Line */}
            <span
              aria-hidden="true"
              className={`absolute top-3 bottom-3 left-0 w-0.5 bg-primary transition-all duration-300 ${
                isActive ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
              }`}
            />

            <div
              className={`flex min-w-0 items-baseline gap-4 transition-transform duration-300 sm:gap-6 ${
                isActive
                  ? "translate-x-3 sm:translate-x-4"
                  : "group-hover:translate-x-2"
              }`}
            >
              <span
                className={`font-mono text-xs font-semibold tracking-widest transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground/60 group-hover:text-primary/80"
                }`}
              >
                {service.index}
              </span>

              <h3
                className={`text-xl font-bold tracking-tight transition-colors duration-300 sm:text-2xl lg:text-[1.75rem] xl:text-3xl ${
                  isActive
                    ? "text-foreground"
                    : "text-foreground/35 group-hover:text-foreground/80"
                }`}
              >
                {service.title}
              </h3>
            </div>

            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-10 sm:w-10 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground rotate-0"
                  : "border-border/60 text-muted-foreground/60 -rotate-45 group-hover:rotate-0 group-hover:border-primary/60 group-hover:text-foreground"
              }`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
