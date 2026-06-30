"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

/**
 * Infinite horizontal marquee. Renders the children twice so the
 * translateX(-50%) trick keeps the seam invisible.
 */
export function Marquee({
  children,
  className = "",
  speed = 28,
  pauseOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="marquee"
        style={{ animationDuration: `${speed}s` }}
        {...(pauseOnHover ? { onMouseEnter: (e) => ((e.currentTarget as HTMLElement).style.animationPlayState = "paused"), onMouseLeave: (e) => ((e.currentTarget as HTMLElement).style.animationPlayState = "running") } : {})}
      >
        {children}
        {children}
      </div>
    </div>
  );
}