"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

/** Manual light/dark toggle. Light by default; the choice is remembered. */
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex size-11 items-center justify-center rounded-xl text-muted transition-colors duration-150 hover:bg-primary-soft hover:text-foreground"
    >
      {dark ? <Sun aria-hidden className="size-5" strokeWidth={1.75} /> : <Moon aria-hidden className="size-5" strokeWidth={1.75} />}
    </button>
  );
}
