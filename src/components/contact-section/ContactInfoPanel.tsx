import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Database,
  Mail,
  Terminal,
} from "lucide-react";

const CONTACT_EMAIL = "mdsharafathassainbinoy@gmail.com";

const HIGHLIGHTS = [
  {
    title: "Scalability & Performance",
    detail:
      "Systems structured for concurrent traffic, caching layers, and clean indexing.",
    icon: Terminal,
  },
  {
    title: "Predictable API Design",
    detail:
      "REST and GraphQL endpoints with strict validation, auth flows, and OpenAPI docs.",
    icon: Cpu,
  },
  {
    title: "Database Integrity",
    detail:
      "Relational and document schemas built for consistency, migrations, and speed.",
    icon: Database,
  },
] as const;

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/dev-sharafat",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sharafathassain23",
  },
] as const;

export function ContactInfoPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="gsap-contact-left flex flex-col justify-between gap-8">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-primary">
          Talk_With_Me
        </p>
        <h2
          id="contact-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          Let&apos;s build something{" "}
          <span className="text-primary">reliable</span> together.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          Have a backend system to architect, an API to scale, or a role to
          discuss? Reach out directly or send a brief through the form.
        </p>

        {/* Engineering Highlights */}
        <ul className="mt-7 space-y-4">
          {HIGHLIGHTS.map((item) => {
            const IconComponent = item.icon;
            return (
              <li
                key={item.title}
                className="flex items-start gap-3.5 border-l-2 border-primary/50 pl-4"
              >
                <IconComponent
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Direct Channels & Copy Email */}
      <div className="space-y-4 border-t border-border/70 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5 sm:p-4">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-foreground transition-colors hover:text-primary sm:text-sm"
          >
            <Mail
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="truncate">{CONTACT_EMAIL}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex shrink-0 items-center gap-1.5 border border-border bg-muted/50 px-3 py-1.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {copied ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
              Available for work
            </span>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary sm:text-sm"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
