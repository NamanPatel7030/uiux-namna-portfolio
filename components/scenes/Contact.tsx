"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Magnetic } from "../primitives/Magnetic";
import { TextReveal } from "../primitives/TextReveal";

/**
 * Big CTA + easter eggs:
 *   - "wow" anywhere on the page → confetti burst here
 *   - "P" key → smooth-scroll to playground
 *   - "C" key → cycle accent palette
 *   - Clicking the big "let's build" 5× quickly → spawns particles
 */
export function Contact() {
  const [confettiKey, setConfettiKey] = useState(0);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    let buffer = "";
    let bufferT = 0;
    const onKey = (e: KeyboardEvent) => {
      // buffer-based trigger: type "wow" anywhere
      if (/^[a-zA-Z]$/.test(e.key)) {
        if (Date.now() - bufferT > 800) buffer = "";
        buffer = (buffer + e.key.toLowerCase()).slice(-3);
        bufferT = Date.now();
        if (buffer === "wow") {
          setConfettiKey((k) => k + 1);
          buffer = "";
        }
      }
      // single-key shortcuts
      if (e.key.toLowerCase() === "p" && !e.metaKey && !e.ctrlKey) {
        document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.key.toLowerCase() === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        // dynamic import to avoid SSR
        import("@/lib/types").then(({ usePalette }) => {
          usePalette.getState().toggleTheme();
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleBigClick = () => {
    setClicks((c) => {
      const n = c + 1;
      if (n % 5 === 0) setConfettiKey((k) => k + 1);
      return n;
    });
  };

  return (
    <section
      id="contact"
      className="scene relative px-5 sm:px-8 py-32 overflow-hidden"
    >
      <Confetti keyId={confettiKey} />

      <div className="max-w-[1280px] mx-auto">
        <div className="glass rounded-[36px] relative overflow-hidden p-8 sm:p-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-0"
            style={{
              background:
                "radial-gradient(40% 60% at 0% 0%, var(--accent-a)44, transparent 60%), radial-gradient(50% 60% at 100% 100%, var(--accent-b)44, transparent 60%), radial-gradient(40% 60% at 100% 0%, var(--accent-c)33, transparent 60%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center gap-10">
            <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/55">
              07 · Let's build
            </div>

            <h2 className="font-sans font-bold tracking-[-0.05em] leading-[0.92] text-[clamp(56px,12vw,180px)]">
              <TextReveal>Got</TextReveal>{" "}
              <span className="font-display italic text-gradient">something</span>
              <br />
              <TextReveal delay={0.15}>to ship?</TextReveal>
            </h2>

            <p className="max-w-[560px] text-[15px] sm:text-[17px] leading-relaxed text-white/70">
              I take on a small number of engagements per quarter  -  products,
              audits, or design-system rescues. 20-min intro, no pitch deck,
              just a real conversation.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <Magnetic strength={0.45} cursor="cta" cursorLabel="yes, talk">
                <a
                  href="mailto:hello@namangundaniya.com"
                  onClick={handleBigClick}
                  className="glass-strong rounded-full px-7 py-4 text-[14px] font-mono uppercase tracking-[0.22em] flex items-center gap-3 glow"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  <span className="block h-2 w-2 rounded-full bg-[var(--accent-e)]" />
                  hello@namangundaniya.com
                  <span className="text-[var(--accent-d)]">→</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.3} cursor="link" cursorLabel="book call">
                <a
                  href="#"
                  className="rounded-full px-6 py-4 text-[14px] font-mono uppercase tracking-[0.22em] flex items-center gap-3 border border-white/20 hover:border-white/45"
                >
                  Book a 20-min intro
                </a>
              </Magnetic>
            </div>

            {/* Easter eggs hint */}
            <div className="mt-6 text-[10px] font-mono uppercase tracking-[0.28em] text-white/40 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <span>Tip · press P to jump to the playground</span>
              <span className="text-[var(--accent-d)]">✦</span>
              <span>Tip · type "wow" anywhere</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 text-[11px] font-mono uppercase tracking-[0.22em] text-white/45">
          <div className="flex items-center gap-3">
            <span className="block h-1.5 w-1.5 rounded-full bg-[var(--accent-e)] animate-pulse" />
            <span>Naman Gundaniya · {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-5">
            {[
              ["LinkedIn", "#"],
              ["Dribbble", "#"],
              ["Read.cv", "#"],
              ["X / Twitter", "#"],
              ["Are.na", "#"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                data-cursor="link"
                data-cursor-label={label.toLowerCase()}
                className="uline"
              >
                {label}
              </a>
            ))}
          </div>
          <div className="text-white/35">
            Built with Next.js · motion · three.js · way too much coffee
          </div>
        </footer>
      </div>
    </section>
  );
}

/**
 * Confetti spawner. Renders absolutely-positioned, animated divs that
 * fall + spin. Triggers via a key prop change so the parent can re-mount.
 */
function Confetti({ keyId }: { keyId: number }) {
  const [pieces, setPieces] = useState<{ x: number; r: number; c: string; d: number }[]>([]);
  useEffect(() => {
    if (!keyId) return;
    const colors = ["var(--accent-a)", "var(--accent-b)", "var(--accent-c)", "var(--accent-d)", "var(--accent-e)"];
    setPieces(
      Array.from({ length: 90 }).map(() => ({
        x: Math.random() * 100,
        r: Math.random() * 360,
        c: colors[Math.floor(Math.random() * colors.length)],
        d: 1200 + Math.random() * 1400,
      }))
    );
    const t = setTimeout(() => setPieces([]), 3000);
    return () => clearTimeout(t);
  }, [keyId]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      <AnimatePresence>
        {pieces.map((p, i) => (
          <motion.span
            key={`${keyId}-${i}`}
            initial={{ y: -40, x: `${p.x}vw`, rotate: p.r, opacity: 1 }}
            animate={{ y: "110vh", rotate: p.r + 720, opacity: 0 }}
            transition={{ duration: p.d / 1000, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 block h-2 w-3 rounded-sm"
            style={{ background: p.c }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}