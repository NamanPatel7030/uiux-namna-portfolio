"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

/**
 * Reveal text on scroll. Each word (or character, when `chars` is true)
 * springs up from beneath a clip mask with a stagger.
 */
export function TextReveal<T extends keyof HTMLElementTagNameMap = "span">({
  children,
  className = "",
  delay = 0,
  stagger = 0.04,
  as,
  once = true,
  mode = "words", // "words" | "chars" | "lines"
}: {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: T;
  once?: boolean;
  mode?: "words" | "chars" | "lines";
}) {
  const Tag = (as ?? "span") as React.ElementType;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, margin: "-12% 0px -10% 0px" });

  const items =
    mode === "chars"
      ? Array.from(children)
      : mode === "lines"
      ? children.split("\n")
      : children.split(" ");

  return (
    <Tag ref={ref as React.Ref<unknown>} className={className}>
      {items.map((item, i) => (
        <span key={i} className="reveal-mask align-baseline">
          <motion.span
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.9,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ display: "inline-block" }}
          >
            {item}
            {mode === "words" && i < items.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
