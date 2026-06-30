"use client";

import { motion } from "motion/react";
import { TextReveal } from "../primitives/TextReveal";

/**
 * Story scene  -  a quiet, personal section between the loud Works grid
 * and the playful Playground. Sets context: who Naman is, what he
 * believes, and how he shows up.
 *
 * The visual idea is a magazine spread with a portrait-style avatar
 * built from gradients and a column of "principles" that flip in.
 */
export function Story() {
  return (
    <section className="scene relative px-5 sm:px-8 py-28">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
        {/* Avatar panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10"
          data-cursor="view"
          data-cursor-label="that's me"
        >
          {/* Gradient avatar */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 30% 30%, var(--accent-a)cc, transparent 60%), radial-gradient(60% 60% at 70% 70%, var(--accent-b)aa, transparent 60%), radial-gradient(50% 50% at 80% 20%, var(--accent-c)88, transparent 60%), linear-gradient(135deg, var(--accent-d)55, transparent)",
            }}
          />
          {/* Soft noise */}
          <div
            aria-hidden
            className="absolute inset-0 mix-blend-overlay opacity-30"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
            }}
          />
          {/* Taglines */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
            <div className="glass rounded-full px-3 py-1.5 self-start text-[10px] font-mono uppercase tracking-[0.28em]">
              NG · Naman Gundaniya
            </div>
            <div className="glass-strong rounded-2xl p-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/55">
                Currently
              </div>
              <div className="font-display italic text-[20px] leading-snug mt-1">
                Designing calm interfaces that move metrics, somewhere with
                strong wifi.
              </div>
            </div>
          </div>
          {/* Floating chips */}
          <motion.div
            className="absolute top-6 right-6 glass rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.22em]"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ⚡ AI · native
          </motion.div>
          <motion.div
            className="absolute top-1/2 left-6 glass rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.22em]"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            ☕ Fueled by chai
          </motion.div>
        </motion.div>

        {/* Story text */}
        <div className="flex flex-col gap-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/45">
            03 · The Story
          </div>
          <h2 className="font-sans font-bold tracking-[-0.03em] text-[clamp(36px,6vw,72px)] leading-[0.95]">
            <TextReveal>I design like</TextReveal>{" "}
            <span className="font-display italic text-gradient">an engineer</span>
            <TextReveal delay={0.15}>, ship like</TextReveal>{" "}
            <span className="font-display italic text-gradient">a founder</span>
            <TextReveal delay={0.3}>.</TextReveal>
          </h2>

          <div className="text-[15px] leading-relaxed text-white/70 max-w-[640px]">
            <p>
              I started designing pixels in college, learned to ship code at my
              first startup, and never went back. Today I work with founding
              teams and product orgs who need someone who can move between a
              30-min research call, a LLM-generated wireframe variant, and a
              Figma token handoff  -  all in the same afternoon.
            </p>
            <p className="mt-4">
              Four years in, the through-line is the same: I care about the
              details that don't show up in a screenshot. The way a card
              springs. The empty state nobody designs. The audit finding that
              unlocks a 12-point lift.
            </p>
          </div>

          {/* Principles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
            {[
              {
                k: "01",
                t: "Research before pixels",
                s: "Two hours of interviews beats two days of guessing.",
              },
              {
                k: "02",
                t: "AI as a teammate, not a crutch",
                s: "10× variants in 10 min  -  then curate, don't ship noise.",
              },
              {
                k: "03",
                t: "Systems > screens",
                s: "Tokens, components, motion. Build the kit, then assemble.",
              },
              {
                k: "04",
                t: "Measure what matters",
                s: "If it doesn't move a metric, it didn't ship.",
              },
            ].map((p, i) => (
              <motion.div
                key={p.k}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ delay: i * 0.06 }}
                className="glass rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.28em]"
                    style={{ color: ["var(--accent-a)", "var(--accent-b)", "var(--accent-c)", "var(--accent-d)"][i] }}
                  >
                    {p.k}
                  </span>
                  <span className="font-display italic text-[22px] leading-none text-white/85">
                    “
                  </span>
                </div>
                <div className="text-[14px] font-semibold mt-2">{p.t}</div>
                <div className="text-[12px] text-white/55 mt-1">{p.s}</div>
              </motion.div>
            ))}
          </div>

          {/* Stack ticker */}
          <div className="flex flex-wrap gap-2 mt-2 text-[10px] font-mono uppercase tracking-[0.22em]">
            {[
              "Figma",
              "Next.js",
              "TypeScript",
              "Motion",
              "Rive",
              "Relume",
              "V0",
              "Claude",
              "GPT",
              "Maze",
              "Hotjar",
              "Notion",
              "Dovetail",
            ].map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 px-2.5 py-1 text-white/55 hover:text-white/85 hover:border-white/30 transition-colors"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}