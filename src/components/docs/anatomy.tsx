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
}

interface Marker {
  n: number;
  x: number;
  y: number;
  /** Where the line ends on the part. */
  tx: number;
  ty: number;
  side: "above" | "below" | "left";
}

/**
 * The live component, enlarged, with each part numbered. Parts are found by
 * the data-part attributes the component itself renders, so the picture
 * always matches the code. Then the parts table.
 */
export function Anatomy({ parts, children }: { parts: AnatomyPart[]; children: ReactNode }) {
  const figure = useRef<HTMLDivElement>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);

  useLayoutEffect(() => {
    const el = figure.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      let flip = 0;
      const next: Marker[] = [];
      parts.forEach((p, i) => {
        const target = el.querySelector(`[data-part="${p.part}"]`);
        if (!target) return;
        const r = target.getBoundingClientRect();
        const left = r.left - box.left;
        const top = r.top - box.top;
        if (p.part === "container") {
          // The container is numbered from the left, so it doesn't sit on the parts inside it.
          next.push({ n: i + 1, x: left - 36, y: top + r.height / 2, tx: left, ty: top + r.height / 2, side: "left" });
          return;
        }
        const above = flip++ % 2 === 0;
        const cx = left + r.width / 2;
        next.push(
          above
            ? { n: i + 1, x: cx, y: top - 32, tx: cx, ty: top, side: "above" }
            : { n: i + 1, x: cx, y: top + r.height + 32, tx: cx, ty: top + r.height, side: "below" },
        );
      });
      setMarkers(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [parts]);

  return (
    <div className="not-prose my-6">
      <div
        ref={figure}
        className="relative flex min-h-56 items-center justify-center overflow-hidden rounded-control border border-border px-16 py-20"
        role="img"
        aria-label={`Anatomy: ${parts.map((p, i) => `${i + 1} ${p.name}`).join(", ")}`}
      >
        {/* Enlarged so small parts can be pointed at. Hidden from screen readers; the table says it all. */}
        <div aria-hidden="true" inert className="[zoom:2]">
          {children}
        </div>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {markers.map((m) => (
            <line
              key={m.n}
              x1={m.side === "left" ? m.x + 10 : m.x}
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
