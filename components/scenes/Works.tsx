"use client";

import { motion } from "motion/react";
import { TiltCard } from "../primitives/TiltCard";
import { TextReveal } from "../primitives/TextReveal";
import { Marquee } from "../primitives/Marquee";

type Project = {
  no: string;
  title: string;
  client: string;
  type: string;
  year: string;
  tags: string[];
  metric: { label: string; value: string }[];
  description: string;
  preview: React.ReactNode;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    no: "01",
    title: "Clarity",
    client: "AI workspace · Series A",
    type: "End-to-end product design",
    year: "2026",
    tags: ["Product design", "AI flows", "Design system"],
    metric: [
      { label: "Activation", value: "+38%" },
      { label: "Time-to-value", value: "-62%" },
      { label: "NPS", value: "71" },
    ],
    description:
      "Rebuilt the first-run experience for an AI workspace. Pair-designed with the founding team  -  research to ship in 9 weeks.",
    preview: <ClarityPreview />,
    accent: "var(--accent-a)",
  },
  {
    no: "02",
    title: "Helio",
    client: "B2B solar ops platform",
    type: "Dashboard redesign + design system",
    year: "2025",
    tags: ["Enterprise UX", "Data viz", "Systems"],
    metric: [
      { label: "Support tickets", value: "-44%" },
      { label: "Onboarding time", value: "-31%" },
      { label: "Tokens shipped", value: "112" },
    ],
    description:
      "Replaced a 6-year-old dashboard with a modular system. Ops teams stopped needing tribal knowledge to find any screen.",
    preview: <HelioPreview />,
    accent: "var(--accent-c)",
  },
  {
    no: "03",
    title: "Mira",
    client: "Mental health companion",
    type: "Mobile · iOS + Android",
    year: "2025",
    tags: ["Mobile UX", "Motion", "Accessibility"],
    metric: [
      { label: "Daily active", value: "+54%" },
      { label: "Store rating", value: "4.8★" },
      { label: "WCAG", value: "AAA" },
    ],
    description:
      "An empathetic companion app. Every micro-interaction was designed to feel calm  -  and accessibility was non-negotiable.",
    preview: <MiraPreview />,
    accent: "var(--accent-b)",
  },
  {
    no: "04",
    title: "Trace",
    client: "D2C fashion brand",
    type: "Conversion & UX audit",
    year: "2024",
    tags: ["Audit", "Growth", "A/B"],
    metric: [
      { label: "Checkout CVR", value: "+27%" },
      { label: "AOV", value: "+18%" },
      { label: "Returns", value: "-22%" },
    ],
    description:
      "Heuristic + analytics audit of a Shopify storefront. Shipped a 30-day fix roadmap with 14 experiments.",
    preview: <TracePreview />,
    accent: "var(--accent-d)",
  },
];

const CLIENTS = [
  "Clarity",
  "Helio",
  "Mira",
  "Trace",
  "Northwave",
  "Lumen",
  "Fold",
  "Carta",
  "Atlas",
  "Verve",
  "Pivot",
  "Quartz",
];

/**
 * Selected work. Each card tilts with the cursor, opens an
 * animated preview on hover, and surfaces metrics with motion.
 *
 * Above the cards: a quiet stack of industries served.
 * Below: an endless client marquee.
 */
