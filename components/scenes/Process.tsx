"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Step = {
  no: string;
  title: string;
  short: string;
  long: string;
  deliverable: string;
  tool: string;
  color: string;
  visual: React.ReactNode;
};

const STEPS: Step[] = [
  {
    no: "01",
    title: "Discover",
    short: "Stakeholder and market research",
    long: "30-min interviews with ops, support, sales. 3 customer panels. Competitor audit, SWOT, opportunity map.",
    deliverable: "Research brief",
    tool: "Notion / Dovetail / ChatGPT",
    color: "#f4a6c0",
    visual: <ResearchVisual />,
  },
  {
    no: "02",
    title: "UX Research",
    short: "Jobs-to-be-done and journeys",
    long: "Personas, JTBD canvases, service blueprints. 5-8 guerrilla tests to kill assumptions before any pixel.",
    deliverable: "Personas / Blueprint",
    tool: "FigJam / Miro / Maze",
    color: "#ffb997",
    visual: <UXVisual />,
  },
  {
    no: "03",
    title: "AI Lo-fi",
    short: "LLM-accelerated wireframes",
    long: "10+ wireframe variants in minutes. Curate the strongest 3 into editable Figma flows. What took a week takes an afternoon.",
    deliverable: "10x variants",
    tool: "GPT / Claude / Figma",
    color: "#f6e7cb",
    visual: <LoFiVisual />,
  },
  {
    no: "04",
    title: "AI Hi-fi",
    short: "Brand-led hi-fi systems",
    long: "AI for asset generation, photography, copy variants. Design system stays the source of truth, never bypassed.",
    deliverable: "Component library",
    tool: "Figma / Midjourney / Relume",
    color: "#b8b5e6",
    visual: <HiFiVisual />,
  },
  {
    no: "05",
    title: "Ship",
    short: "Dev-handoff polished",
    long: "Motion specs, responsive variants, edge cases. Empty states, error states. A Figma file developers actually thank you for.",
    deliverable: "Annotated specs",
    tool: "Figma / Rive / Lottie",
    color: "#a8d8c9",
    visual: <ShipVisual />,
  },
  {
    no: "06",
    title: "Audit",
    short: "Conversion and a11y audit",
    long: "For products in market. Heuristic + data audits: friction heatmaps, WCAG 2.2, copy, growth loops. 30-day fix roadmap.",
    deliverable: "Audit report",
    tool: "Hotjar / Lighthouse / axe",
    color: "#f4a6c0",
    visual: <AuditVisual />,
  },
];

