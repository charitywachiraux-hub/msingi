/**
 * Msingi Pagination: moves between pages of a long list.
 *
 * Two ways to use it:
 * - Links (the usual case): pass getHref, so each page has its own address
 *   that people can share and go back to. Pass renderLink to use your
 *   framework's own Link instead of a plain <a>.
 * - Buttons: pass onPageChange when the list lives in the page itself, with
 *   no address per page.
 *
 * With totalPages it shows numbers: always seven slots, so it stays steady
 * as you move. Without it (you only know there is more), pass hasMore
 * and it shows "Page 3" between Previous and Next.
 *
 * On small screens the numbers fold into "Page 3 of 12".
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Action (action): Previous and Next. Always shown.
 * 2. Label (label): the page numbers, with a gap (gap) for skipped ones.
 * 3. Indicator (indicator): the page you're on. page.
 * On phones the numbers become Helper text (helper-text): "Page 2 of 3".
 *
 * Plain React, no framework imports. Needs button.tsx next to it.
 */

import type { ReactNode } from "react";
import { Button, buttonClasses, type ButtonSize } from "./button";

export type PageItem = number | "ellipsis";

export interface PaginationLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-current"?: "page";
}

export interface PaginationProps {
  /** The page being shown, counting from 1. */
  page: number;
  /** How many pages there are. Leave it out when you don't know, and use hasMore. */
  totalPages?: number;
  /** When there is no totalPages: is there a page after this one? Default: false. */
  hasMore?: boolean;
  /** The address of a page, for example (p) => `?page=${p}`. Makes each page a link. */
  getHref?: (page: number) => string;
  /** Draws a link with your framework's Link. Default: a plain <a>. */
  renderLink?: (props: PaginationLinkProps) => ReactNode;
  /** Called with the new page, when pages are buttons rather than links. */
  onPageChange?: (page: number) => void;
  /** How many pages to show on each side of the current one. Default: 1. */
  siblings?: number;
  /** sm is 28px tall, md is 32px. Default: "md". */
  size?: ButtonSize;
  /** Names the navigation for screen readers. Default: "Pagination". */
  label?: string;
  className?: string;
}

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/**
 * Which pages to show. Always the first and last page, the current one and
 * its siblings, with "ellipsis" for the gaps. The number of slots stays the
 * same wherever you are, so the layout stays steady.
 */
export function paginationRange(page: number, totalPages: number, siblings = 1): PageItem[] {
  const slots = siblings * 2 + 5; // first, last, current, two gaps
  if (totalPages <= slots) return range(1, totalPages);

  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, totalPages);
  const leftGap = left > 3;
  const rightGap = right < totalPages - 2;
  const edge = siblings * 2 + 3;

  if (!leftGap) return [...range(1, edge), "ellipsis", totalPages];
  if (!rightGap) return [1, "ellipsis", ...range(totalPages - edge + 1, totalPages)];
  return [1, "ellipsis", ...range(left, right), "ellipsis", totalPages];
}

const defaultLink = ({ children, ...props }: PaginationLinkProps) => <a {...props}>{children}</a>;

export function Pagination({
  page,
  totalPages,
  hasMore = false,
  getHref,
  renderLink = defaultLink,
  onPageChange,
  siblings = 1,
  size = "md",
  label = "Pagination",
  className,
}: PaginationProps) {
  const last = totalPages ?? (hasMore ? page + 1 : page);
  if (last <= 1) return null;

  const current = Math.min(Math.max(page, 1), last);
  const hasPrevious = current > 1;
  const hasNext = totalPages ? current < totalPages : hasMore;

  // One control for any page: a link when there are addresses, otherwise a button.
  function control(target: number, children: ReactNode, opts: { ariaLabel?: string; current?: boolean } = {}) {
    const classes = buttonClasses({
      variant: opts.current ? "filled" : "outlined",
      size,
      className: "min-w-8 tabular-nums",
    });
    if (getHref) {
      return renderLink({
        href: getHref(target),
        className: classes,
        children,
        "aria-label": opts.ariaLabel,
        "aria-current": opts.current ? "page" : undefined,
      });
    }
    return (
      <button
        type="button"
        className={classes}
        aria-label={opts.ariaLabel}
        aria-current={opts.current ? "page" : undefined}
        onClick={() => onPageChange?.(target)}
      >
        {children}
      </button>
    );
  }

  // Previous and Next stay in place at the ends, turned off, so nothing shifts.
  function step(direction: "previous" | "next") {
    const enabled = direction === "previous" ? hasPrevious : hasNext;
    const target = direction === "previous" ? current - 1 : current + 1;
    const ariaLabel = direction === "previous" ? "Previous page" : "Next page";
    const children =
      direction === "previous" ? (
        <>
          <span aria-hidden="true">←</span>
          <span className="hidden sm:inline">Previous</span>
        </>
      ) : (
        <>
          <span className="hidden sm:inline">Next</span>
          <span aria-hidden="true">→</span>
        </>
      );
    if (!enabled) {
      return (
        <Button size={size} disabled aria-label={ariaLabel}>
          {children}
        </Button>
      );
    }
    return control(target, children, { ariaLabel });
  }

  const status = totalPages ? `Page ${current} of ${totalPages}` : `Page ${current}`;
  const statusClasses = `px-2 tabular-nums text-muted-foreground ${size === "sm" ? "text-xs" : "text-sm"}`;

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap items-center gap-1">
        <li data-part="action">{step("previous")}</li>

        {totalPages ? (
          <>
            {paginationRange(current, totalPages, siblings).map((item, i) => (
              <li
                key={item === "ellipsis" ? `gap-${i}` : item}
                data-part={item === current ? "indicator" : item === "ellipsis" ? "gap" : "label"}
                className="hidden sm:block"
              >
                {item === "ellipsis" ? (
                  <span aria-hidden="true" className={`inline-flex min-w-8 justify-center ${statusClasses}`}>
                    …
                  </span>
                ) : (
                  control(item, item, { ariaLabel: `Page ${item}`, current: item === current })
                )}
              </li>
            ))}
            <li data-part="helper-text" className={`sm:hidden ${statusClasses}`}>{status}</li>
          </>
        ) : (
          <li className={statusClasses}>{status}</li>
        )}

        <li>{step("next")}</li>
      </ul>
    </nav>
  );
}