export function Works() {
  return (
    <section id="works" className="scene relative px-5 sm:px-8 py-32">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/45">
              02 · Selected Work · 2024-2026
            </div>
            <h2 className="font-sans font-bold tracking-[-0.03em] text-[clamp(36px,7vw,84px)] leading-[0.95] mt-3 max-w-[18ch]">
              <TextReveal>Things that</TextReveal>{" "}
              <span className="font-display italic text-gradient">actually shipped</span>
              <TextReveal delay={0.15}>.</TextReveal>
            </h2>
          </div>
          <p className="max-w-[420px] text-[14px] leading-relaxed text-white/60">
            A snapshot of recent engagements. Each started with a question,
            finished with a working product  -  and a metric the team cares
            about.
          </p>
        </div>

        {/* Industries ribbon */}
        <div className="flex flex-wrap items-center gap-2 mb-10 text-[11px] font-mono uppercase tracking-[0.22em]">
          <span className="text-white/45">Sectors</span>
          {["SaaS", "Fintech", "Climate", "Health", "D2C", "AI tooling", "Dev tools"].map(
            (s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-full px-3 py-1.5"
              >
                {s}
              </motion.span>
            )
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.no} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>

      {/* Client marquee */}
      <div className="mt-24 border-y border-white/10 py-8">
        <Marquee speed={36}>
          {CLIENTS.map((c) => (
            <span
              key={c}
              className="px-10 font-display italic text-[clamp(28px,4vw,52px)] text-white/30 whitespace-nowrap"
            >
              {c}
              <span className="text-[var(--accent-d)] px-4">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function ProjectCard({ p, flip }: { p: Project; flip?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${flip ? "md:mt-16" : ""}`}
    >
      <TiltCard intensity={10} cursor="view" cursorLabel="open case">
        <div className="glass rounded-3xl overflow-hidden">
          {/* Preview surface */}
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/8">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `radial-gradient(120% 80% at 30% 30%, ${p.accent}33, transparent 60%), linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0))`,
              }}
            />
            <div className="absolute inset-0">{p.preview}</div>
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="glass rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.22em]">
                {p.no} · {p.year}
              </div>
              <div
                className="glass rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.22em]"
                style={{ color: p.accent }}
              >
                {p.type}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-7 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/50">
                  {p.client}
                </div>
                <h3
                  className="font-sans font-bold text-[clamp(28px,4vw,44px)] leading-[0.95] tracking-[-0.025em] mt-1"
                  style={{ color: p.accent }}
                >
                  {p.title}
                </h3>
              </div>
              <div className="shrink-0 flex items-center gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 px-2 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-white/55"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-[14px] leading-relaxed text-white/70">{p.description}</p>

            <div className="grid grid-cols-3 gap-3">
              {p.metric.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-3"
                >
                  <div
                    className="font-display italic text-[clamp(22px,2.6vw,30px)] leading-none"
                    style={{ color: p.accent }}
                  >
                    {m.value}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/55 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <a
                href="#contact"
                data-cursor="cta"
                data-cursor-label="talk shop"
                className="text-[12px] font-mono uppercase tracking-[0.22em] flex items-center gap-2 uline"
                style={{ color: p.accent }}
              >
                Read case study
                <span>→</span>
              </a>
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40">
                4-9 wk engagements
              </span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

/* ---------- previews ---------- */

function ClarityPreview() {
  return (
    <div className="absolute inset-0 p-12">
      <div className="h-full w-full rounded-2xl border border-white/10 bg-black/30 overflow-hidden grid grid-cols-[180px_1fr]">
        <div className="border-r border-white/8 p-3 flex flex-col gap-2">
          <div className="h-2 w-3/4 rounded bg-white/15" />
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-6 rounded-md border border-white/8 bg-white/[0.04] flex items-center px-2 gap-2"
              style={{ opacity: i === 1 ? 1 : 0.7 }}
            >
              <div className="h-1.5 w-1.5 rounded-full" style={{ background: i === 1 ? "var(--accent-a)" : "rgba(255,255,255,0.3)" }} />
              <div className="h-1.5 flex-1 rounded bg-white/10" />
            </div>
          ))}
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <motion.div
              className="h-7 px-3 rounded-md flex items-center gap-1.5"
              style={{ background: "var(--accent-a)" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="h-1.5 w-1.5 rounded-full bg-white" />
              <span className="text-[10px] font-mono uppercase text-white">Ask AI</span>
            </motion.div>
            <div className="h-7 px-3 rounded-md border border-white/10 bg-white/5" />
          </div>
          <div className="flex-1 rounded-lg border border-white/10 p-3 flex flex-col gap-2">
            <div className="h-1.5 w-2/3 rounded bg-white/15" />
            <div className="h-1.5 w-1/2 rounded bg-white/10" />
            <motion.div
              className="mt-auto h-12 rounded-md"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent-a), var(--accent-b))",
              }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function HelioPreview() {
  return (
    <div className="absolute inset-0 p-8">
      <div className="h-full grid grid-cols-4 grid-rows-4 gap-2">
        {Array.from({ length: 16 }).map((_, i) => {
          const big = [0, 1, 4, 5].includes(i);
          const peak = [2, 6, 10, 14].includes(i);
          return (
            <motion.div
              key={i}
              className="rounded-lg border border-white/8 bg-white/[0.04] overflow-hidden relative"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2 + (i % 4), repeat: Infinity }}
            >
              {big && (
                <svg viewBox="0 0 100 30" className="absolute inset-0 w-full h-full">
                  <motion.path
                    d="M0 25 L15 18 L30 20 L45 8 L60 12 L75 4 L90 9 L100 5"
                    fill="none"
                    stroke="var(--accent-c)"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                </svg>
              )}
              {peak && (
                <div className="absolute inset-0 flex items-end p-1.5 gap-0.5">
                  {[20, 60, 35, 80, 45, 95, 50].map((h, j) => (
                    <div
                      key={j}
                      className="flex-1 rounded-sm"
                      style={{
                        height: `${h}%`,
                        background: j === 5 ? "var(--accent-c)" : "rgba(184,181,230,0.4)",
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function MiraPreview() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4">
      <motion.div
        className="relative h-[80%] aspect-[9/16] rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent overflow-hidden p-2"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full rounded-[20px] bg-black/30 p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[8px] font-mono text-white/55">
            <span>9:41</span>
            <span>•••</span>
          </div>
          <div className="text-[11px] font-display italic text-white/85">Good morning, Sam.</div>
          <div className="rounded-xl border border-white/8 p-2 flex flex-col gap-1.5">
            <div className="h-1.5 w-3/4 rounded bg-white/15" />
            <div className="h-1.5 w-1/2 rounded bg-white/10" />
          </div>
          <motion.div
            className="mt-auto h-16 rounded-2xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-b), var(--accent-a))",
            }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white">
              Breathe
            </span>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="relative h-[70%] aspect-[9/16] rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent overflow-hidden p-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full rounded-[20px] bg-black/30 p-3 flex flex-col gap-2">
          <div className="text-[11px] font-display italic text-white/85">Today</div>
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/8 p-2 flex items-center gap-2"
            >
              <div
                className="h-5 w-5 rounded-full"
                style={{ background: ["var(--accent-b)", "var(--accent-d)", "var(--accent-e)"][i] }}
              />
              <div className="flex-1 flex flex-col gap-1">
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
                <div className="h-1.5 w-1/2 rounded bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function TracePreview() {
  return (
    <div className="absolute inset-0 p-12 flex items-end gap-2">
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t-md"
          style={{
            background: i === 9 ? "var(--accent-d)" : "rgba(255,255,255,0.18)",
          }}
          initial={{ height: "20%" }}
          animate={{ height: [`${20 + (i * 5) % 60}%`, `${60 + (i * 7) % 40}%`, `${20 + (i * 5) % 60}%`] }}
          transition={{ duration: 3 + (i % 3), repeat: Infinity }}
        />
      ))}
      <motion.div
        className="absolute top-8 left-8 right-8 glass rounded-full px-4 py-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em]"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>14 experiments</span>
        <span style={{ color: "var(--accent-d)" }}>+27% CVR</span>
      </motion.div>
    </div>
  );
}