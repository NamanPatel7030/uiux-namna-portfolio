"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import {
  ACCENT_NAMES,
  usePalette,
  type AccentKey,
} from "@/lib/types";

/**
 * Live "Design DNA" playground. Every token mutates the rest of the
 * site in real time via CSS variables.
 *
 * Layout: a single viewport (h-screen-friendly) split into a left live
 * canvas and a right control panel. Nothing in the section scrolls;
 * the section itself is the page.
 *
 * Real interactivity:
 *   - 5 color pickers (swatch + native color + hex input)
 *   - Hue rotation slider (gradient track, -180..180)
 *   - Mesh / glass / motion / radius / grain / shadow / height
 *   - Theme picker (dark / light) with animated swap
 *   - 5 palette presets + 1 procedural randomizer
 *   - 3 draggable orbs that drive the canvas mesh
 *   - Component preview row: button variants, card, typography, data viz
 *   - Export: CSS, JSON
 */
export function Playground() {
  const colors = usePalette((s) => s.colors);
  const intensity = usePalette((s) => s.intensity);
  const grain = usePalette((s) => s.grain);
  const glass = usePalette((s) => s.glass);
  const motion = usePalette((s) => s.motion);
  const radius = usePalette((s) => s.radius);
  const hueShift = usePalette((s) => s.hueShift);
  const theme = usePalette((s) => s.theme);
  const setColor = usePalette((s) => s.setColor);
  const setColors = usePalette((s) => s.setColors);
  const setIntensity = usePalette((s) => s.setIntensity);
  const setGrain = usePalette((s) => s.setGrain);
  const setGlass = usePalette((s) => s.setGlass);
  const setMotion = usePalette((s) => s.setMotion);
  const setRadius = usePalette((s) => s.setRadius);
  const rotateHue = usePalette((s) => s.rotateHue);
  const setTheme = usePalette((s) => s.setTheme);
  const reset = usePalette((s) => s.reset);
  const randomize = usePalette((s) => s.randomize);

  const [cardHeight, setCardHeight] = useState(160);
  const [cardPadding, setCardPadding] = useState(20);
  const [cardShadow, setCardShadow] = useState(0.4);
  const [fontScale, setFontScale] = useState(1);
  const [btnStyle, setBtnStyle] =
    useState<"solid" | "outline" | "soft" | "ghost">("solid");
  const [btnRadius, setBtnRadius] = useState(12);
  const [surprise, setSurprise] = useState(false);
  const [splatter, setSplatter] = useState(0);
  const [copied, setCopied] = useState<"css" | "json" | null>(null);

  const presets: { name: string; palette: Record<AccentKey, string> }[] = [
    {
      name: "Soft",
      palette: { a: "#f4a6c0", b: "#ffb997", c: "#b8b5e6", d: "#f6e7cb", e: "#a8d8c9" },
    },
    {
      name: "Sage",
      palette: { a: "#cfb8a9", b: "#a8b89a", c: "#d4c5b0", d: "#bcc8b8", e: "#8ba888" },
    },
    {
      name: "Blush",
      palette: { a: "#f4c2c2", b: "#ffd4a3", c: "#f7d1d1", d: "#fcd5ce", e: "#e8c5c5" },
    },
    {
      name: "Mist",
      palette: { a: "#c9d6ea", b: "#c4d7e0", c: "#d8d3e6", d: "#d6e3e8", e: "#b9c8d9" },
    },
    {
      name: "Sand",
      palette: { a: "#e6c9a8", b: "#d4b896", c: "#ddc4a8", d: "#c9b59a", e: "#bca480" },
    },
  ];

  const surpriseFn = () => {
    setSurprise(true);
    setSplatter((s) => s + 1);
    randomize();
    setTimeout(() => setSurprise(false), 1000);
  };

  const copy = async (kind: "css" | "json") => {
    const text =
      kind === "css"
        ? `:root {\n` +
          `  --accent-a: ${colors.a};\n` +
          `  --accent-b: ${colors.b};\n` +
          `  --accent-c: ${colors.c};\n` +
          `  --accent-d: ${colors.d};\n` +
          `  --accent-e: ${colors.e};\n` +
          `  --glass-blur: ${18 * glass}px;\n` +
          `  --motion-speed: ${motion};\n` +
          `}`
        : JSON.stringify({ colors, intensity, grain, glass, motion, radius }, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      /* ignore */
    }
  };

  return (
    <section
      id="playground"
      className="relative px-4 sm:px-6 py-20"
      style={{ minHeight: "100svh" }}
    >
      <div className="max-w-[1480px] mx-auto flex flex-col gap-4" style={{ height: "calc(100svh - 160px)", minHeight: 680 }}>
        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.28em] opacity-55">
              04 / Live System / Design DNA
            </div>
            <h2 className="font-sans font-bold tracking-[-0.03em] text-[clamp(22px,3.4vw,40px)] leading-[0.95] mt-1">
              Touch the <span className="font-display italic text-gradient">design tokens</span>.
            </h2>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center glass rounded-full p-1">
              {(["dark", "light"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  data-cursor="link"
                  data-cursor-label={t}
                  className={`rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] transition-colors ${
                    theme === t ? "bg-white/15" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {t === "dark" ? "Dark" : "Light"}
                </button>
              ))}
            </div>
            <button
              onClick={() => copy("css")}
              data-cursor="cta"
              data-cursor-label="copy css"
              className="rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] border border-white/15 hover:bg-white/10 transition-colors"
            >
              {copied === "css" ? "Copied" : "Copy CSS"}
            </button>
            <button
              onClick={() => copy("json")}
              data-cursor="cta"
              data-cursor-label="copy json"
              className="rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] border border-white/15 hover:bg-white/10 transition-colors"
            >
              {copied === "json" ? "Copied" : "JSON"}
            </button>
            <button
              onClick={reset}
              data-cursor="link"
              data-cursor-label="reset"
              className="rounded-full px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] border border-white/15 hover:bg-white/10 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4 flex-1 min-h-0">
          <PlaygroundCanvas
            surprise={surprise}
            splatter={splatter}
            cardHeight={cardHeight}
            cardPadding={cardPadding}
            cardShadow={cardShadow}
            fontScale={fontScale}
            btnStyle={btnStyle}
            btnRadius={btnRadius}
            colors={colors}
          />

          <div className="glass rounded-2xl p-5 flex flex-col gap-4 min-h-0 overflow-y-auto">
            <div className="grid grid-cols-1 gap-1.5 shrink-0">
              {(Object.keys(colors) as AccentKey[]).map((k) => (
                <ColorRow key={k} k={k} color={colors[k]} setColor={setColor} />
              ))}
            </div>

            <div className="shrink-0">
              <RowLabel label="Hue rotation" value={`${Math.round(hueShift)}`} />
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={hueShift}
                onChange={(e) => rotateHue(parseFloat(e.target.value))}
                data-cursor="drag"
                data-cursor-label="rotate"
                className="w-full h-2 appearance-none rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #ff5fa2, #ffd166, #62ffb6, #5ad6ff, #b16cff, #ff5fa2)",
                }}
              />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 shrink-0">
              <SliderRow label="Mesh" value={intensity} onChange={setIntensity} min={0} max={1} display={(v) => `${Math.round(v * 100)}%`} />
              <SliderRow label="Glass" value={glass} onChange={setGlass} min={0} max={2} display={(v) => v.toFixed(2)} />
              <SliderRow label="Motion" value={motion} onChange={setMotion} min={0.4} max={2} display={(v) => `${v.toFixed(2)}x`} />
              <SliderRow label="Radius" value={radius} onChange={setRadius} min={0} max={36} display={(v) => `${Math.round(v)}px`} />
              <SliderRow label="Grain" value={grain} onChange={setGrain} min={0} max={0.3} display={(v) => `${Math.round(v * 100)}%`} />
              <SliderRow label="Shadow" value={cardShadow} onChange={setCardShadow} min={0} max={1} display={(v) => `${Math.round(v * 100)}%`} />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 shrink-0">
              <SliderRow label="Card h" value={cardHeight} onChange={(v) => setCardHeight(Math.round(v))} min={80} max={280} display={(v) => `${Math.round(v)}px`} />
              <SliderRow label="Pad" value={cardPadding} onChange={(v) => setCardPadding(Math.round(v))} min={4} max={48} display={(v) => `${Math.round(v)}px`} />
              <SliderRow label="Font" value={fontScale} onChange={setFontScale} min={0.7} max={1.5} display={(v) => `${v.toFixed(2)}x`} />
              <SliderRow label="Btn rad" value={btnRadius} onChange={(v) => setBtnRadius(Math.round(v))} min={0} max={999} display={(v) => (v >= 999 ? "pill" : `${Math.round(v)}px`)} />
            </div>

            <div className="shrink-0">
              <RowLabel label="Button style" />
              <div className="flex flex-wrap items-center gap-1.5">
                {(["solid", "outline", "soft", "ghost"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setBtnStyle(s)}
                    data-cursor="link"
                    data-cursor-label={s}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] border transition-colors ${
                      btnStyle === s ? "border-white/40 bg-white/12" : "border-white/12 bg-white/4 hover:bg-white/8"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-55 mr-1">Presets</span>
              {presets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setColors(p.palette)}
                  data-cursor="link"
                  data-cursor-label={p.name.toLowerCase()}
                  className="flex items-center gap-1 rounded-full border border-white/12 px-2 py-1 text-[10px] font-mono uppercase tracking-[0.16em] hover:bg-white/8 transition-colors"
                >
                  <span className="block h-2 w-2 rounded-full" style={{ background: p.palette.a }} />
                  {p.name}
                </button>
              ))}
              <button
                onClick={surpriseFn}
                data-cursor="cta"
                data-cursor-label="surprise"
                className="rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] border border-white/20 hover:bg-white/10 transition-colors ml-auto"
                style={{ background: surprise ? "var(--accent-a)" : "transparent" }}
              >
                Surprise me
              </button>
            </div>

            <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-40 shrink-0 mt-auto">
              Tip / drag the orbs / click any swatch / type a hex / press T to flip theme
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function RowLabel({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-[10px] font-mono uppercase tracking-[0.22em] opacity-60">{label}</span>
      {value !== undefined && (
        <span className="text-[10px] font-mono tabular-nums opacity-60">{value}</span>
      )}
    </div>
  );
}

function ColorRow({
  k,
  color,
  setColor,
}: {
  k: AccentKey;
  color: string;
  setColor: (k: AccentKey, v: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06] transition-colors px-2 py-1.5">
      <label
        className="block h-7 w-7 rounded-lg shrink-0 cursor-pointer relative"
        style={{
          background: color,
          boxShadow: `0 0 0 1px rgba(255,255,255,0.1), 0 4px 14px ${color}55`,
        }}
        data-cursor="link"
        data-cursor-label={`pick ${ACCENT_NAMES[k]}`}
      >
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(k, e.target.value)}
          className="opacity-0 absolute inset-0 w-0 h-0"
        />
      </label>
      <div className="flex flex-col items-start flex-1 min-w-0">
        <span className="text-[9px] font-mono uppercase tracking-[0.18em] opacity-55 leading-none">
          --accent-{k}
        </span>
        <span className="text-[11px] truncate leading-tight">{ACCENT_NAMES[k]}</span>
      </div>
      <input
        type="text"
        value={color.toUpperCase()}
        onChange={(e) => {
          const v = e.target.value;
          if (/^#[0-9a-fA-F]{0,6}$/.test(v)) setColor(k, v);
        }}
        data-cursor="link"
        data-cursor-label="hex"
        className="w-[78px] bg-white/5 border border-white/10 rounded-md px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.05em] outline-none focus:border-white/30"
      />
    </div>
  );
}

function SliderRow({
  label,
  value,
  onChange,
  min,
  max,
  display,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  display: (v: number) => string;
}) {
  return (
    <label
      className="flex items-center gap-2 cursor-pointer"
      data-cursor="drag"
      data-cursor-label="drag"
    >
      <span className="text-[10px] font-mono uppercase tracking-[0.18em] opacity-60 w-14 shrink-0">
        {label}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={0.01}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-[var(--accent-a)] h-1.5"
      />
      <span className="text-[10px] font-mono tabular-nums opacity-60 w-10 text-right shrink-0">
        {display(value)}
      </span>
    </label>
  );
}

/* ============================================================ */

type PlayProps = {
  surprise: boolean;
  splatter: number;
  cardHeight: number;
  cardPadding: number;
  cardShadow: number;
  fontScale: number;
  btnStyle: "solid" | "outline" | "soft" | "ghost";
  btnRadius: number;
  colors: Record<AccentKey, string>;
};

function PlaygroundCanvas(p: PlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [orb, setOrb] = useState([
    { x: 22, y: 28, c: "a" as AccentKey },
    { x: 78, y: 68, c: "b" as AccentKey },
    { x: 50, y: 50, c: "c" as AccentKey },
  ]);

  const onOrbDown = (i: number) => (e: React.PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const x = Math.max(2, Math.min(98, ((ev.clientX - r.left) / r.width) * 100));
      const y = Math.max(2, Math.min(98, ((ev.clientY - r.top) / r.height) * 100));
      setOrb((prev) => prev.map((o, idx) => (idx === i ? { ...o, x, y } : o)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const meshStyle: React.CSSProperties = {
    background: `radial-gradient(circle at ${orb[0].x}% ${orb[0].y}%, ${p.colors.a}cc 0%, transparent 50%), radial-gradient(circle at ${orb[1].x}% ${orb[1].y}%, ${p.colors.b}cc 0%, transparent 50%), radial-gradient(circle at ${orb[2].x}% ${orb[2].y}%, ${p.colors.c}cc 0%, transparent 50%)`,
    filter: "blur(36px)",
  };

  return (
    <div
      ref={ref}
      className="relative glass rounded-2xl overflow-hidden border border-white/8 flex flex-col"
      style={{ background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.04), rgba(0,0,0,0.5))` }}
    >
      <div className="absolute inset-0" style={meshStyle} aria-hidden />

      {orb.map((o, i) => (
        <button
          key={i}
          onPointerDown={onOrbDown(i)}
          data-cursor="drag"
          data-cursor-label="drag me"
          className="absolute h-9 w-9 rounded-full -translate-x-1/2 -translate-y-1/2 grid place-items-center text-[9px] font-mono uppercase tracking-[0.16em] backdrop-blur-md border border-white/25 z-20"
          style={{
            left: `${o.x}%`,
            top: `${o.y}%`,
            background: p.colors[o.c],
            color: "var(--ink)",
            boxShadow: `0 0 24px ${p.colors[o.c]}`,
            touchAction: "none",
          }}
          aria-label={`Drag orb ${i + 1}`}
        >
          {i + 1}
        </button>
      ))}

      {p.splatter > 0 && <SplatterBurst key={p.splatter} colors={p.colors} />}

      <div className="relative z-10 p-4 sm:p-5 grid grid-cols-2 gap-3 flex-1 min-h-0">
        <PreviewCard title="Buttons" fontScale={p.fontScale}>
          <div className="flex flex-wrap items-center gap-2">
            <PreviewButton style={p.btnStyle} radius={p.btnRadius} variant="a" fontScale={p.fontScale}>Primary</PreviewButton>
            <PreviewButton style={p.btnStyle} radius={p.btnRadius} variant="b" fontScale={p.fontScale}>Second</PreviewButton>
            <PreviewButton style={p.btnStyle} radius={p.btnRadius} variant="c" fontScale={p.fontScale}>Info</PreviewButton>
            <PreviewButton style={p.btnStyle} radius={p.btnRadius} variant="d" fontScale={p.fontScale}>Warn</PreviewButton>
          </div>
        </PreviewCard>

        <PreviewCard title="Card" fontScale={p.fontScale}>
          <div
            className="flex flex-col gap-2 w-full"
            style={{
              background: "var(--surface-2)",
              border: "1px solid var(--surface-stroke)",
              borderRadius: `var(--radius-scale)`,
              padding: `${p.cardPadding * 0.5}px`,
              boxShadow: `0 ${10 * p.cardShadow}px ${30 * p.cardShadow}px rgba(0,0,0,${0.3 * p.cardShadow})`,
            }}
          >
            <div
              className="rounded-md"
              style={{
                background: "linear-gradient(135deg, var(--accent-a), var(--accent-b))",
                height: `${p.cardHeight * 0.4}px`,
              }}
            />
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] opacity-70">
              Token-driven card
            </div>
            <div
              className="h-1.5 w-full rounded-full"
              style={{ background: "var(--surface-1)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: "62%",
                  background: "linear-gradient(90deg, var(--accent-a), var(--accent-b))",
                }}
              />
            </div>
          </div>
        </PreviewCard>

        <PreviewCard title="Type" fontScale={p.fontScale}>
          <div className="flex flex-col gap-1 w-full">
            <div
              className="font-sans font-bold leading-none"
              style={{ fontSize: `${28 * p.fontScale}px` }}
            >
              Naman.
            </div>
            <div
              className="font-display italic leading-none"
              style={{ fontSize: `${20 * p.fontScale}px`, color: "var(--accent-a)" }}
            >
              actually ships.
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65 mt-1">
              The quick brown fox.
            </div>
          </div>
        </PreviewCard>

        <PreviewCard title="Data viz" fontScale={p.fontScale}>
          <div className="flex items-end gap-1.5 h-full w-full" style={{ minHeight: "70px" }}>
            {[60, 80, 40, 95, 70, 55, 88].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background:
                    i === 3
                      ? "var(--accent-a)"
                      : i === 6
                      ? "var(--accent-b)"
                      : "rgba(255,255,255,0.18)",
                }}
              />
            ))}
          </div>
        </PreviewCard>
      </div>

      <div className="relative z-10 px-4 sm:px-5 pb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] opacity-55">
        <span>live preview</span>
        <span>drag the orbs to remix</span>
      </div>
    </div>
  );
}

