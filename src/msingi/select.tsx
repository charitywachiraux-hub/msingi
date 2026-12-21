/**
 * Msingi Select: pick one option from a list that's too long for radios,
 * like a country or a category.
 *
 * It's the browser's own <select>, styled to match Text input. That's on
 * purpose: the browser already gets the keyboard, screen readers and phones
 * right (on a phone it opens the phone's own picker), which a hand-made list
 * rarely does.
 *
 * Comes with its label, optional help text and an error message (see field.tsx).
 *
 * Anatomy: Label, Helper text, Container, Icon (icon-end, the ▾), Error message.
 * See field.tsx for all but the icon.
 *
 * Plain React, no framework imports. Needs field.tsx and icons.tsx next to it.
 */

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { controlClasses, Field, type ControlSize } from "./field";
import { ChevronDownIcon } from "./icons";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<ComponentPropsWithoutRef<"select">, "size" | "className" | "children"> {
  label: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  /** The options. Plain strings work when the label and value are the same. */
  options: (SelectOption | string)[];
  /** A first, empty choice like "Choose a category". Needs required or a check, or it can be sent empty. */
  placeholder?: string;
  size?: ControlSize;
  /** Classes on the whole field, label included. */
  className?: string;
}

export function Select({ label, helperText, error, optional, options, placeholder, size = "md", className, id, ...props }: SelectProps) {
  return (
    <Field label={label} helperText={helperText} error={error} optional={optional} id={id} className={className}>
      {(control) => (
        <div className="relative">
          <select {...control} {...props} className={controlClasses(size, "cursor-pointer appearance-none pr-8")}>
            {placeholder !== undefined && <option value="">{placeholder}</option>}
            {options.map((o) => {
              const opt = typeof o === "string" ? { value: o, label: o } : o;
              return (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              );
            })}
          </select>
          <ChevronDownIcon data-part="icon-end" size={16} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        </div>
      )}
    </Field>
  );
}
