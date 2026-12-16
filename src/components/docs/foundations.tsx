import type { CSSProperties, ReactNode } from "react";
import { colourTokens, contrast } from "@/lib/tokens";

/* Visual displays for the Foundations pages. All values are read from the
   real tokens or drawn with the real classes, so the pages can't drift. */

function Value({ value }: { value: string }) {
  const shown = value.startsWith("color-mix") ? "mixed" : value;
  return <span className="font-mono text-xs text-muted-foreground">{shown}</span>;
}

/** A light and a dark chip for one colour, side by side. */
function Chips({ light, dark }: { light: string; dark: string }) {
  const chip = (bg: string, base: string): CSSProperties => ({
    background: bg,
    boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${base === "light" ? "#000" : "#fff"} 12%, transparent)`,
  });
  return (
    <div className="flex gap-3">
      {(
        [
          ["Light", light, "#ffffff"],
          ["Dark", dark, "#09090b"],
        ] as const
      ).map(([mode, value, page]) => (
        <div key={mode} className="flex flex-col gap-1">
          {/* The chip sits on that mode's page colour, so you see it as it really appears. */}
          <div className="rounded-control p-1.5" style={{ background: page }}>
            <div
              className="h-10 w-20 rounded-control"
              style={chip(value, mode === "Light" ? "light" : "dark")}
              role="img"
              aria-label={`${mode}: ${value.startsWith("color-mix") ? "mixed" : value}`}
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {mode} · <Value value={value} />
          </span>
        </div>
      ))}
    </div>
  );
}

export interface SwatchRow {
  token: string;
  use: ReactNode;
}

/** Every colour in a group, with what it's for and its light and dark values. */
export function ColourSwatches({ rows }: { rows: SwatchRow[] }) {
  const tokens = colourTokens(rows.map((r) => r.token));
  return (
    <ul className="my-6 divide-y divide-border rounded-control border border-border">
      {rows.map((row, i) => (
        <li key={row.token} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <code className="rounded-control bg-muted px-1.5 py-0.5 font-mono text-sm">{row.token}</code>
            <p className="mt-1.5 text-sm text-muted-foreground">{row.use}</p>
          </div>
          <Chips light={tokens[i].light} dark={tokens[i].dark} />
        </li>
      ))}
    </ul>
  );
}

export interface ContrastPair {
  text: string;
  on: string;
  /** What the pair is used for. */
  use: string;
  /** 4.5 for normal text, 3 for large text and things like the focus ring. */
  needs: number;
}

/** Text-on-background pairs, drawn in both modes with their contrast ratio. */
export function ContrastChecks({ pairs }: { pairs: ContrastPair[] }) {
  const names = [...new Set(pairs.flatMap((p) => [p.text, p.on]))];
  const t = Object.fromEntries(colourTokens(names).map((c) => [c.name, c]));
  return (
    <ul className="my-6 divide-y divide-border rounded-control border border-border">
      {pairs.map((p) => (
        <li
          key={`${p.text}-${p.on}`}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0 text-sm">
            <p>
              <code className="rounded-control bg-muted px-1.5 py-0.5 font-mono">{p.text}</code> on{" "}
              <code className="rounded-control bg-muted px-1.5 py-0.5 font-mono">{p.on}</code>
            </p>
            <p className="mt-1.5 text-muted-foreground">
              {p.use}. Needs {p.needs}:1.
            </p>
          </div>
          <div className="flex gap-3">
            {(["light", "dark"] as const).map((mode) => {
              const fg = t[p.text][mode];
              const bg = t[p.on][mode];
              const ratio = contrast(fg, bg);
              const ok = ratio !== null && ratio >= p.needs;
              return (
                <div key={mode} className="flex flex-col gap-1">
                  <div
                    className="flex h-10 w-20 items-center justify-center rounded-control text-sm font-medium"
                    style={{ background: bg, color: fg, boxShadow: "inset 0 0 0 1px rgb(128 128 128 / 0.25)" }}
                    aria-hidden="true"
                  >
                    Aa
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {mode === "light" ? "Light" : "Dark"} ·{" "}
                    <span className="font-mono">{ratio ? `${ratio.toFixed(1)}:1` : "n/a"}</span>{" "}
                    <span className="font-medium text-foreground">{ok ? "✓" : "✗"}</span>
                    <span className="sr-only">{ok ? " passes" : " fails"}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </li>
      ))}
    </ul>
  );
}

export interface TypeStyle {
  name: string;
  className: string;
  /** Size / line height / weight, written for people. */
  spec: string;
  use: string;
  sample?: string;
}

/** Each named type style, drawn with its real classes. */
export function TypeScale({ styles }: { styles: TypeStyle[] }) {
  return (
    <ul className="my-6 divide-y divide-border rounded-control border border-border">
      {styles.map((s) => (
        <li key={s.name} className="grid gap-2 p-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <div className="text-sm">
            <p className="font-medium">{s.name}</p>
            <p className="font-mono text-xs text-muted-foreground">{s.spec}</p>
          </div>
          <div className="min-w-0">
            <p className={`${s.className} text-foreground`}>{s.sample ?? "Msingi means foundation"}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {s.use} · <code className="font-mono">{s.className}</code>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The spacing steps as bars, with where each one is used. */
export function SpacingScale({ steps }: { steps: { px: number; className: string; use: string }[] }) {
  return (
    <ul className="my-6 divide-y divide-border rounded-control border border-border">
      {steps.map((s) => (
        <li key={s.px} className="grid grid-cols-[3.5rem_1fr] items-center gap-4 p-3 sm:grid-cols-[3.5rem_5rem_1fr]">
          <span className="font-mono text-sm">{s.px}px</span>
          <div className="flex h-4 items-center sm:order-none">
            <div className="h-4 rounded-sm bg-highlight-foreground/70" style={{ width: s.px }} aria-hidden="true" />
          </div>
          <span className="col-span-2 text-sm text-muted-foreground sm:col-span-1">
            <code className="font-mono text-xs">{s.className}</code> · {s.use}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A plain labelled tile, for showing a radius. */
export function RadiusTile({ label, className, note }: { label: string; className: string; note: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className={`size-20 border-2 border-foreground/70 bg-muted ${className}`} aria-hidden="true" />
      <p className="text-sm font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

/** Every Msingi icon with its name, at the default 20px. */
export function IconGallery({ icons }: { icons: readonly { name: string; Icon: (p: { size?: number }) => ReactNode }[] }) {
  return (
    <ul className="my-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {icons.map(({ name, Icon }) => (
        <li key={name} className="flex items-center gap-3 rounded-control border border-border px-3 py-2.5 text-sm">
          <Icon />
          <span className="truncate text-muted-foreground">{name}</span>
        </li>
      ))}
    </ul>
  );
}
