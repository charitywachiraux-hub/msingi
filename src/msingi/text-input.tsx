/**
 * Msingi Text input and Textarea: a labelled box to type into. One line for
 * short answers like a name or an email, several lines for notes.
 *
 * Each comes with its label, optional help text and an error message,
 * all tied to the box for screen readers (see field.tsx).
 *
 * Everything an <input> or <textarea> takes still works: type, name,
 * value, onChange, required, autoComplete and so on.
 *
 * Anatomy: Label, Helper text, Container (the box), Error message. See field.tsx.
 *
 * Plain React, no framework imports. Needs field.tsx and icons.tsx next to it.
 */

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { controlClasses, Field, type ControlSize } from "./field";

interface FieldParts {
  label: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  /** Classes on the whole field, label included. */
  className?: string;
}

export interface TextInputProps extends FieldParts, Omit<ComponentPropsWithoutRef<"input">, "size" | "className"> {
  /** 28px or 32px tall. Default "md". */
  size?: ControlSize;
}

export function TextInput({ label, helperText, error, optional, className, size = "md", id, type = "text", ...props }: TextInputProps) {
  return (
    <Field label={label} helperText={helperText} error={error} optional={optional} id={id} className={className}>
      {(control) => <input type={type} {...control} {...props} className={controlClasses(size)} />}
    </Field>
  );
}

export interface TextareaProps extends FieldParts, Omit<ComponentPropsWithoutRef<"textarea">, "className"> {
  /** How many lines show before it scrolls. Default 4. */
  rows?: number;
}

export function Textarea({ label, helperText, error, optional, className, id, rows = 4, ...props }: TextareaProps) {
  return (
    <Field label={label} helperText={helperText} error={error} optional={optional} id={id} className={className}>
      {(control) => (
        <textarea
          rows={rows}
          {...control}
          {...props}
          // Same look as Text input; the height comes from rows, and people can drag it taller.
          className={controlClasses("md", "min-h-16 resize-y py-2 leading-6", true)}
        />
      )}
    </Field>
  );
}
