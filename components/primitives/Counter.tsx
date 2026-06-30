"use client";

import { useInView, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Animated counter that tweens to a target value when scrolled into view.
 * Optional `decimals` and a `suffix` (e.g. "+", "%", "M").
 */
export function Counter({
  to,
  from = 0,
  duration = 1.6,
  decimals = 0,
  suffix = "",
  prefix = "",
  className = "",
}: {
  to: number;
  from?: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const e = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - e, 3);
      setVal(from + (to - from) * eased);
      if (e < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, from, duration]);

  return (
    <motion.span ref={ref} className={className}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </motion.span>
  );
}