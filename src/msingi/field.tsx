/**
 * Msingi Field: the parts every form control shares. The label above, help
 * text under it, and an error message that replaces the help when something
 * is wrong. Text input, Textarea and Select are built on it; use it for any
 * control of your own.
 *
 * - Field: wraps one control. Pass a function that gets the props to spread
 *   on the control (id, aria-describedby, aria-invalid), so the label, help
 *   and error are tied to it for screen readers.
 * - FieldMessage: the help or error line on its own, for groups of checkboxes
 *   and radios, which use a fieldset instead of a label.
 * - controlClasses: the border, size and states of a text-like control.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Label (label): required. label. Add optional for "(optional)".
 * 2. Helper text (helper-text): optional. helperText. Help that stays.
 * 3. Container (container): the box itself. Always shown. size.
 * 4. Error message (error-message): optional. error. Shows only when something is wrong.
 *
 * Plain React, no framework imports. Needs icons.tsx next to it.
 */

import { useId, type ReactNode } from "react";
import { RedInfoIcon } from "./icons";

export type ControlSize = "sm" | "md";

/** The props a control needs to be tied to its label, help and error. */
export interface ControlProps {
  id: string;
  "data-part": "container";
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FieldProps {
  /** What the field is, like "Email". Always shown. */
  label: ReactNode;
  /** Help that stays under the label, like the format to use. */
  helperText?: ReactNode;
  /** What's wrong and how to fix it. Shows in place of nothing, under the control. */
  error?: ReactNode;
  /** Adds "(optional)" after the label. Mark the few optional fields, not the many required ones. */
  optional?: boolean;
  /** Your own id for the control. Default: one made for you. */
  id?: string;
  children: (control: ControlProps) => ReactNode;
  className?: string;
}

export function Field({ label, helperText, error, optional, id, children, className = "" }: FieldProps) {
  const made = useId();
  const controlId = id ?? made;
  const helperId = `${controlId}-helper`;
  const errorId = `${controlId}-error`;
  const describedBy = [helperText && helperId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={controlId} data-part="label" className="block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {helperText && <FieldMessage id={helperId}>{helperText}</FieldMessage>}
      {children({ id: controlId, "data-part": "container", "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {error && (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      )}
    </div>
  );
}

export interface FieldMessageProps {
  id?: string;
  /** "helper" is grey help; "error" is red, with an icon so it doesn't rely on colour. */
  tone?: "helper" | "error";
  children: ReactNode;
}

export function FieldMessage({ id, tone = "helper", children }: FieldMessageProps) {
  if (tone === "error") {
    return (
      <p id={id} data-part="error-message" className="flex gap-1.5 text-sm text-error">
        <RedInfoIcon size={16} className="mt-0.5 shrink-0" />
        <span>{children}</span>
      </p>
    );
  }
  return (
    <p id={id} data-part="helper-text" className="text-sm text-muted-foreground">
      {children}
    </p>
  );
}

const heights: Record<ControlSize, string> = { sm: "h-7", md: "h-8" };
const sizes: Record<ControlSize, string> = {
  // 16px text on phones, because iPhones zoom into any field with smaller text.
  sm: "px-2 text-base sm:text-xs",
  md: "px-2.5 text-base sm:text-sm",
};

/** Border, size and states for text-like controls: inputs and selects. Multiline leaves the height to rows. */
export function controlClasses(size: ControlSize = "md", className = "", multiline = false): string {
  return [
    "block w-full rounded-control border border-control-border bg-background text-foreground",
    "placeholder:text-muted-foreground transition-colors hover:border-foreground",
    "aria-invalid:border-error aria-invalid:hover:border-error",
    "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
    multiline ? "" : heights[size],
    sizes[size],
    className,
  ].join(" ");
}
