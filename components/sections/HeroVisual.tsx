"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Design coordinate space; the whole composition scales uniformly to its container. */
const W = 560;
const H = 540;

/** Continuous gentle float. Disabled under prefers-reduced-motion. */
function Float({
  children,
  className,
  style,
  amp = 8,
  dur = 6,
  delay = 0,
  reduce,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  amp?: number;
  dur?: number;
  delay?: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      animate={reduce ? undefined : { y: [0, -amp, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** Mouse-parallax layer: shifts by `depth` px at the pointer extremes. */
function Layer({
  mx,
  my,
  depth,
  className,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  className?: string;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] as const },
});

export function HeroVisual() {
  const reduce = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 70, damping: 18, mass: 0.6 });
  const my = useSpring(py, { stiffness: 70, damping: 18, mass: 0.6 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={box}
      aria-hidden
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-[640px] select-none"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left transition-opacity duration-300"
        style={{ width: W, height: H, transform: `scale(${scale ?? 1})`, opacity: scale === null ? 0 : 1 }}
      >
        {/* Speed lines: the logo's motion motif, sliding in from the left */}
        <Layer mx={mx} my={my} depth={-6} className="absolute left-0 top-[150px]">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="mb-4 block h-[6px] rounded-full bg-accent"
              style={{ width: [64, 92, 48][i], marginLeft: [20, 0, 36][i] }}
              initial={reduce ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            />
          ))}
        </Layer>

        {/* Connecting motion paths */}
        <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none">
          <path
            d="M120 470 C 200 520, 330 520, 400 440 S 520 300, 500 214"
            stroke="var(--primary)"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="4 7"
            className={reduce ? "" : "hero-dash"}
          />
          <path
            d="M70 70 C 130 20, 230 10, 300 40"
            stroke="var(--accent)"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeDasharray="3 6"
            className={reduce ? "" : "hero-dash"}
          />
        </svg>

        {/* Back card: code */}
        <Layer mx={mx} my={my} depth={-10} className="absolute left-[8px] top-[330px] z-0">
          <motion.div {...(reduce ? {} : enter(0.35))}>
            <Float reduce={reduce} amp={6} dur={7.5} delay={0.6}>
              <div className="w-[262px] -rotate-3 rounded-2xl border border-line bg-surface p-4 shadow-md">
                <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  <span>invoice.ts</span>
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-primary">paid</span>
                </div>
                <div className="space-y-2 font-mono text-[11px] leading-none">
                  {[
                    ["text-accent-text", 46, "text-muted", 88],
                    ["text-primary", 70, "text-foreground", 60],
                    ["text-accent-text", 34, "text-muted", 110],
                    ["text-primary", 52, "text-muted", 72],
                  ].map(([c1, w1, c2, w2], i) => (
                    <div key={i} className="flex items-center gap-2" style={{ paddingLeft: i % 2 ? 14 : 0 }}>
                      <span className={`h-[7px] rounded-full bg-current ${c1}`} style={{ width: w1 as number }} />
                      <span className={`h-[7px] rounded-full bg-current opacity-60 ${c2}`} style={{ width: w2 as number }} />
                    </div>
                  ))}
                </div>
              </div>
            </Float>
          </motion.div>
        </Layer>

        {/* Main browser window */}
        <Layer mx={mx} my={my} depth={8} className="absolute left-[78px] top-[34px] z-10">
          <motion.div {...(reduce ? {} : enter(0.15))}>
            <Float reduce={reduce} amp={7} dur={8}>
              <div className="w-[404px] overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
                <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                  </div>
                  <div className="flex h-6 flex-1 items-center justify-center rounded-md bg-background text-[10px] font-medium text-muted">
                    yourbrand.com
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="h-3 w-16 rounded-full bg-foreground/80" />
                    <div className="flex gap-2">
                      <span className="h-2 w-8 rounded-full bg-line" />
                      <span className="h-2 w-8 rounded-full bg-line" />
                      <span className="h-2 w-8 rounded-full bg-line" />
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-[1fr_1.1fr] gap-4">
                    <div>
                      <motion.span
                        className="block h-4 origin-left rounded-full bg-foreground"
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                        style={{ width: "100%" }}
                      />
                      <motion.span
                        className="mt-2 block h-4 origin-left rounded-full bg-primary"
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, delay: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
                        style={{ width: "72%" }}
                      />
                      <span className="mt-4 block h-2 w-full rounded-full bg-line" />
                      <span className="mt-2 block h-2 w-5/6 rounded-full bg-line" />
                      <span className="mt-5 inline-flex h-7 items-center rounded-lg bg-primary px-3 text-[10px] font-semibold text-on-primary">
                        Get started
                      </span>
                    </div>
                    {/* Easing-curve editor with a dot travelling the path */}
                    <div className="relative rounded-xl border border-line bg-background p-2">
                      <svg viewBox="0 0 120 110" className="block w-full">
                        <path d="M0 22H120M0 55H120M0 88H120M30 0V110M60 0V110M90 0V110" stroke="var(--border)" strokeWidth="0.6" />
                        <path d="M10 98 C 40 98, 40 12, 110 12" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                        <path d="M10 98 L40 98 M110 12 L82 12" stroke="var(--accent)" strokeWidth="1" />
                        <circle cx="40" cy="98" r="3.5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
                        <circle cx="82" cy="12" r="3.5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
                        <circle r="5" fill="var(--primary)">
                          {!reduce && (
                            <animateMotion
                              dur="3.6s"
                              repeatCount="indefinite"
                              keyPoints="0;1;1;0"
                              keyTimes="0;0.45;0.55;1"
                              calcMode="linear"
                              path="M10 98 C 40 98, 40 12, 110 12"
                            />
                          )}
                        </circle>
                        {reduce && <circle cx="110" cy="12" r="5" fill="var(--primary)" />}
                      </svg>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {["bg-primary-soft", "bg-accent-soft", "bg-primary-soft"].map((c, i) => (
                      <div key={i} className={`h-11 rounded-lg ${c}`} />
                    ))}
                  </div>
                </div>
              </div>
            </Float>
          </motion.div>
        </Layer>

        {/* Analytics chip */}
        <Layer mx={mx} my={my} depth={18} className="absolute right-0 top-[236px] z-20">
          <motion.div {...(reduce ? {} : enter(0.5))}>
            <Float reduce={reduce} amp={10} dur={5.5} delay={0.3}>
              <div className="w-[176px] rounded-2xl border border-line bg-surface p-4 shadow-lg">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Monthly revenue</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-[26px] font-bold leading-none tracking-tight text-foreground">+128%</span>
                  <span className="text-[11px] font-semibold text-success">6 mo</span>
                </div>
                <svg viewBox="0 0 140 44" className="mt-3 block w-full" fill="none">
                  <motion.path
                    d="M2 38 C 20 36, 28 30, 44 31 S 70 22, 86 20 S 112 10, 138 4"
                    stroke="var(--primary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, delay: 1, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                  <circle cx="138" cy="4" r="3.5" fill="var(--accent)" />
                </svg>
              </div>
            </Float>
          </motion.div>
        </Layer>

        {/* Designer cursor */}
        <Layer mx={mx} my={my} depth={24} className="absolute left-[318px] top-[392px] z-30">
          <motion.div {...(reduce ? {} : enter(0.8))}>
            <Float reduce={reduce} amp={12} dur={4.8} delay={0.9}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M4 3l16 7-7 2.5L10 20z" />
              </svg>
              <span className="ml-5 -mt-1 inline-block rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-ink">
                Design
              </span>
            </Float>
          </motion.div>
        </Layer>

        {/* Colour swatches */}
        <Layer mx={mx} my={my} depth={12} className="absolute right-[30px] top-[462px] z-20">
          <motion.div {...(reduce ? {} : enter(0.95))}>
            <Float reduce={reduce} amp={6} dur={6.5} delay={1.2}>
              <div className="flex items-center gap-2 rounded-full border border-line bg-surface p-2 shadow-md">
                {["#3D5AFE", "#8EA2FF", "#FF6B4A", "var(--text)"].map((c) => (
                  <span key={c} className="size-5 rounded-full ring-1 ring-line" style={{ background: c }} />
                ))}
              </div>
            </Float>
          </motion.div>
        </Layer>
      </div>
    </div>
  );
}
