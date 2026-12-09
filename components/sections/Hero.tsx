import { FileText, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { quoteHref, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh overflow-hidden bg-navy-950">
      {/* Atmosphere: vertical light beams, glow and grid */}
      <div aria-hidden className="hero-beams" />
      <div aria-hidden className="absolute -right-32 top-10 -z-10 size-168 rounded-full bg-brand-violet/25 blur-[140px]" />
      <div aria-hidden className="absolute -left-40 bottom-0 -z-10 size-144 rounded-full bg-brand-blue/25 blur-[140px]" />
      <div aria-hidden className="grid-fade absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy-950 to-transparent" />

      {/* Glowing arc, bottom-left */}
      <div
        aria-hidden
        className="hero-orb absolute left-[-10%] bottom-[8%] hidden h-48 w-[62%] rounded-[100%] sm:block"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-16 px-5 pb-14 pt-36 sm:px-8 sm:pt-44">
        <h1 className="max-w-4xl font-display text-[2.6rem] font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block text-white">Billing software that makes</span>
          <span className="block text-slate-300/85">online shopping easy</span>
          <span className="block text-slate-500">and hassle-free for customers.</span>
        </h1>

        <div className="self-end md:w-104 lg:mr-[8%]">
          <p className="text-base leading-relaxed text-slate-300">
            We create attractive, easy-to-use websites that bring you more customers.
          </p>
          <p className="mt-3 text-sm text-slate-400">
            Billing software and SaaS platforms, built by Web Motion Digital Services.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={siteConfig.bookingUrl} size="lg">
              Book a Consultation
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="secondary" size="lg">
              See Our Work
            </ButtonLink>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Or reach us directly</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={siteConfig.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-blue/20 text-brand-electric">
                  <FileText aria-hidden className="size-4" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-medium">Quick form</span>
                  <span className="block text-xs text-slate-400">Share your project details</span>
                </span>
              </a>
              <a
                href={siteConfig.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <MessageCircle aria-hidden className="size-4" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block font-medium">WhatsApp</span>
                  <span className="block text-xs text-slate-400">{siteConfig.whatsapp.display}</span>
                </span>
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Or{" "}
              <a href={quoteHref} className="text-brand-electric underline-offset-4 hover:underline">
                get a project quote
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
