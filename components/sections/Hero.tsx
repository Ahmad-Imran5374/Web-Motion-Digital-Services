"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { quoteHref, siteConfig } from "@/lib/site";

const ease = [0.2, 0.8, 0.2, 1] as const;

const headlineLines: { text: string; accent?: boolean }[] = [
  { text: "Websites, billing" },
  { text: "software and" },
  { text: "automation that" },
  { text: "move your business", accent: true },
  { text: "forward.", accent: true },
];

const serviceStrip = [
  { label: "Website Design & Development", href: "/services/web-application-development" },
  { label: "Billing Software", href: "/services/billing-software" },
  { label: "SaaS Development", href: "/services/saas-development" },
  { label: "AI Automation", href: "/services/business-process-automation" },
  { label: "Custom Software", href: "/services/custom-software-development" },
];

export function Hero() {
  const reduce = !!useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay, ease } };

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-x-clip bg-background">
      {/* Fine editorial grid, fading out toward the bottom */}
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 pt-32 sm:px-8 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-8 xl:grid-cols-[1.2fr_1fr]">
          {/* Left: typography and messaging */}
          <div>
            <motion.p
              {...fade(0)}
              className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted"
            >
              <span aria-hidden className="h-px w-8 bg-accent" />
              Web Motion Digital Services
            </motion.p>

            <h1
              id="hero-title"
              className="font-display text-[2.1rem] font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl md:text-6xl lg:text-[2.9rem] xl:text-[3.5rem]"
            >
              {headlineLines.map((l, i) => (
                <span key={l.text} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`block whitespace-nowrap ${l.accent ? "text-primary" : ""} ${i === 4 ? "relative w-fit" : ""}`}
                    initial={reduce ? false : { y: "108%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.09, ease }}
                  >
                    {l.text}
                    {i === 4 && (
                      <svg
                        aria-hidden
                        viewBox="0 0 220 14"
                        className="absolute -bottom-0.5 left-0 h-[0.16em] w-full"
                        preserveAspectRatio="none"
                        fill="none"
                      >
                        <motion.path
                          d="M2 9 C 40 2, 90 2, 130 7 S 190 12, 218 4"
                          stroke="var(--accent)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          initial={reduce ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.7, delay: 0.9, ease }}
                        />
                      </svg>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div {...fade(0.55)} className="mt-8 max-w-xl">
              <p className="text-lg leading-7 text-foreground">
                Web Motion Digital Services designs and builds fast, accessible websites, billing software and automation
                that turn visitors into customers.
              </p>
              <p className="mt-3 text-sm leading-5 text-muted">
                Web design, web development, billing software, SaaS, AI automation and custom software.
              </p>
            </motion.div>

            <motion.div {...fade(0.7)} className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={siteConfig.bookingUrl} size="lg" arrow>
                Book a Consultation
              </ButtonLink>
              <ButtonLink href="/case-studies" variant="secondary" size="lg">
                See Our Work
              </ButtonLink>
            </motion.div>

            <motion.div
              {...fade(0.85)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm"
            >
              <a
                href={siteConfig.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-150 hover:text-foreground"
              >
                <FileText aria-hidden strokeWidth={1.75} className="size-5 text-primary" />
                Quick form
              </a>
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-150 hover:text-foreground"
              >
                <MessageCircle aria-hidden strokeWidth={1.75} className="size-5 text-success" />
                WhatsApp {siteConfig.whatsapp.display}
              </a>
              <a
                href={quoteHref}
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary transition-colors duration-150 hover:text-primary-hover"
              >
                Get a project quote
                <ArrowRight aria-hidden strokeWidth={1.75} className="size-4" />
              </a>
            </motion.div>
          </div>

          {/* Right: animated visual composition */}
          <HeroVisual />
        </div>

        {/* Services strip */}
        <motion.nav
          {...fade(1)}
          aria-label="Our services"
          className="mt-16 grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:mt-20 lg:grid-cols-5"
        >
          {serviceStrip.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              className="group flex min-h-20 flex-col justify-center gap-1 border-b border-line py-4 pr-4 transition-colors duration-150 hover:text-primary lg:border-b-0"
            >
              <span className="text-xs font-semibold tabular-nums text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm font-semibold leading-5 text-foreground transition-colors duration-150 group-hover:text-primary">
                {s.label}
              </span>
            </a>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
