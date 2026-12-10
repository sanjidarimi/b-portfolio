import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Menu, X } from "lucide-react";
import React, { useLayoutEffect, useRef, useState } from "react";
import { PiLinkedinLogoBold } from "react-icons/pi";
import { SiRefinedgithub } from "react-icons/si";
import { Link, useLocation } from "react-router";
import { ModeToggle } from "./mode-toggle";

gsap.registerPlugin(ScrollTrigger);

export type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export interface PillNavProps {
  logo: string;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  mailTo?: string;
  initialLoadAnimation?: boolean;
}

const isExternalLink = (href: string) =>
  href.startsWith("http://") ||
  href.startsWith("https://") ||
  href.startsWith("//") ||
  href.startsWith("mailto:") ||
  href.startsWith("tel:") ||
  href.startsWith("#");

const isRouterLink = (href?: string) => Boolean(href && !isExternalLink(href));

const Navbar: React.FC<PillNavProps> = ({
  logo,
  logoAlt = "Logo",
  items,
  activeHref,
  className = "",
  githubUrl = "https://github.com",
  linkedinUrl = "https://linkedin.com",
  mailTo = "mailto:your-email@example.com",
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navbarWrapperRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const navEl = navbarWrapperRef.current;
    if (!navEl) return;

    const heroEl = document.getElementById("hero-section");
    if (!heroEl) {
      gsap.set(navEl, { yPercent: 0, autoAlpha: 1, pointerEvents: "auto" });
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const showNavbar = () => {
        gsap.to(navEl, {
          yPercent: 0,
          autoAlpha: 1,
          pointerEvents: "auto",
          duration: reducedMotion ? 0 : 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      const hideNavbar = () => {
        setIsMobileMenuOpen(false);
        gsap.to(navEl, {
          yPercent: -120,
          autoAlpha: 0,
          pointerEvents: "none",
          duration: reducedMotion ? 0 : 0.3,
          ease: "power3.in",
          overwrite: "auto",
        });
      };

      const isAlreadyPastHero = heroEl.getBoundingClientRect().bottom <= 0;
      gsap.set(navEl, {
        yPercent: isAlreadyPastHero ? 0 : -120,
        autoAlpha: isAlreadyPastHero ? 1 : 0,
        pointerEvents: isAlreadyPastHero ? "auto" : "none",
      });

      ScrollTrigger.create({
        trigger: heroEl,
        start: "bottom top",
        invalidateOnRefresh: true,
        onEnter: showNavbar,
        onLeaveBack: hideNavbar,
      });
    }, navbarWrapperRef);

    return () => {
      ctx.revert();
    };
  }, [pathname]);

  const currentLocation = `${pathname}${hash}`;

  const socialIconClass =
    "flex h-8 w-8 items-center justify-center rounded-lg border border-border/70 bg-muted/40 text-muted-foreground transition-colors duration-200 hover:border-primary/50 hover:text-primary";

  return (
    <div
      ref={navbarWrapperRef}
      className="fixed top-3 left-0 z-50 w-full px-3 sm:top-4 sm:px-6 lg:px-8"
    >
      <header
        className={`relative mx-auto max-w-360 border border-border/80 bg-background/85 px-4 py-2.5 shadow-lg backdrop-blur-md sm:px-6 ${className}`}
      >
        {/* Subtle Corner HUD Accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-primary"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-primary"
        />

        <div className="flex items-center justify-between gap-4">
          {/* LEFT: Brand */}
          <Link
            to={items?.[0]?.href || "/"}
            aria-label="Home"
            onClick={() => setIsMobileMenuOpen(false)}
            className="group flex items-center gap-2.5 no-underline"
          >
            <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-primary/35 bg-muted/60 p-0.5 transition-colors group-hover:border-primary">
              <img
                src={logo}
                alt={logoAlt}
                className="h-full w-full rounded-md object-cover"
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-bold tracking-[0.14em] text-foreground uppercase transition-colors group-hover:text-primary sm:text-base">
                Sharafat
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex lg:gap-2"
          >
            {items.map((item, index) => {
              const isActive =
                activeHref === item.href ||
                (item.href === "/" && currentLocation === "/") ||
                (item.href !== "/" && currentLocation === item.href);

              const linkContent = (
                <>
                  <span className="font-mono text-[10px] text-primary/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute right-2 bottom-0 left-2 h-0.5 bg-primary"
                    />
                  )}
                </>
              );

              const linkClass = `relative inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs font-medium uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`;

              return isRouterLink(item.href) ? (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-label={item.ariaLabel || item.label}
                  className={linkClass}
                >
                  {linkContent}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={item.ariaLabel || item.label}
                  className={linkClass}
                >
                  {linkContent}
                </a>
              );
            })}
          </nav>

          {/* RIGHT: Socials, Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 sm:flex">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={socialIconClass}
              >
                <SiRefinedgithub className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={socialIconClass}
              >
                <PiLinkedinLogoBold className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={mailTo} aria-label="Email" className={socialIconClass}>
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="hidden h-5 w-px bg-border sm:block" />

            <ModeToggle />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-muted/40 text-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mt-3 flex flex-col divide-y divide-border/60 border-t border-border/70 pt-2"
              >
                {items.map((item, index) => {
                  const itemClass =
                    "flex items-center justify-between py-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary";

                  return isRouterLink(item.href) ? (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={itemClass}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={itemClass}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="flex items-center justify-between border-t border-border/70 pt-3 pb-1 sm:hidden">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Connect
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className={socialIconClass}
                  >
                    <SiRefinedgithub className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className={socialIconClass}
                  >
                    <PiLinkedinLogoBold
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={mailTo}
                    aria-label="Email"
                    className={socialIconClass}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};

export default Navbar;
