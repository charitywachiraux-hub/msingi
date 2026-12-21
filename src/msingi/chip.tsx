/**
 * Msingi Chip: a small, fully rounded label for a tag, topic or filter.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Container (container): the pill. Always shown. selected, onClick.
 * 2. Icon (icon-start): optional. iconStart. 14px.
 * 3. Label (label): required. children. One or two words; cut off with "…" if too long.
 *
 * Shows a label. Pass onClick to make it a button, and selected to make it a
 * filter that turns on and off. ChipGroup, a labelled row of chips with
 * "+N more", is in chip-group.tsx.
 *
 * Plain React, no framework imports. For a chip that goes to another page,
 * pass chipClasses() to your framework's own Link.
 */

import type { ComponentPropsWithoutRef, MouseEventHandler, ReactNode } from "react";

export interface ChipStyleOptions {
  /** Looks clickable: border, hover and pressed states. Default: false. */
  interactive?: boolean;
  /** Filled in, for a filter that is on. Default: false. */
  selected?: boolean;
  /** Extra classes, added last. */
  className?: string;
}

export interface ChipProps extends Omit<ComponentPropsWithoutRef<"button">, "onClick" | "children"> {
  /** The label. Keep it short. */
  children: ReactNode;
  /** An icon before the label, like a topic's icon. Sized for you: 14px. */
  iconStart?: ReactNode;
  /** Makes the chip a button. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Makes the chip a filter that is on (true) or off (false). Leave it out for a chip that is not a filter. */
  selected?: boolean;
  className?: string;
}

type ChipState = "static" | "interactive" | "selected";

const base =
  "inline-flex max-w-full items-center gap-1 overflow-hidden whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors";

const states: Record<ChipState, string> = {
  static: "border-border bg-muted text-foreground",
  interactive:
    "cursor-pointer border-border bg-background text-foreground hover:border-foreground hover:bg-hover active:bg-pressed",
  selected: "cursor-pointer border-transparent bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed",
};

export function chipClasses({ interactive = false, selected = false, className }: ChipStyleOptions = {}): string {
  const state: ChipState = selected ? "selected" : interactive ? "interactive" : "static";
  return [base, states[state], className].filter(Boolean).join(" ");
}

function Parts({ iconStart, children }: { iconStart?: ReactNode; children: ReactNode }) {
  return (
    <>
      {iconStart && (
        <span data-part="icon-start" aria-hidden="true" className="inline-flex shrink-0 [&>svg]:size-3.5">
          {iconStart}
        </span>
      )}
      <span data-part="label" className="min-w-0 truncate">
        {children}
      </span>
    </>
  );
}

export function Chip({ children, iconStart, onClick, selected, className, ...props }: ChipProps) {
  // A chip with onClick or selected is a button; otherwise it is plain text.
  if (onClick || selected !== undefined) {
    return (
      <button
        type="button"
        data-part="container"
        onClick={onClick}
        aria-pressed={selected === undefined ? undefined : selected}
        className={chipClasses({ interactive: true, selected, className })}
        {...props}
      >
        <Parts iconStart={iconStart}>{children}</Parts>
      </button>
    );
  }
  // Shared attributes like id, title or aria-label still reach the span.
  return (
    <span data-part="container" className={chipClasses({ className })} {...(props as ComponentPropsWithoutRef<"span">)}>
      <Parts iconStart={iconStart}>{children}</Parts>
    </span>
  );
}
