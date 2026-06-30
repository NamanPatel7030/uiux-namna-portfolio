"use client";

import { motion } from "motion/react";
import { Counter } from "../primitives/Counter";
import { TextReveal } from "../primitives/TextReveal";

const STATS = [
  { v: 4, suffix: "+", label: "Years designing", sub: "responsive, scalable UIs" },
  { v: 32, suffix: "", label: "Products shipped", sub: "from 0→1 to scale" },
  { v: 71, suffix: "", label: "Avg NPS lift", sub: "post-redesign across 9 audits" },
  { v: 12, suffix: "", label: "UX audits", sub: "e-com, SaaS, fintech" },
];

export function Stats() {
  return (
    <section className="scene relative px-5 sm:px-8 py-24">
      <div className="max-w-[1280px] mx-auto">
        <div className="rounded-[32px] glass overflow-hidden relative">
          <div
            aria-hidden
            className="absolute inset-0 -z-0"
            style={{
              background:
                "radial-gradient(60% 80% at 0% 0%, var(--accent-a)33, transparent 60%), radial-gradient(60% 80% at 100% 100%, var(--accent-b)33, transparent 60%)",
            }}
          />
          <div className="relative z-10 p-6 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/45">
                05 · Impact
              </div>
              <h2 className="font-sans font-bold tracking-[-0.03em] text-[clamp(36px,6vw,72px)] leading-[0.95] mt-3">
                <TextReveal>Numbers don't</TextReveal>{" "}
                <span className="font-display italic text-gradient">lie</span>
                <TextReveal delay={0.15}>.</TextReveal>
              </h2>
              <p className="mt-5 max-w-[480px] text-[14px] leading-relaxed text-white/65">
                What four years of product design looks like when AI augments
                every step from research to hand-off  -  and the team measures
                what matters.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-white/8 bg-black/30 backdrop-blur p-4 sm:p-5 flex flex-col gap-1"
                >
                  <div className="font-display italic text-[clamp(40px,5vw,68px)] leading-none text-gradient">
                    <Counter to={s.v} suffix={s.suffix} />
                  </div>
                  <div className="text-[12px] font-semibold">{s.label}</div>
                  <div className="text-[11px] text-white/55 leading-snug">{s.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}