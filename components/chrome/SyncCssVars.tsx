"use client";

import { useEffect } from "react";
import { usePalette } from "@/lib/types";

/**
 * Subscribes to the live palette store and writes CSS variables on the
 * root element, plus toggles a `.theme-light` class. Mount this once
 * near the top of the page so any change in the playground instantly
 * paints the rest of the app.
 */
export function SyncCssVars() {
  const colors = usePalette((s) => s.colors);
  const intensity = usePalette((s) => s.intensity);
  const grain = usePalette((s) => s.grain);
  const glass = usePalette((s) => s.glass);
  const motion = usePalette((s) => s.motion);
  const radius = usePalette((s) => s.radius);
  const theme = usePalette((s) => s.theme);

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--accent-a", colors.a);
    r.style.setProperty("--accent-b", colors.b);
    r.style.setProperty("--accent-c", colors.c);
    r.style.setProperty("--accent-d", colors.d);
    r.style.setProperty("--accent-e", colors.e);
    r.style.setProperty("--mesh-intensity", String(intensity));
    r.style.setProperty("--grain-opacity", String(grain));
    r.style.setProperty("--glass-blur", `${18 * glass}px`);
    r.style.setProperty("--glass-blur-strong", `${28 * glass}px`);
    r.style.setProperty("--motion-multiplier", String(motion));
    r.style.setProperty("--radius-scale", `${radius}px`);
  }, [colors, intensity, grain, glass, motion, radius]);

  useEffect(() => {
    const r = document.documentElement;
    r.classList.toggle("theme-light", theme === "light");
  }, [theme]);

  return null;
}
