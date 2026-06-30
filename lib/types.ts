/**
 * Live design OS state shared across the page so the playground (and
 * the rest of the experience) can mutate accent colors, theme, glass
 * strength, motion speed, etc., and the rest of the page reactively
 * re-renders against CSS variables.
 */
"use client";

import { create } from "zustand";

export type AccentKey = "a" | "b" | "c" | "d" | "e";
export type Theme = "dark" | "light";

export const ACCENT_DEFAULTS: Record<AccentKey, string> = {
  a: "#f4a6c0",  // Soft Rose
  b: "#ffb997",  // Soft Peach
  c: "#b8b5e6",  // Soft Lavender
  d: "#f6e7cb",  // Soft Cream
  e: "#a8d8c9",  // Soft Mint
};

export const ACCENT_NAMES: Record<AccentKey, string> = {
  a: "Rose",
  b: "Peach",
  c: "Lavender",
  d: "Cream",
  e: "Mint",
};

type PaletteState = {
  // core
  theme: Theme;
  colors: Record<AccentKey, string>;
  // controlled knobs
  intensity: number;     // 0..1 mesh intensity
  grain: number;         // 0..1 grain amount
  glass: number;         // 0..1 backdrop blur strength
  motion: number;        // 0.4..2 — animation speed multiplier
  radius: number;        // 8..32 — corner radius scale
  hueShift: number;      // -180..180 — global hue rotation (deg)
  // actions
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  setColor: (k: AccentKey, v: string) => void;
  setColors: (c: Record<AccentKey, string>) => void;
  rotateHue: (deg: number) => void;
  setIntensity: (n: number) => void;
  setGrain: (n: number) => void;
  setGlass: (n: number) => void;
  setMotion: (n: number) => void;
  setRadius: (n: number) => void;
  reset: () => void;
  // derived
  randomize: () => void;
};

const applyHueShift = (hex: string, deg: number): string => {
  // hex → hsl → rotate hue → hex. Pure JS so we don't need a color lib.
  try {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    const l = (max + min) / 2;
    const d = max - min;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      switch (max) {
        case r: h = ((g - b) / d) % 6; break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
      if (h < 0) h += 360;
    }
    const newH = ((h + deg) % 360 + 360) % 360;
    // HSL → RGB
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((newH / 60) % 2) - 1));
    const m = l - c / 2;
    let R = 0, G = 0, B = 0;
    if (newH < 60)      [R, G, B] = [c, x, 0];
    else if (newH < 120) [R, G, B] = [x, c, 0];
    else if (newH < 180) [R, G, B] = [0, c, x];
    else if (newH < 240) [R, G, B] = [0, x, c];
    else if (newH < 300) [R, G, B] = [x, 0, c];
    else                [R, G, B] = [c, 0, x];
    const to255 = (v: number) =>
      Math.round((v + m) * 255)
        .toString(16)
        .padStart(2, "0");
    return `#${to255(R)}${to255(G)}${to255(B)}`;
  } catch {
    return hex;
  }
};

export const usePalette = create<PaletteState>((set, get) => ({
  theme: "dark",
  colors: { ...ACCENT_DEFAULTS },
  intensity: 0.85,
  grain: 0.07,
  glass: 1.0,
  motion: 1.0,
  radius: 18,
  hueShift: 0,

  setTheme: (t) => set({ theme: t }),
  toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),

  setColor: (k, v) => set((s) => ({ colors: { ...s.colors, [k]: v } })),
  setColors: (c) => set({ colors: c }),

  rotateHue: (deg) => {
    const cur = get().colors;
    const next: Record<AccentKey, string> = { ...cur };
    (Object.keys(cur) as AccentKey[]).forEach((k) => {
      next[k] = applyHueShift(cur[k], deg);
    });
    set({ colors: next, hueShift: deg });
  },

  setIntensity: (n) => set({ intensity: Math.max(0, Math.min(1, n)) }),
  setGrain: (n) => set({ grain: Math.max(0, Math.min(0.3, n)) }),
  setGlass: (n) => set({ glass: Math.max(0, Math.min(2, n)) }),
  setMotion: (n) => set({ motion: Math.max(0.4, Math.min(2, n)) }),
  setRadius: (n) => set({ radius: Math.max(4, Math.min(36, n)) }),

  reset: () =>
    set({
      theme: "dark",
      colors: { ...ACCENT_DEFAULTS },
      intensity: 0.85,
      grain: 0.07,
      glass: 1.0,
      motion: 1.0,
      radius: 18,
      hueShift: 0,
    }),

  randomize: () => {
    const palette: Record<AccentKey, string> = {
      a: "",
      b: "",
      c: "",
      d: "",
      e: "",
    };
    (Object.keys(palette) as AccentKey[]).forEach((k, i) => {
      const h = (i * (360 / 5) + Math.random() * 30) % 360;
      const s = 65 + Math.random() * 25;
      const l = 55 + Math.random() * 15;
      palette[k] = hslToHex(h, s, l);
    });
    set({ colors: palette });
  },
}));

function hslToHex(h: number, s: number, l: number) {
  const sd = s / 100;
  const ld = l / 100;
  const c = (1 - Math.abs(2 * ld - 1)) * sd;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ld - c / 2;
  let R = 0, G = 0, B = 0;
  if (h < 60)      [R, G, B] = [c, x, 0];
  else if (h < 120) [R, G, B] = [x, c, 0];
  else if (h < 180) [R, G, B] = [0, c, x];
  else if (h < 240) [R, G, B] = [0, x, c];
  else if (h < 300) [R, G, B] = [x, 0, c];
  else              [R, G, B] = [c, 0, x];
  const to255 = (v: number) =>
    Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${to255(R)}${to255(G)}${to255(B)}`;
}
