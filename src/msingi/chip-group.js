"use client";

import { useState } from "react";
import { Chip, chipClasses } from "./chip";

/**
 * Msingi ChipGroup: a labelled row of chips. Shows a few, then "+N more"
 * reveals the rest a few at a time. Needs chip.js next to it.
 */
export function ChipGroup({ label, items, step = 5, renderChip }) {
  const [shown, setShown] = useState(step);
  if (!items.length) return null;

  const visible = items.slice(0, shown);
  const hidden = items.length - visible.length;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {label && <span className="mr-1 text-xs font-medium text-muted-foreground">{label}</span>}
      {visible.map((item, i) => (renderChip ? renderChip(item, i) : <Chip key={i}>{item}</Chip>))}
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
