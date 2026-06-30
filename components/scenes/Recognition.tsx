"use client";

import { motion } from "motion/react";
import { Marquee } from "../primitives/Marquee";
import { TextReveal } from "../primitives/TextReveal";

type Quote = {
  body: string;
  who: string;
  role: string;
  accent: string;
};

const QUOTES: Quote[] = [
  {
    body:
      "Naman redesigned our entire onboarding in 6 weeks and shipped a system our team still uses. He's the rare designer who actually moves metrics.",
    who: "Riya M.",
    role: "Head of Product · Clarity",
    accent: "var(--accent-a)",
  },
  {
    body:
      "I've never seen a designer use AI this well  -  every step from research to hi-fi was tighter and faster than the last.",
    who: "Arjun P.",
    role: "Founder · Helio",
    accent: "var(--accent-c)",
  },
  {
    body:
      "The audit alone was worth 6 months of work. We found 12 issues we'd been staring past for a year.",
    who: "Sara K.",
    role: "COO · Trace",
    accent: "var(--accent-d)",
  },
  {
    body:
      "Mira's calm feel  -  Naman obsessed over every micro-interaction. Patients notice. They tell us.",
    who: "Dr. N. Verma",
    role: "Clinical Director · Mira",
    accent: "var(--accent-b)",
  },
];

const AWARDS = [
  "Awwwards SOTD",
  "CSS Design Awards",
  "FWA",
  "Product Hunt · #1",
  "UX Design Awards · Shortlist",
  "Webby Honoree",
  "CSSDA · UI Design",
  "Lapa · Featured",
];

export function Recognition() {
  return (
    <section id="recognition" className="scene relative py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mb-12 flex items-end justify-between gap-6">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/45">
            06 · Recognition
          </div>
          <h2 className="font-sans font-bold tracking-[-0.03em] text-[clamp(36px,6vw,72px)] leading-[0.95] mt-3">
            <TextReveal>What people</TextReveal>{" "}
            <span className="font-display italic text-gradient">say back</span>
            <TextReveal delay={0.15}>.</TextReveal>
          </h2>
        </div>
        <p className="max-w-[420px] text-[14px] leading-relaxed text-white/60 hidden md:block">
          Real notes from real collaborators. No AI-generated testimonials  - 
          just the good stuff I keep in my inbox.
        </p>
      </div>

      {/* Quotes grid */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
        {QUOTES.map((q, i) => (
          <motion.figure
            key={q.who}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl p-7 sm:p-8 relative overflow-hidden"
          >
            <div
              aria-hidden
              className="absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-50 pointer-events-none"
              style={{ background: q.accent }}
            />
            <span
              className="font-display italic text-[64px] leading-none block mb-2"
              style={{ color: q.accent }}
            >
              “
            </span>
            <blockquote className="font-display italic text-[clamp(18px,2.4vw,26px)] leading-[1.35] text-white/90">
              {q.body}
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between">
              <div>
                <div className="text-[13px] font-semibold">{q.who}</div>
                <div className="text-[11px] text-white/55 font-mono uppercase tracking-[0.18em]">
                  {q.role}
                </div>
              </div>
              <div
                className="h-9 w-9 rounded-full grid place-items-center text-[11px] font-bold text-[var(--ink)]"
                style={{ background: q.accent }}
              >
                {q.who.split(" ")[0][0]}
                {q.who.split(" ").slice(-1)[0][0]}
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Awards marquee */}
      <div className="border-y border-white/10 py-6">
        <Marquee speed={32}>
          {AWARDS.map((a) => (
            <span
              key={a}
              className="px-8 font-display italic text-[clamp(20px,3vw,36px)] text-white/40 whitespace-nowrap"
            >
              {a}
              <span className="text-[var(--accent-d)] px-4">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}