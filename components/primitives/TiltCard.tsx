"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

/**
 * 3D tilt card with a glare that follows the cursor.
 * The card content is wrapped in a small depth layer; the glare rides
 * on top in `mix-blend-overlay` so it always reads against any palette.
 */
export function TiltCard({
  children,
  className = "",
  intensity = 14,
  cursor = "view",
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  cursor?: string;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sRx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sRy = useSpring(ry, { stiffness: 200, damping: 20 });
  const sMx = useSpring(mx, { stiffness: 200, damping: 20 });
  const sMy = useSpring(my, { stiffness: 200, damping: 20 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * intensity);
    rx.set((0.5 - py) * 2 * intensity);
    mx.set(px * 100);
    my.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
  };
  const onEnter = () => setHovered(true);

  const grad = useTransform(
    [sMx, sMy] as unknown as ReturnType<typeof useMotionValue<number>>[],
    (v: number[]) =>
      `radial-gradient(360px circle at ${v[0]}% ${v[1]}%, rgba(255,255,255,0.18), transparent 55%)`
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={onEnter}
      data-cursor={cursor}
      data-cursor-label={cursorLabel}
      style={{
        rotateX: sRx,
        rotateY: sRy,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className={`tilt relative will-change-transform ${className}`}
    >
      <div
        style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-[inherit] pointer-events-none mix-blend-overlay"
        style={{
          background: grad as unknown as string,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
    </motion.div>
  );
}