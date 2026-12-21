/**
 * Msingi Alert: a message in the page that people need to notice, like
 * "Your changes weren't saved" or "This item is shared with everyone".
 *
 * Three tones:
 * - info: grey. Something worth knowing.
 * - warning: amber. Something that might go wrong, or needs a look.
 * - error: red. Something went wrong and needs fixing.
 *
 * The colour is in the edge and the icon; the words stay in the text colour,
 * so they're easy to read in every tone. Errors are announced to screen
 * readers as soon as they appear.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Container (container): the box, coloured edge. Always shown. tone.
 * 2. Icon (icon-start): always shown; each tone has its own.
 * 3. Label (label): the title. Required. title.
 * 4. Helper text (helper-text): the detail. Optional. children.
 * 5. Action (action): optional. action. Buttons or links.
 *
 * Plain React, no framework imports. Needs icons.tsx next to it.
 */

import type { ReactNode } from "react";
import { InfoIcon, RedInfoIcon, WarningIcon } from "./icons";

export type AlertTone = "info" | "warning" | "error";

export interface AlertProps {
  tone?: AlertTone;
  /** A short summary, like "Changes not saved". */
  title: ReactNode;
  /** More detail and what to do next. */
  children?: ReactNode;
  /** Buttons or links, like "Try again". */
  action?: ReactNode;
  className?: string;
}

const tones: Record<AlertTone, { box: string; icon: string; Icon: typeof InfoIcon }> = {
  info: { box: "border-border border-l-control-border bg-muted", icon: "text-muted-foreground", Icon: InfoIcon },
  warning: { box: "border-warning bg-warning-subtle", icon: "text-warning", Icon: WarningIcon },
  error: { box: "border-error bg-error-subtle", icon: "text-error", Icon: RedInfoIcon },
};

export function Alert({ tone = "info", title, children, action, className = "" }: AlertProps) {
  const { box, icon, Icon } = tones[tone];
  return (
    <div
      // Errors interrupt; the others wait for a pause in what the screen reader is saying.
      role={tone === "error" ? "alert" : "status"}
      data-part="container"
      className={`flex gap-3 rounded-control border border-l-4 p-3 text-sm ${box} ${className}`}
    >
      <Icon data-part="icon-start" size={20} className={`shrink-0 ${icon}`} />
      <div className="min-w-0 flex-1 space-y-1">
        <p data-part="label" className="font-medium text-foreground">{title}</p>
        {children && <div data-part="helper-text" className="text-foreground/80 leading-6">{children}</div>}
        {action && <div data-part="action" className="flex flex-wrap gap-2 pt-1">{action}</div>}
      </div>
    </div>
  );
}
