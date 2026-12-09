import { LogoStacked } from "@/components/ui/Logo";

/** Splash: centered stacked logo on the page background with a thin primary progress bar. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-[70svh] flex-col items-center justify-center gap-8 pt-24">
      <LogoStacked />
      <div className="h-0.5 w-40 overflow-hidden rounded-full bg-line">
        <div className="h-full w-1/3 animate-[splash_1.2s_var(--ease-brand)_infinite] rounded-full bg-primary" />
      </div>
    </div>
  );
}
