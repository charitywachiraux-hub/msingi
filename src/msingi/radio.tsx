"use client";

/**
 * Msingi Radio group: pick exactly one from a few options that are all worth
 * seeing at once, like "Monthly / Yearly". For more than about six options,
 * use Select.
 *
 * It's the browser's own radio buttons, drawn to match Msingi, so the
 * keyboard works as people expect: Tab moves into the group, the arrow keys
 * move between options. The question is a fieldset legend, so screen readers
 * read it before each option.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Label (label): the question, as the legend. Required. legend.
 * 2. Helper text (helper-text): optional. helperText, for the group or one option.
 * 3. Indicator (indicator): the circle and its dot. Always shown.
 * 4. Error message (error-message): optional. error.
 * Each option also has its own label (option-label).
 *
 * Plain React, no framework imports. Needs checkbox.tsx, field.tsx and icons.tsx next to it.
 */

import { useId, type ReactNode } from "react";
import { choiceBase, type ChoiceGroupProps } from "./checkbox";
import { FieldMessage } from "./field";

export interface RadioOption {
  value: string;
  label: ReactNode;
  /** A line of help under this option. */
  helperText?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps extends Omit<ChoiceGroupProps, "children"> {
  /** Shared by every radio, so the browser knows they belong together. Default: one made for you. */
  name?: string;
  options: RadioOption[];
  /** The chosen value, when you keep it in state. */
  value?: string;
  /** The first choice, when you don't. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}

export function RadioGroup({
  legend,
  helperText,
  error,
  optional,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  required,
  disabled,
  className = "",
}: RadioGroupProps) {
  const id = useId();
  const groupName = name ?? id;
  const describedBy = [helperText && `${id}-helper`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <fieldset aria-describedby={describedBy} disabled={disabled} className={`space-y-1.5 ${className}`}>
      <legend data-part="label" className="text-sm font-medium">
        {legend}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </legend>
      {helperText && <FieldMessage id={`${id}-helper`}>{helperText}</FieldMessage>}
      <div className={`space-y-2 pt-1 ${error ? "border-l-2 border-error pl-3" : ""}`}>
        {options.map((o) => {
          const optionId = `${id}-${o.value}`;
          const off = disabled || o.disabled;
          return (
            <div key={o.value} className="flex gap-2.5">
              <span className="relative flex">
                <input
                  type="radio"
                  id={optionId}
                  name={groupName}
                  value={o.value}
                  required={required}
                  disabled={o.disabled}
                  aria-describedby={o.helperText ? `${optionId}-helper` : undefined}
                  data-part="indicator"
                  {...(value !== undefined
                    ? { checked: value === o.value, onChange: () => onValueChange?.(o.value) }
                    : { defaultChecked: defaultValue === o.value, onChange: () => onValueChange?.(o.value) })}
                  className={`${choiceBase} rounded-full`}
                />
                {/* The dot shows only when the radio before it is chosen. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[5px] top-[7px] hidden size-1.5 rounded-full bg-accent-contrast peer-checked:block"
                />
              </span>
              <div className="min-w-0">
                <label
                  htmlFor={optionId}
                  data-part="option-label"
                  className={`text-sm ${off ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer"}`}
                >
                  {o.label}
                </label>
                {o.helperText && <FieldMessage id={`${optionId}-helper`}>{o.helperText}</FieldMessage>}
              </div>
            </div>
          );
        })}
      </div>
      {error && (
        <FieldMessage id={`${id}-error`} tone="error">
          {error}
        </FieldMessage>
      )}
    </fieldset>
  );
}
