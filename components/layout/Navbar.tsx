"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { mainNav, quoteHref, siteConfig } from "@/lib/site";

type NavService = { slug: string; shortTitle: string; title: string };

export function Navbar({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  // The menu is "open" only for the page it was opened on, so navigating closes it without an effect.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null);

  // Escape closes the menu; lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const linkCls = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-foreground ${
      pathname === href || pathname.startsWith(href + "/") ? "text-foreground" : "text-muted"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-6 px-5 lg:px-6"
      >
        <Link href="/" aria-label="Web Motion Digital Services home" className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          <li className="group relative">
            <Link href="/services" className={`${linkCls("/services")} inline-flex items-center gap-1`}>
              Services
              <ChevronDown aria-hidden className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-surface p-2 shadow-lg ">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block rounded-xl px-4 py-2.5 text-sm text-muted transition-colors hover:bg-primary-soft hover:text-foreground"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkCls(item.href)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Wrapper (not a className on the button) hides it reliably below sm. */}
          <div className="hidden sm:block">
            <ButtonLink href={quoteHref}>Get a quote</ButtonLink>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border-[1.5px] border-line text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mx-5 my-3 max-h-[calc(100dvh-7rem)] sm:mx-auto max-w-[1200px] overflow-y-auto rounded-2xl border border-line bg-surface p-4 shadow-lg lg:hidden"
        >
          <p className="px-3 pb-2 pt-1 text-xs font-medium uppercase tracking-widest text-muted">Services</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="block rounded-xl px-3 py-3 text-foreground hover:bg-primary-soft">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="my-3 h-px bg-line" />
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-xl px-3 py-3 text-foreground hover:bg-primary-soft">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <ButtonLink href={siteConfig.bookingUrl} size="lg" className="w-full">
              Book a Consultation
            </ButtonLink>
            <ButtonLink href="/contact?intent=quote" variant="secondary" size="lg" className="w-full">
              Get a Project Quote
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
