"use client";

import { motion, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePalette } from "@/lib/types";

const ROLES = [
  "AI-first UI/UX designer",
  "design systems architect",
  "conversion-focused UX lead",
  "product design partner",
  "heuristic audit specialist",
];

/**
 * Hero scene. Editorial cover layout — full-canvas soft gradient
 * backdrop, massive name with italic accent word inline, three live
 * preview cards underneath (palette, type, stats), decorative pills
 * scattered around with rotations, two side-by-side CTAs.
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const colors = usePalette((s) => s.colors);
  const [roleIdx, setRoleIdx] = useState(0);
  const [now, setNow] = useState("");
  const mx = useMotionValue(50);
  const my = useMotionValue(50);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      mx.set(((e.clientX - r.left) / r.width) * 100);
      my.set(((e.clientY - r.top) / r.height) * 100);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const f = () =>
      setNow(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    f();
    const t = setInterval(f, 1000);
    return () => clearInterval(t);
  }, []);

  const rose = colors.a;
  const peach = colors.b;
  const lavender = colors.c;
  const cream = colors.d;
  const mint = colors.e;

  return (
    <section
      id="top"
      ref={ref}
      className="scene relative min-h-[100svh] flex items-center justify-center px-5 sm:px-8 pt-28 pb-16 overflow-hidden"
    >
      {/* === Soft full-canvas backdrop === */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(70% 60% at ${mx.get()}% ${my.get()}%, ${rose}66, transparent 65%), radial-gradient(60% 60% at 90% 80%, ${lavender}55, transparent 60%), radial-gradient(50% 50% at 10% 90%, ${peach}33, transparent 60%)`,
        }}
      />

      {/* Soft blobs */}
      <motion.div
        aria-hidden
        className="blob"
        style={{ background: rose, width: 540, height: 540, left: "-12%", top: "-15%", opacity: 0.5 }}
        animate={{ x: [0, 50, 0], y: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="blob"
        style={{ background: peach, width: 480, height: 480, right: "-10%", bottom: "-15%", opacity: 0.4 }}
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="blob"
        style={{ background: lavender, width: 380, height: 380, left: "60%", top: "20%", opacity: 0.35 }}
        animate={{ x: [0, 30, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Decorative vertical line on left */}
      <div
        aria-hidden
        className="absolute left-6 top-1/2 -translate-y-1/2 h-72 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${cream}88, transparent)` }}
      />

      {/* Decorative dots grid */}
      <div
        aria-hidden
        className="absolute right-12 top-32 hidden lg:grid grid-cols-5 gap-1.5 opacity-60"
      >
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            className="block h-1 w-1 rounded-full"
            style={{
              background: i % 5 === 0 ? rose : i % 3 === 0 ? peach : "rgba(255,255,255,0.25)",
            }}
          />
        ))}
      </div>

      {/* === Floating decorative pills === */}
      <FloatPill top="22%" left="4%" rotate={-4} delay={0.3}>
        <span className="dot" style={{ background: mint, color: mint }} />
        <span>Available / Q3 2026</span>
      </FloatPill>

      <FloatPill top="32%" right="6%" rotate={3} delay={0.5}>
        Bengaluru / IN
      </FloatPill>

      <FloatPill top="64%" left="3%" rotate={2} delay={0.7}>
        <span style={{ color: rose }}>●</span> 4+ yrs
      </FloatPill>

      <FloatPill top="58%" right="5%" rotate={-3} delay={0.9}>
        <span style={{ color: peach }}>●</span> 32 ships
      </FloatPill>

      {/* === Center column === */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto flex flex-col items-center gap-7">
        {/* Editorial label */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.32em] opacity-70"
        >
          <span style={{ color: rose }}>●</span>
          <span>Portfolio / 2026</span>
          <span className="opacity-40">/</span>
          <span>{now} UTC</span>
          <span style={{ color: peach }}>●</span>
        </motion.div>

        {/* Massive name with inline italic accent */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-sans font-black leading-[0.86] tracking-[-0.05em] text-[clamp(64px,15vw,220px)]"
        >
          <span className="block">Naman</span>
          <span
            className="font-display italic font-normal"
            style={{
              fontSize: "0.55em",
              color: rose,
              textShadow: `0 0 40px ${rose}`,
            }}
          >
            designs.
          </span>
        </motion.h1>

        {/* Role slot machine */}
        <div className="h-[34px] sm:h-[40px] overflow-hidden font-display text-[clamp(18px,2.4vw,28px)] italic">
          {ROLES.map((r, i) => (
            <motion.div
              key={r}
              initial={false}
              animate={{ y: i === roleIdx ? 0 : i < roleIdx ? -42 : 42, opacity: i === roleIdx ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="leading-[1]"
            >
              <span className="opacity-70">I am an </span>
              <span style={{ color: peach }}>{r}</span>
              <span className="opacity-70">.</span>
            </motion.div>
          ))}
        </div>

        {/* === 3 preview cards === */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-[820px] mt-4"
        >
          {/* Palette card */}
          <div className="glass rounded-2xl p-4 flex flex-col gap-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-60">
              Palette
            </div>
            <div className="flex gap-2">
              {[rose, peach, lavender, cream, mint].map((c, i) => (
                <div
                  key={i}
                  className="flex-1 h-10 rounded-md"
                  style={{
                    background: c,
                    boxShadow: `0 4px 14px ${c}55`,
                  }}
                />
              ))}
            </div>
            <div className="text-[11px] font-mono opacity-60">5 tokens / live</div>
          </div>

          {/* Typography card */}
          <div className="glass rounded-2xl p-4 flex flex-col gap-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-60">
              Type
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-sans font-black text-[36px] leading-none">Aa</span>
              <span
                className="font-display italic text-[28px] leading-none"
                style={{ color: lavender }}
              >
                Aa
              </span>
            </div>
            <div className="text-[11px] font-mono opacity-60">
              Geist · Instrument Serif
            </div>
          </div>

          {/* Stats card */}
          <div className="glass rounded-2xl p-4 flex flex-col gap-2">
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-60">
              Impact
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <div className="font-display italic text-[22px] leading-none" style={{ color: peach }}>
                  32
                </div>
                <div className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-60 mt-1">
                  Ships
                </div>
              </div>
              <div>
                <div className="font-display italic text-[22px] leading-none" style={{ color: mint }}>
                  4+
                </div>
                <div className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-60 mt-1">
                  Years
                </div>
              </div>
              <div>
                <div className="font-display italic text-[22px] leading-none" style={{ color: lavender }}>
                  71
                </div>
                <div className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-60 mt-1">
                  NPS
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.3, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-3 pt-2"
        >
          <a
            href="#works"
            className="group rounded-full px-6 py-3.5 text-[13px] font-mono uppercase tracking-[0.18em] flex items-center gap-3 transition-all"
            style={{
              background: rose,
              color: "var(--ink)",
              boxShadow: `0 12px 30px ${rose}55`,
            }}
          >
            See selected work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#contact"
            className="rounded-full px-6 py-3.5 text-[13px] font-mono uppercase tracking-[0.18em] flex items-center gap-2 border border-white/20 hover:border-white/45 transition-all hover:bg-white/5"
          >
            Read process
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.6, duration: 0.8 }}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] opacity-55 mt-2"
        >
          <span>scroll</span>
          <span style={{ color: peach }}>↓</span>
          <span>enter the OS</span>
        </motion.div>
      </div>
    </section>
  );
}

function FloatPill({
  children,
  delay = 0,
  top,
  left,
  right,
  bottom,
  rotate = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotate?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, rotate }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ delay: 2.5 + delay, duration: 0.7 }}
      className="hidden md:block absolute z-10"
      style={{ top, left, right, bottom, rotate }}
    >
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
        className="chip"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}