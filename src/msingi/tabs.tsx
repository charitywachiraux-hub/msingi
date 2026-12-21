"use client";

/**
 * Msingi Tabs: two to six views of the same thing, one shown at a time,
 * like "Preview · Code" or "Overview · Activity · Settings".
 *
 * The chosen tab is underlined in the text colour. Only that tab's panel is
 * on the page; the others are not drawn until chosen.
 *
 * Keyboard, as the WAI-ARIA tabs pattern asks:
 * - Tab moves into the row of tabs, then on into the open panel.
 * - Left and Right arrows move between tabs and open each one. Home and End
 *   jump to the first and last.
 *
 * Use it uncontrolled (defaultValue) or controlled (value + onValueChange).
 * If each view should have its own address, use links and a Toggle group instead.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Container (container): the row of tabs. label.
 * 2. Indicator (indicator): the open tab, underlined. value or defaultValue.
 * 3. Label (label): each tab's name. items[].label.
 * 4. Panel (panel): the open tab's content. items[].content.
 *
 * Plain React, no framework imports.
 */

import { useId, useRef, useState, type ReactNode } from "react";

export interface TabItem {
  /** Names the tab in code, like "code". */
  value: string;
  /** What people see on the tab, like "Code". */
  label: ReactNode;
  /** What shows when the tab is open. */
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  /** Names the row of tabs for screen readers, like "Show preview or code". */
  label: string;
  /** The tab open at first, when uncontrolled. Default: the first tab. */
  defaultValue?: string;
  /** The open tab, when you control it. */
  value?: string;
  /** Called with a tab's value when it is chosen. */
  onValueChange?: (value: string) => void;
  /** Extra classes on the panel, for padding or a border. */
  panelClassName?: string;
  className?: string;
}

export function Tabs({ items, label, defaultValue, value, onValueChange, panelClassName, className }: TabsProps) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? own;
  const id = useId();
  const listRef = useRef<HTMLDivElement>(null);

  function choose(v: string) {
    if (value === undefined) setOwn(v);
    onValueChange?.(v);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const at = items.findIndex((t) => t.value === current);
    const last = items.length - 1;
    const next =
      e.key === "ArrowRight" ? (at === last ? 0 : at + 1)
      : e.key === "ArrowLeft" ? (at === 0 ? last : at - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (next < 0) return;
    e.preventDefault();
    choose(items[next].value);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  const open = items.find((t) => t.value === current) ?? items[0];

  return (
    <div className={className}>
      <div ref={listRef} role="tablist" aria-label={label} data-part="container" onKeyDown={onKeyDown} className="flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_var(--color-border)]">
        {items.map((t) => {
          const selected = t.value === open?.value;
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              id={`${id}-${t.value}-tab`}
              aria-selected={selected}
              aria-controls={`${id}-${t.value}`}
              // Only the open tab is a Tab stop; the arrows reach the rest.
              tabIndex={selected ? 0 : -1}
              data-part={selected ? "indicator" : "label"}
              onClick={() => choose(t.value)}
              className={[
                // The row can scroll, which would cut off a ring drawn outside, so the focus ring sits just inside the tab.
                "shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-offset-[-2px]!",
                selected
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {open && (
        <div
          role="tabpanel"
          data-part="panel"
          id={`${id}-${open.value}`}
          aria-labelledby={`${id}-${open.value}-tab`}
          tabIndex={0}
          className={panelClassName}
        >
          {open.content}
        </div>
      )}
    </div>
  );
}
