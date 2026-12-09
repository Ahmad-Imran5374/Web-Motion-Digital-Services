/** Theme-aware WebMotion logo. Tile stays brand blue in both themes; wordmark switches via CSS tokens. */
export function LogoMark({ size = 36, speedLines = true }: { size?: number; speedLines?: boolean }) {
  const lines = speedLines && size >= 32;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="16" fill="#3D5AFE" />
      {lines && (
        <path
          className="logo-speed"
          d="M10 27h8M7 34h10M11 41h7"
          stroke="#FF6B4A"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      )}
      <path d="M24 19l6 26 7-15 7 15 6-26" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ markSize = 36, showTagline = true, className = "" }: { markSize?: number; showTagline?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={markSize} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[20px] font-bold tracking-[-0.03em] text-foreground">
          Web<span style={{ color: "var(--wordmark-accent)" }}>Motion</span>
        </span>
        {showTagline && (
          <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.34em] text-muted">Digital Services</span>
        )}
      </span>
    </span>
  );
}

/** Symbol: no tile, blue W only. */
export function LogoSymbol({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 text-primary">
      <path d="M12 19l8 26 8-15 8 15 8-26" transform="translate(4 0)" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Reversed on blue: white tile, blue W (use on brand-blue backgrounds). */
export function LogoReversed({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="16" fill="#FFFFFF" />
      <path d="M10 27h8M7 34h10M11 41h7" stroke="#FF6B4A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M24 19l6 26 7-15 7 15 6-26" fill="none" stroke="#3D5AFE" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Wordmark only (no mark). */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-bold tracking-[-0.03em] text-foreground ${className}`}>
      Web<span style={{ color: "var(--wordmark-accent)" }}>Motion</span>
    </span>
  );
}

/** Stacked logo, centered: used for splash screens. */
export function LogoStacked({ markSize = 56 }: { markSize?: number }) {
  return (
    <span className="inline-flex flex-col items-center gap-3">
      <LogoMark size={markSize} />
      <Wordmark className="text-[28px] leading-none" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-muted">Digital Services</span>
    </span>
  );
}