const CARD_W = 460;
const CARD_GAP = 28;
const SIDE_PAD = 80;

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0);
  const [trackW, setTrackW] = useState(0);

  useEffect(() => {
    const measure = () => {
      setVw(window.innerWidth);
      if (trackRef.current) setTrackW(trackRef.current.scrollWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const distance = Math.max(0, trackW - vw);
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, STEPS.length]);
  const scrollVh = STEPS.length;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative"
      style={{ height: `${scrollVh * 100}vh` }}
    >
      <div className="sticky top-0 h-[100svh] flex flex-col">
        {/* Soft gradient backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(70% 60% at 20% 20%, rgba(244,166,192,0.10), transparent 70%), radial-gradient(60% 60% at 80% 70%, rgba(184,181,230,0.08), transparent 70%), radial-gradient(50% 60% at 50% 100%, rgba(168,216,201,0.08), transparent 70%)",
          }}
        />

        {/* Header */}
        <div className="px-5 sm:px-8 pt-24 sm:pt-28 pb-4 flex items-end justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="chip">
              <span className="dot" style={{ background: "#f4a6c0", color: "#f4a6c0" }} />
              <span>01 / The Method</span>
            </div>
            <h2 className="font-sans font-black tracking-[-0.04em] text-[clamp(36px,6.4vw,84px)] leading-[0.92] mt-3">
              <span className="whitespace-nowrap">How the </span>
              <span className="font-display italic text-vivid">work</span>{" "}
              <span className="whitespace-nowrap">actually</span>{" "}
              <span className="whitespace-nowrap">gets made.</span>
            </h2>
          </div>
          <div className="hidden lg:flex flex-col items-end gap-2 text-[11px] font-mono uppercase tracking-[0.22em] opacity-70 shrink-0">
            <span>Step</span>
            <div className="flex items-center gap-1.5">
              {STEPS.map((s, i) => (
                <div
                  key={s.no}
                  className="h-1.5 w-8 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  <motion.div
                    className="h-full"
                    style={{
                      background: s.color,
                      transformOrigin: "left",
                      scaleX: useTransform(progress, (p) => Math.max(0, Math.min(1, p - i))),
                      boxShadow: `0 0 8px ${s.color}`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Track */}
        <div className="flex-1 min-h-0 overflow-hidden" style={{ minHeight: "60vh" }}>
          <motion.div
            ref={trackRef}
            style={{ x, willChange: "transform" }}
            className="flex h-full py-2"
          >
            <div style={{ width: SIDE_PAD, flexShrink: 0 }} aria-hidden />

            {STEPS.map((s, i) => (
              <article
                key={s.no}
                style={{
                  width: CARD_W,
                  marginRight: i === STEPS.length - 1 ? SIDE_PAD : CARD_GAP,
                }}
                className="h-full glass rounded-3xl flex flex-col relative overflow-hidden shrink-0"
              >
                {/* Vivid color wash */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25"
                  style={{
                    background: `linear-gradient(160deg, ${s.color}55, transparent 60%)`,
                  }}
                />
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-50 pointer-events-none"
                  style={{ background: s.color }}
                />

                {/* Top number bar */}
                <div
                  className="px-6 pt-5 pb-3 flex items-center justify-between shrink-0"
                  style={{ borderBottom: `1px solid ${s.color}33` }}
                >
                  <div
                    className="font-sans font-black text-[44px] leading-none tracking-[-0.04em]"
                    style={{
                      color: s.color,
                      textShadow: `0 0 16px ${s.color}80`,
                    }}
                  >
                    {s.no}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.22em] font-mono opacity-70 truncate ml-3">
                    {s.deliverable}
                  </div>
                </div>

                <div className="px-6 pt-4 shrink-0">
                  <div className="text-[clamp(30px,3.4vw,44px)] font-sans font-black leading-[0.98] tracking-[-0.03em]">
                    {s.title}
                  </div>
                  <div className="text-[12px] opacity-65 font-mono uppercase tracking-[0.18em] mt-1.5">
                    {s.short}
                  </div>
                </div>

                <div className="px-6 pt-4 flex-1 min-h-0">
                  <div
                    className="relative h-full rounded-2xl overflow-hidden"
                    style={{
                      background: `linear-gradient(160deg, ${s.color}22, rgba(0,0,0,0.4))`,
                      border: `1px solid ${s.color}33`,
                    }}
                  >
                    {s.visual}
                  </div>
                </div>

                <div className="px-6 pt-3 pb-5 shrink-0">
                  <p className="text-[12.5px] leading-[1.5] opacity-75">{s.long}</p>
                  <div
                    className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] font-mono opacity-60 mt-3 pt-3"
                    style={{ borderTop: `1px solid ${s.color}22` }}
                  >
                    <span>Stack</span>
                    <span className="truncate ml-3">{s.tool}</span>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Footer progress */}
        <div className="px-5 sm:px-8 py-4 shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-60 shrink-0">
              Scroll
            </span>
            <div className="flex-1 h-[3px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <motion.div
                className="h-full"
                style={{
                  background: "linear-gradient(90deg, #f4a6c0, #ffb997, #f6e7cb, #a8d8c9, #b8b5e6)",
                  backgroundSize: "200% 100%",
                  transformOrigin: "left",
                  scaleX: scrollYProgress,
                }}
              />
            </div>
            <span className="text-[10px] font-mono tabular-nums opacity-60 shrink-0">
              {String(Math.round(scrollYProgress.get() * 100)).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- visuals ---------- */

function ResearchVisual() {
  return (
    <div className="relative w-full h-full p-3 flex flex-col gap-1.5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="h-6 w-6 rounded-full shrink-0"
            style={{ background: "#f4a6c0", opacity: 0.4 + i * 0.15 }}
          />
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <motion.div
              className="h-full"
              style={{ background: "#f4a6c0", boxShadow: "0 0 8px #f4a6c0" }}
              animate={{ width: ["30%", "92%", "30%"] }}
              transition={{ duration: 4 + i, repeat: Infinity }}
            />
          </div>
          <span className="text-[8px] font-mono opacity-50">0{i + 1}</span>
        </div>
      ))}
      <div className="mt-auto grid grid-cols-3 gap-1.5">
        {["Heuristics", "Interviews", "Surveys"].map((t) => (
          <div
            key={t}
            className="rounded-md border px-1.5 py-1 text-[8px] uppercase tracking-[0.16em] font-mono text-center opacity-80 truncate"
            style={{ borderColor: "#f4a6c066", background: "#f4a6c022", color: "#f4a6c0" }}
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

function UXVisual() {
  return (
    <div className="relative w-full h-full p-3 flex items-center justify-center">
      <svg viewBox="0 0 320 220" className="w-full h-full">
        <defs>
          <linearGradient id="g-jtbd" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffb997" />
            <stop offset="100%" stopColor="#f4a6c0" />
          </linearGradient>
        </defs>
        {[
          [60, 110],
          [160, 60],
          [160, 160],
          [260, 110],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={22} fill="url(#g-jtbd)" opacity="0.95" />
            <circle cx={cx} cy={cy} r={28} fill="none" stroke="#ffb997" strokeWidth="1" opacity="0.4" />
            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              fontSize="13"
              fill="white"
              fontFamily="ui-monospace, monospace"
              fontWeight="bold"
            >
              {i + 1}
            </text>
            {i < 3 && (
              <line
                x1={cx + 22}
                y1={cy}
                x2={[60, 160, 160, 260][i + 1] - 22}
                y2={[110, 60, 160, 110][i + 1]}
                stroke="url(#g-jtbd)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

function LoFiVisual() {
  return (
    <div className="relative w-full h-full p-3">
      <div className="grid grid-cols-3 gap-1.5 h-[calc(100%-22px)]">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, repeat: Infinity, repeatDelay: 4, duration: 0.6 }}
            className="rounded-md border p-1.5 flex flex-col gap-1"
            style={{
              borderColor: i === 4 ? "#f6e7cb" : "rgba(255,255,255,0.1)",
              background: i === 4 ? "#f6e7cb22" : "rgba(255,255,255,0.04)",
              boxShadow: i === 4 ? "0 0 12px #f6e7cb66" : "none",
            }}
          >
            <div className="h-1.5 w-1/2 rounded" style={{ background: "#f6e7cb", opacity: 0.9 }} />
            <div className="h-1 w-full rounded bg-white/10" />
            <div className="h-1 w-3/4 rounded bg-white/10" />
            <div className="mt-auto h-2.5 rounded bg-white/8" />
          </motion.div>
        ))}
      </div>
      <div className="absolute bottom-2 left-3 right-3 text-[8px] font-mono uppercase tracking-[0.16em] opacity-70 flex items-center justify-between">
        <span>10 variants</span>
        <span style={{ color: "#f6e7cb" }}>curated</span>
      </div>
    </div>
  );
}

function HiFiVisual() {
  return (
    <div className="relative w-full h-full p-3 flex items-center justify-center">
      <motion.div
        className="relative w-[80%] aspect-[16/10] rounded-xl border overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #b8b5e6, #a8d8c9)",
          borderColor: "#b8b5e666",
          boxShadow: "0 20px 40px rgba(27,77,255,0.3)",
        }}
        animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <div className="absolute top-2 left-2 right-2 flex gap-1">
          <div className="h-1 flex-1 rounded-full bg-white/30" />
          <div className="h-1 w-1/3 rounded-full bg-white/15" />
        </div>
        <div className="absolute inset-x-2 bottom-2 grid grid-cols-3 gap-1.5">
          <div className="h-8 rounded-sm bg-white/25" />
          <div className="h-8 rounded-sm bg-white/40" />
          <div className="h-8 rounded-sm bg-white/15" />
        </div>
      </motion.div>
    </div>
  );
}

function ShipVisual() {
  return (
    <div className="relative w-full h-full p-3">
      <div className="text-[8px] font-mono uppercase tracking-[0.2em] opacity-70 flex justify-between">
        <span>Spec v1.4</span>
        <span style={{ color: "#a8d8c9" }}>live</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          ["rest", "200"],
          ["md", "744"],
          ["lg", "1200"],
        ].map(([n, w]) => (
          <div key={n} className="rounded-md border p-1.5 flex flex-col gap-0.5" style={{ borderColor: "#a8d8c933", background: "#a8d8c911" }}>
            <div className="text-[8px] font-mono opacity-60 uppercase">{n}</div>
            <div className="text-[14px] font-black" style={{ color: "#a8d8c9" }}>
              {w}
            </div>
            <div className="flex gap-0.5 mt-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-0.5 flex-1 rounded"
                  style={{
                    background: i < 4 ? "#a8d8c9" : "rgba(255,255,255,0.1)",
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <div className="h-1.5 flex-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
          <motion.div
            className="h-full"
            style={{ background: "#a8d8c9", boxShadow: "0 0 8px #a8d8c9" }}
            animate={{ width: ["10%", "92%", "10%"] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
        <span className="text-[8px] font-mono opacity-60">handoff</span>
      </div>
    </div>
  );
}

function AuditVisual() {
  return (
    <div className="relative w-full h-full p-3">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { v: 94, c: "#f4a6c0", l: "WCAG" },
          { v: 71, c: "#f6e7cb", l: "Perf" },
          { v: 88, c: "#b8b5e6", l: "SEO" },
        ].map((m) => (
          <div key={m.l} className="rounded-md border p-1.5 flex flex-col items-center gap-1" style={{ borderColor: `${m.c}33`, background: `${m.c}11` }}>
            <div className="relative h-10 w-10">
              <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke={m.c}
                  strokeWidth="3"
                  strokeDasharray="88"
                  initial={{ strokeDashoffset: 88 }}
                  animate={{ strokeDashoffset: 88 - (88 * m.v) / 100 }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                  strokeLinecap="round"
                  style={{ filter: `drop-shadow(0 0 4px ${m.c})` }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[12px] font-black">
                {m.v}
              </div>
            </div>
            <div className="text-[8px] font-mono uppercase tracking-[0.16em] opacity-70" style={{ color: m.c }}>
              {m.l}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-md border p-1.5 text-[9px] font-mono opacity-80 leading-tight" style={{ borderColor: "#f4a6c033", background: "#f4a6c011" }}>
        <span style={{ color: "#f4a6c0" }}>12</span> friction points found
      </div>
    </div>
  );
}