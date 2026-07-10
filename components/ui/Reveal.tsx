"use client";

import type { ElementType } from "react";
import { useReveal } from "@/hooks/useReveal";
import { clsx } from "@/lib/clsx";

type Props = {
  as?: ElementType;
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
};

/**
 * Wraps children with the "reveal" (or "reveal-stagger") animation
 * that fires once on first scroll into view. Server-renderable as
 * a wrapper; the actual IntersectionObserver lives in the hook.
 */
export function Reveal({
  as = "div",
  children,
  className,
  stagger = false,
}: Props) {
  const ref = useReveal<HTMLDivElement>();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={clsx(stagger ? "reveal-stagger" : "reveal", className)}
    >
      {children}
    </Tag>
  );
}