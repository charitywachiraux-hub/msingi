/**
 * Msingi Empty state: what to show where a list, table or panel has nothing
 * in it, like "No items match these filters". It works for any kind of
 * thing: swap "items" for whatever your product lists.
 *
 * There are three kinds of empty, and each needs different words:
 * - Nothing yet: there is nothing to show at all, like a new account with no
 *   saved items. Say so plainly. There's often nothing to do about it.
 * - Filtered to nothing: the person's filters hid everything. Say that, and
 *   offer a way back, like "Clear filters".
 * - No search results: repeat what they searched for, and suggest what to try.
 *
 * It takes a title, an optional description, an optional icon and an optional
 * action (usually a Msingi Button). Use size "sm" inside tabs, panels and
 * menus, and "md" where a whole page or list is empty.
 *
 * It has role="status", so when filtering or searching empties a list,
 * screen readers announce the message without moving focus.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Icon (icon): optional. icon.
 * 2. Label (label): required. title.
 * 3. Helper text (helper-text): optional. description.
 * 4. Action (action): optional. action.
 *
 * Plain React, no framework imports.
 */

import type { ReactNode } from "react";

export type EmptyStateSize = "sm" | "md";

export interface EmptyStateProps {
  /** One short line saying what is empty, like "No items match these filters". */
  title: ReactNode;
  /** Why it's empty, or what to try next. One or two sentences. */
  description?: ReactNode;
  /** A simple outline icon. It's decorative, so screen readers skip it. */
  icon?: ReactNode;
  /** One way forward, usually a Button or a link, like "Clear filters". */
  action?: ReactNode;
  /** "sm" inside tabs, panels and menus. "md" (default) for a whole page or list. */
  size?: EmptyStateSize;
  className?: string;
}

const sizes: Record<EmptyStateSize, { box: string; icon: string; title: string; text: string }> = {
  sm: {
    box: "gap-1.5 px-4 py-6",
    icon: "mb-1 size-8 [&_svg]:size-4",
    title: "text-sm",
    text: "text-xs",
  },
  md: {
    box: "gap-2 px-6 py-12",
    icon: "mb-2 size-12 [&_svg]:size-6",
    title: "text-base",
    text: "text-sm",
  },
};

export function EmptyState({ title, description, icon, action, size = "md", className }: EmptyStateProps) {
  const s = sizes[size];
  return (
    <div
      role="status"
      data-part="container"
      className={["flex flex-col items-center text-center", s.box, className].filter(Boolean).join(" ")}
    >
      {icon && (
        <span
          aria-hidden="true"
          data-part="icon"
          className={["flex items-center justify-center rounded-full bg-muted text-muted-foreground", s.icon].join(" ")}
        >
          {icon}
        </span>
      )}
      <p data-part="label" className={["font-medium text-foreground", s.title].join(" ")}>{title}</p>
      {description && <p data-part="helper-text" className={["max-w-sm text-muted-foreground", s.text].join(" ")}>{description}</p>}
      {action && <div data-part="action" className={size === "sm" ? "mt-2" : "mt-3"}>{action}</div>}
    </div>
  );
}