function PreviewCard({
  title,
  fontScale,
  children,
}: {
  title: string;
  fontScale: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl p-3 flex flex-col gap-2 min-h-0"
      style={{
        background: "var(--surface-1)",
        border: "1px solid var(--surface-stroke)",
        backdropFilter: "blur(calc(var(--glass-blur) * 0.6))",
      }}
    >
      <div className="text-[9px] font-mono uppercase tracking-[0.22em] opacity-55 shrink-0">
        {title}
      </div>
      <div
        className="flex-1 min-h-0 flex items-center"
        style={{ fontSize: `${12 * fontScale}px` }}
      >
        {children}
      </div>
    </div>
  );
}

function PreviewButton({
  style,
  radius,
  variant,
  children,
  fontScale,
}: {
  style: "solid" | "outline" | "soft" | "ghost";
  radius: number;
  variant: "a" | "b" | "c" | "d";
  children: React.ReactNode;
  fontScale: number;
}) {
  const bg = `var(--accent-${variant})`;
  const radiusStyle: React.CSSProperties =
    radius >= 999 ? { borderRadius: 9999 } : { borderRadius: `${radius}px` };

  const base = {
    fontSize: `${10 * fontScale}px`,
    ...radiusStyle,
  } as React.CSSProperties;

  if (style === "solid") {
    return (
      <button className="px-3 py-1.5 font-mono uppercase tracking-[0.16em]" style={{ ...base, background: bg, color: "var(--ink)" }} data-cursor="cta" data-cursor-label="click">
        {children}
      </button>
    );
  }
  if (style === "outline") {
    return (
      <button className="px-3 py-1.5 font-mono uppercase tracking-[0.16em] border-2" style={{ ...base, borderColor: bg, color: bg, background: "transparent" }} data-cursor="cta" data-cursor-label="click">
        {children}
      </button>
    );
  }
  if (style === "soft") {
    return (
      <button className="px-3 py-1.5 font-mono uppercase tracking-[0.16em]" style={{ ...base, background: `${bg}33`, color: bg }} data-cursor="cta" data-cursor-label="click">
        {children}
      </button>
    );
  }
  return (
    <button className="px-3 py-1.5 font-mono uppercase tracking-[0.16em] underline-offset-4 hover:underline" style={{ ...base, background: "transparent", color: "var(--paper)" }} data-cursor="cta" data-cursor-label="click">
      {children}
    </button>
  );
}

function SplatterBurst({ colors }: { colors: Record<AccentKey, string> }) {
  const palette = [colors.a, colors.b, colors.c, colors.d, colors.e];
  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {Array.from({ length: 36 }).map((_, i) => {
        const c = palette[i % palette.length];
        const left = 10 + Math.random() * 80;
        const top = 10 + Math.random() * 80;
        return (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: [0, 1.4, 0.4], opacity: [1, 1, 0] }}
            transition={{ duration: 0.9, delay: Math.random() * 0.3, ease: "easeOut" }}
            className="absolute h-2 w-2 rounded-full"
            style={{ left: `${left}%`, top: `${top}%`, background: c, boxShadow: `0 0 14px ${c}` }}
          />
        );
      })}
    </div>
  );
}