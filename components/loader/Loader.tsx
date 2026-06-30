"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

const STEPS = [
  "Booting design OS",
  "Loading palette",
  "Spinning up gradients",
  "Calibrating motion",
  "Syncing cursor",
  "Unlocking scrolls",
];

/**
 * Boot loader. Pretends to install the portfolio like software.
 * Lasts ~2.4s then peels away to reveal the hero behind.
 */
export function Loader({ onDone }: { onDone?: () => void }) {
  const [pct, setPct] = useState(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const dur = 2200;
    let raf = 0;
    const tick = (t: number) => {
      const e = Math.min(1, (t - start) / dur);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - e, 3);
      setPct(Math.round(eased * 100));
      setStep(Math.min(STEPS.length - 1, Math.floor(eased * STEPS.length)));
      if (e < 1) raf = requestAnimationFrame(tick);
      else {
        setDone(true);
        setTimeout(() => onDone?.(), 600);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--ink)] text-[var(--paper)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <motion.div
              className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full opacity-60"
              style={{
                background:
                  "radial-gradient(circle, var(--accent-a), transparent 60%)",
                filter: "blur(60px)",
              }}
              animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-32 -right-32 h-[520px] w-[520px] rounded-full opacity-60"
              style={{
                background:
                  "radial-gradient(circle, var(--accent-b), transparent 60%)",
                filter: "blur(60px)",
              }}
              animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="w-[min(86vw,520px)] flex flex-col gap-6">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/55 font-mono">
              <span>NAMAN.OS</span>
              <span>v3.0.26 · build a26</span>
            </div>

            <div className="flex items-baseline gap-3 font-display text-[clamp(56px,11vw,128px)] leading-[0.95]">
              <span className="text-gradient">Naman</span>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-[var(--accent-d)]"
              >
                .
              </motion.span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1 h-[3px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="progress-meter"
                  style={{ width: `${pct}%`, height: "100%" }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <span className="font-mono text-sm tabular-nums w-12 text-right">
                {String(pct).padStart(3, "0")}%
              </span>
            </div>

            <div className="h-5 font-mono text-xs text-white/55 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="text-[var(--accent-c)]">→</span>{" "}
                  {STEPS[step]}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono">
              <div>4+ yrs</div>
              <div>AI · UX</div>
              <div>design audit</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}