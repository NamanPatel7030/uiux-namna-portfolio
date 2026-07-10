"use client";

import { useEffect, useRef } from "react";

/**
 * Adds an "active" class to whichever process step is currently
 * closest to the centre of the viewport. Used by the timeline section
 * to highlight one step at a time as the user scrolls.
 */
export function useProcessSteps() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const steps = Array.from(
      container.querySelectorAll<HTMLElement>(".process__step")
    );
    if (!steps.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((s) => s.classList.remove("active"));
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.6,
        rootMargin: "-20% 0px -40% 0px",
      }
    );

    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return containerRef;
}