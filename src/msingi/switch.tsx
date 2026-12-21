"use client";

/**
 * Msingi Switch: turn a setting on or off, and it takes effect straight away,
 * like "Email notifications". If the choice only counts once a form is sent,
 * use Checkbox instead: a switch promises something happens now.
 *
 * It's a button with role="switch", so screen readers say "on" or "off",
 * and Space or Enter flips it. The label sits beside it and can be clicked too.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Indicator (indicator): the track and its knob. Always shown. checked.
 * 2. Label (label): required. label. Names the setting.
 * 3. Helper text (helper-text): optional. helperText. What turning it on does.
 *
 * Plain React, no framework imports. Needs field.tsx and icons.tsx next to it.
 */

import { useId, useState, type ReactNode } from "react";
import { FieldMessage } from "./field";

export interface SwitchProps {
  label: ReactNode;
  /** A line of help under the label, like what turning it on does. */
  helperText?: ReactNode;
  /** On or off, when you keep it in state. */
  checked?: boolean;
  /** Starting state, when you don't. Default off. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Put the switch after the label, as settings lists often do. Default before. */
  labelFirst?: boolean;
  className?: string;
}

export function Switch({
  label,
  helperText,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  labelFirst = false,
  className = "",
}: SwitchProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultChecked);
  const on = checked ?? own;

  const toggle = (
    <button
      type="button"
      role="switch"
      id={id}
      data-part="indicator"
      aria-checked={on}
      aria-describedby={helperText ? `${id}-helper` : undefined}
      disabled={disabled}
      onClick={() => {
        setOwn(!on);
        onCheckedChange?.(!on);
      }}
      className={[
        "relative mt-px inline-flex h-[18px] w-8 shrink-0 cursor-pointer items-center rounded-full border transition-colors",
        on ? "border-accent bg-accent hover:bg-accent-hover" : "border-control-border bg-muted hover:border-foreground",
        "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:opacity-60",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "size-3 rounded-full shadow-sm transition-transform motion-reduce:transition-none",
          on ? "translate-x-[16px] bg-accent-contrast" : "translate-x-[1px] bg-foreground/70",
        ].join(" ")}
      />
    </button>
  );

  return (
    <div className={`flex gap-2.5 ${labelFirst ? "justify-between" : ""} ${className}`}>
      {!labelFirst && toggle}
      <div className="min-w-0">
        <label
          htmlFor={id}
          data-part="label"
          className={`text-sm ${disabled ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer"}`}
        >
          {label}
        </label>
        {helperText && <FieldMessage id={`${id}-helper`}>{helperText}</FieldMessage>}
      </div>
      {labelFirst && toggle}
    </div>
  );
}
