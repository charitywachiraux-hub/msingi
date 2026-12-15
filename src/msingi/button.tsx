/**
 * Msingi Button: the one way to render an action.
 *
 * Variants
 * - filled:   the main action in a group. Use one per group.
 * - outlined: secondary actions, like filters, pagination or "load more".
 * - text:     quiet actions that sit inside content.
 *
 * Sizes: sm (28px) for dense rows, md (32px) for toolbars and forms.
 * iconOnly makes it square, for a button that holds only an icon.
 *
 * States are built in: hover, pressed, keyboard focus and disabled. Colours
 * come from Msingi's role tokens, so a product's theme changes the look
 * without changing this file.
 *
 * Plain React, no framework imports, so it works in Next.js, React Router or
 * any React app. For a link that looks like a button, pass buttonClasses()
 * to your framework's own Link.
 */

import type { ComponentPropsWithoutRef } from "react";

export type ButtonVariant = "filled" | "outlined" | "text";
export type ButtonSize = "sm" | "md";

export interface ButtonStyleOptions {
  /** How much the button stands out. Default: "outlined". */
  variant?: ButtonVariant;
  /** sm is 28px tall, md is 32px. Default: "md". */
  size?: ButtonSize;
  /** Stretch to the width of its container. Default: false. */
  fullWidth?: boolean;
  /** A square button holding only an icon. Give it an aria-label. Default: false. */
  iconOnly?: boolean;
  /** Extra classes, added last. */
  className?: string;
}

export type ButtonProps = ButtonStyleOptions & ComponentPropsWithoutRef<"button">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border font-medium " +
  "whitespace-nowrap cursor-pointer transition-colors " +
  "disabled:cursor-not-allowed aria-disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  filled:
    "border-transparent bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed " +
    "disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
  outlined:
    "border-border bg-background text-foreground hover:border-foreground hover:bg-hover active:bg-pressed " +
    "disabled:border-border disabled:bg-background disabled:text-muted-foreground",
  text:
    "border-transparent bg-transparent text-foreground hover:bg-hover active:bg-pressed " +
    "disabled:bg-transparent disabled:text-muted-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-7 px-2.5 text-xs",
  md: "h-8 px-3 text-sm",
};

const iconSizes: Record<ButtonSize, string> = {
  sm: "size-7 text-xs",
  md: "size-8 text-sm",
};

export function buttonClasses({
  variant = "outlined",
  size = "md",
  fullWidth = false,
  iconOnly = false,
  className,
}: ButtonStyleOptions = {}): string {
  return [base, variants[variant], iconOnly ? iconSizes[size] : sizes[size], fullWidth && "w-full", className].filter(Boolean).join(" ");
}

export function Button({ variant, size, fullWidth, iconOnly, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, fullWidth, iconOnly, className })} {...props} />;
}
