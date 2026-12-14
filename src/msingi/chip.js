/**
 * Msingi Chip: a small, fully rounded label for a tag, topic or filter.
 *
 * Shows a label. Pass onClick to make it a button, and selected to make it a
 * filter that turns on and off. ChipGroup, a labelled row of chips with
 * "+N more", is in chip-group.js.
 *
 * Plain React, no framework imports. For a chip that goes to another page,
 * pass chipClasses() to your framework's own Link.
 */

const base =
  "inline-flex max-w-full items-center gap-1 truncate rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors";

const states = {
  static: "border-border bg-muted text-foreground",
  interactive:
    "cursor-pointer border-border bg-background text-foreground hover:border-foreground hover:bg-hover active:bg-pressed",
  selected: "cursor-pointer border-transparent bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed",
};

export function chipClasses({ interactive = false, selected = false, className } = {}) {
  const state = selected ? "selected" : interactive ? "interactive" : "static";
  return [base, states[state], className].filter(Boolean).join(" ");
}

export function Chip({ children, onClick, selected, className, ...props }) {
  // A chip with onClick or selected is a button; otherwise it is plain text.
  if (onClick || selected !== undefined) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected === undefined ? undefined : selected}
        className={chipClasses({ interactive: true, selected, className })}
        {...props}
      >
        {children}
      </button>
    );
  }
  return (
    <span className={chipClasses({ className })} {...props}>
      {children}
    </span>
  );
}
