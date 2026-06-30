"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Magnetic } from "../primitives/Magnetic";
import { usePalette } from "@/lib/types";

export function Nav() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const theme = usePalette((s) => s.theme);
  const toggleTheme = usePalette((s) => s.toggleTheme);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[120] bg-[var(--accent-a)]"
        style={{ scaleX: p }}
      />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-[110] px-5 sm:px-8 pt-4 flex items-center justify-between gap-3"
      >
        <Magnetic strength={0.25} cursor="link" cursorLabel="home">
          <a
            href="#top"
            className="glass rounded-full px-3.5 py-2 flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.22em]"
          >
            <span className="block h-2 w-2 rounded-full bg-[var(--accent-e)] shadow-[0_0_8px_var(--accent-e)]" />
            <span>Naman.</span>
            <span className="opacity-55">OS</span>
          </a>
        </Magnetic>

        <nav className="hidden md:flex glass rounded-full px-2 py-1.5 items-center gap-1 text-[12px] font-mono uppercase tracking-[0.18em]">
          {[
            ["Process", "#process"],
            ["Works", "#works"],
            ["Playground", "#playground"],
            ["Recognition", "#recognition"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <Magnetic key={href} strength={0.2} cursor="link" cursorLabel="open">
              <a
                href={href}
                className="rounded-full px-3 py-1.5 hover:bg-white/8 transition-colors"
              >
                {label}
              </a>
            </Magnetic>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.3} cursor="cta" cursorLabel="flip mode">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="glass rounded-full h-9 w-9 grid place-items-center text-[13px]"
              data-cursor="cta"
              data-cursor-label="flip mode"
            >
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                className="block"
              >
                {theme === "dark" ? "☾" : "☀"}
              </motion.span>
            </button>
          </Magnetic>
          <Magnetic strength={0.3} cursor="cta" cursorLabel="let's talk">
            <a
              href="#contact"
              className="glass-strong rounded-full px-4 py-2 text-[12px] font-mono uppercase tracking-[0.22em] flex items-center gap-2"
            >
              <span className="block h-1.5 w-1.5 rounded-full bg-[var(--accent-b)]" />
              Hire me
            </a>
          </Magnetic>
        </div>
      </motion.header>
    </>
  );
}
