"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef } from "react";

/**
 * Magnetic element. On hover the element drifts toward the cursor up to
 * a `strength` factor (0-1). On leave it springs back.
 *
 * Wrap an interactive element and pass cursor state via `data-cursor`
 * so the custom cursor picks up the right state.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className = "",
  cursor = "cta",
  cursorLabel,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  cursor?: string;
  cursorLabel?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    x.set(mx * strength);
    y.set(my * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Tag forward
  const MotionTag = motion.create(Tag as React.ElementType) as React.ComponentType<
    React.HTMLAttributes<HTMLElement> & {
      ref?: React.Ref<HTMLElement>;
      "data-cursor"?: string;
      "data-cursor-label"?: string;
      className?: string;
    }
  >;

  return (
    <MotionTag
      ref={ref as React.Ref<HTMLDivElement>}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor={cursor}
      data-cursor-label={cursorLabel}
      className={className}
      style={{ x: sx, y: sy, display: "inline-block" }}
    >
      {children}
    </MotionTag>
  );
}