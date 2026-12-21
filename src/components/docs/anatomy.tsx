"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import SpecTable from "./spec-table";

export interface AnatomyPart {
  /** The data-part the component puts on this part, like "label" or "icon-start". */
  part: string;
  /** Its name from the shared list: Container, Label, Helper text, Icon… */
  name: string;
  required: boolean;
  /** Token and pixels, per size, like "text-xs 12px · text-sm 14px". */
  size: string;
  /** The prop that turns it on, off or changes it. */
  prop: string;
  /** One line: when to use it, or what never to do. */
  rule: string;
  /** Where its number goes, when the layout's choice would sit on other parts. */
  marker?: "above" | "below" | "left" | "right";
}

interface Marker {
  n: number;
  x: number;
  y: number;
  /** Where the line ends on the part. */
  tx: number;
  ty: number;
  side: "above" | "below" | "left" | "right";
}

/**
 * The live component, enlarged, with each part numbered. Parts are found by
 * the data-part attributes the component itself renders, so the picture
 * always matches the code. Then the parts table.
 */
export function Anatomy({
  parts,
  markers: layout = "around",
  children,
}: {
  parts: AnatomyPart[];
  /** "around": numbers above and below, for components in a row. "left": all down the left, for stacked ones like form fields. */
  markers?: "around" | "left";
  children: ReactNode;
}) {
  const figure = useRef<HTMLDivElement>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);

  useLayoutEffect(() => {
    const el = figure.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      let flip = 0;
      const next: Marker[] = [];
      const found = parts.map((p) => {
        const target = el.querySelector(`[data-part="${p.part}"]`);
        if (!target) return null;
        const r = target.getBoundingClientRect();
        return { left: r.left - box.left, top: r.top - box.top, width: r.width, height: r.height };
      });
      // Numbers on the right share one column, just past the widest of those parts.
      // On a narrow screen it may have to move in, so the numbers stay inside the frame.
      const rightColumn = Math.min(
        Math.max(0, ...found.map((r, i) => (r && parts[i].marker === "right" ? r.left + r.width : 0))) + 36,
        box.width - 14,
      );
      // The container is numbered from the left, so it doesn't sit on the parts inside it.
      const sides = parts.map(
        (p) => p.marker ?? (p.part === "container" || layout === "left" ? "left" : flip++ % 2 === 0 ? "above" : "below"),
      );
      // Numbers on the left share one column too, just before the leftmost of those parts.
      const lefts = found.flatMap((r, i) => (r && sides[i] === "left" ? [r.left] : []));
      const leftColumn = Math.max((lefts.length ? Math.min(...lefts) : 0) - 36, 14);
      parts.forEach((p, i) => {
        const r = found[i];
        if (!r) return;
        const { left, top } = r;
        const midY = top + r.height / 2;
        const side = sides[i];
        const cx = left + r.width / 2;
        if (side === "left") next.push({ n: i + 1, x: leftColumn, y: midY, tx: left, ty: midY, side });
        else if (side === "right") next.push({ n: i + 1, x: rightColumn, y: midY, tx: left + r.width, ty: midY, side });
        else if (side === "above") next.push({ n: i + 1, x: cx, y: top - 32, tx: cx, ty: top, side });
        else next.push({ n: i + 1, x: cx, y: top + r.height + 32, tx: cx, ty: top + r.height, side });
      });
      setMarkers(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [parts, layout]);

  return (
    <div className="not-prose my-6">
      <div
        ref={figure}
        className="relative flex min-h-56 items-center justify-center overflow-hidden rounded-control border border-border px-12 py-20 sm:px-16"
        role="img"
        aria-label={`Anatomy: ${parts.map((p, i) => `${i + 1} ${p.name}`).join(", ")}`}
      >
        {/* Enlarged so small parts can be pointed at; less on phones, so it fits. Hidden from screen readers; the table says it all. */}
        <div aria-hidden="true" inert className="[zoom:1.25] sm:[zoom:2]">
          {children}
        </div>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {markers.map((m) => (
            <line
              key={m.n}
              x1={m.side === "left" ? m.x + 10 : m.side === "right" ? m.x - 10 : m.x}
              y1={m.side === "above" ? m.y + 10 : m.side === "below" ? m.y - 10 : m.y}
              x2={m.tx}
              y2={m.ty}
              className="stroke-highlight-foreground"
              strokeWidth={1}
            />
          ))}
        </svg>
        {markers.map((m) => (
          <span
            key={m.n}
            aria-hidden="true"
            style={{ left: m.x, top: m.y }}
            className="absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-highlight-foreground bg-highlight text-xs font-medium text-highlight-foreground"
          >
            {m.n}
          </span>
        ))}
      </div>
      <SpecTable
        columns={["", "Part", "Required", "Size", "Prop", "Rule"]}
        mono={[4]}
        rows={parts.map((p, i) => [
          i + 1,
          p.name,
          p.required ? "Required" : "Optional",
          // One line per size, so "h-8 32px (md)" never breaks in the middle.
          p.size.split(" · ").map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          )),
          p.prop,
          p.rule,
        ])}
      />
    </div>
  );
}
