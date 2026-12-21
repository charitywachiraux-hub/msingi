/**
 * Msingi Toggle group: a row of options where exactly one is on, like
 * "All · National Assembly · Senate". Picking one turns the others off.
 *
 * Use it for a quick choice between two to five views of the same list.
 * For tags where several can be on at once, use filter Chips instead.
 *
 * Two ways to use it, like Pagination:
 * - Links (the usual case): pass getHref, so each choice has its own address
 *   (?house=senate) that people can share and go back to. Pass renderLink to
 *   use your framework's own Link instead of a plain <a>.
 * - Buttons: pass onValueChange when the choice lives in the page itself.
 *
 * The chosen option is filled, the others outlined, using the Msingi Button
 * styles. It wraps onto a new line when there isn't room.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Container (container): the row. label.
 * 2. Indicator (indicator): the option that's on. value.
 * 3. Label (label): each option. options.
 *
 * Plain React, no framework imports. Needs button.tsx next to it.
 */

import { Fragment, type ReactNode } from "react";
import { buttonClasses, type ButtonSize } from "./button";

export interface ToggleOption {
  /** What gets passed to getHref and onValueChange, like "senate". Use "" for "All". */
  value: string;
  /** What people see, like "Senate". */
  label: ReactNode;
}

export interface ToggleLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  "aria-current"?: "true";
}

export interface ToggleGroupProps {
  /** The options, in order. Plain strings work when the label and value are the same. */
  options: (ToggleOption | string)[];
  /** The value of the option that is on. */
  value: string;
  /** Names the group for screen readers, like "House". Shown to nobody else. */
  label: string;
  /** The address for an option, for example (v) => `?house=${v}`. Makes each option a link. */
  getHref?: (value: string) => string;
  /** Draws a link with your framework's Link. Default: a plain <a>. */
  renderLink?: (props: ToggleLinkProps) => ReactNode;
  /** Called with the new value, when options are buttons rather than links. */
  onValueChange?: (value: string) => void;
  /** sm is 28px tall, md is 32px. Default: "md". */
  size?: ButtonSize;
  className?: string;
}

const defaultLink = ({ children, ...props }: ToggleLinkProps) => <a {...props}>{children}</a>;

const toOption = (o: ToggleOption | string): ToggleOption => (typeof o === "string" ? { value: o, label: o } : o);

export function ToggleGroup({
  options,
  value,
  label,
  getHref,
  renderLink = defaultLink,
  onValueChange,
  size = "md",
  className,
}: ToggleGroupProps) {
  return (
    <div role="group" aria-label={label} data-part="container" className={["flex flex-wrap gap-1", className].filter(Boolean).join(" ")}>
      {options.map(toOption).map((option) => {
        const on = option.value === value;
        const classes = buttonClasses({ variant: on ? "filled" : "outlined", size });

        if (getHref) {
          return (
            <Fragment key={option.value}>
              {renderLink({
                href: getHref(option.value),
                className: classes,
                children: option.label,
                "aria-current": on ? "true" : undefined,
              })}
            </Fragment>
          );
        }

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            data-part={on ? "indicator" : "label"}
            className={classes}
            onClick={() => {
              if (!on) onValueChange?.(option.value);
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
