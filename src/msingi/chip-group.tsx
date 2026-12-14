"use client";

import { useState, type ReactNode } from "react";
import { Chip, chipClasses } from "./chip";

interface ChipGroupBase {
  /** A short label before the chips, such as "Topics". */
  label?: string;
  /** How many to show at first, and how many more each "+N more" click reveals. Default: 5. */
  step?: number;
}

/**
 * Either plain labels, shown as chips, or any items you like with
 * renderChip to draw each one (for example as a link).
 */
export type ChipGroupProps<T> = ChipGroupBase &
  (
    | { items: ReactNode[]; renderChip?: undefined }
    | {
        items: T[];
        /** Draws one chip. Give the returned element a key. */
        renderChip: (item: T, index: number) => ReactNode;
      }
  );

/**
 * Msingi ChipGroup: a labelled row of chips. Shows a few, then "+N more"
 * reveals the rest a few at a time. Needs chip.tsx next to it.
 */
export function ChipGroup<T>({ label, items, step = 5, renderChip }: ChipGroupProps<T>) {
  const [shown, setShown] = useState(step);
  if (!items.length) return null;

  const visible = items.slice(0, shown);
  const hidden = items.length - visible.length;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {label && <span className="mr-1 text-xs font-medium text-muted-foreground">{label}</span>}
      {visible.map((item, i) =>
        renderChip ? renderChip(item as T, i) : <Chip key={i}>{item as ReactNode}</Chip>,
      )}
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setShown((n) => n + step)}
          className={chipClasses({ interactive: true, className: "text-muted-foreground" })}
        >
          +{Math.min(step, hidden)} more
        </button>
      )}
    </div>
  );
}
