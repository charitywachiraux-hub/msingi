/**
 * Msingi Checkbox: turn one thing on or off, or pick any number from a short
 * list, like "Email me" or the topics someone follows.
 *
 * - Checkbox: one box with its label, and optional help underneath.
 * - CheckboxGroup: a few checkboxes under one question, with help and an
 *   error for the group, like "Choose at least one topic".
 *
 * It's the browser's own checkbox, drawn to match Msingi, so the keyboard
 * (Space to tick) and screen readers work as people expect. The whole label
 * can be clicked, not just the box.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Indicator (indicator): the box and its tick. Always shown. checked.
 * 2. Label (label): required. label. Says what ticking it means.
 * 3. Helper text (helper-text): optional. helperText.
 * 4. Error message (error-message): optional. error.
 * In a group, the question is the group's Label (legend).
 *
 * Plain React, no framework imports. Needs field.tsx and icons.tsx next to it.
 */

import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { FieldMessage } from "./field";

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<"input">, "type" | "className"> {
  label: ReactNode;
  /** A line of help under the label. */
  helperText?: ReactNode;
  /** Red border and message, for a single box that must be ticked, like accepting terms. */
  error?: ReactNode;
  className?: string;
}

/** The box itself: tick drawn in, border strong enough to see (3:1). */
export const choiceBase =
  "peer relative mt-0.5 size-4 shrink-0 cursor-pointer appearance-none border border-control-border bg-background " +
  "transition-colors hover:border-foreground aria-invalid:border-error " +
  "checked:border-accent checked:bg-accent disabled:cursor-not-allowed disabled:border-border disabled:bg-muted";

export function Checkbox({ label, helperText, error, id, className = "", ...props }: CheckboxProps) {
  const made = useId();
  const boxId = id ?? made;
  const describedBy = [helperText && `${boxId}-helper`, error && `${boxId}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <div className="flex gap-2.5">
        <span className="relative flex">
          <input
            type="checkbox"
            id={boxId}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            data-part="indicator"
            className={`${choiceBase} rounded-[3px]`}
            {...props}
          />
          {/* The tick shows only when the box before it is checked. */}
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0.5 hidden size-4 text-accent-contrast peer-checked:block"
          >
            <path d="M4 8.5l2.5 2.5L12 5.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="min-w-0">
          <label
            htmlFor={boxId}
            data-part="label"
            className={`text-sm ${props.disabled ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer"}`}
          >
            {label}
          </label>
          {helperText && <FieldMessage id={`${boxId}-helper`}>{helperText}</FieldMessage>}
        </div>
      </div>
      {error && (
        <div className="mt-1.5">
          <FieldMessage id={`${boxId}-error`} tone="error">
            {error}
          </FieldMessage>
        </div>
      )}
    </div>
  );
}

export interface ChoiceGroupProps {
  /** The question, like "Topics". Read out before the options. */
  legend: ReactNode;
  helperText?: ReactNode;
  /** What's wrong with the choice, like "Choose at least one topic". */
  error?: ReactNode;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}

/** A question with several checkboxes. Put Checkbox items inside. */
export function CheckboxGroup({ legend, helperText, error, optional, children, className = "" }: ChoiceGroupProps) {
  const id = useId();
  return (
    <fieldset
      aria-describedby={[helperText && `${id}-helper`, error && `${id}-error`].filter(Boolean).join(" ") || undefined}
      className={`space-y-1.5 ${className}`}
    >
      <legend data-part="label" className="text-sm font-medium">
        {legend}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </legend>
      {helperText && <FieldMessage id={`${id}-helper`}>{helperText}</FieldMessage>}
      <div className={`space-y-2 pt-1 ${error ? "border-l-2 border-error pl-3" : ""}`}>{children}</div>
      {error && (
        <FieldMessage id={`${id}-error`} tone="error">
          {error}
        </FieldMessage>
      )}
    </fieldset>
  );
}
