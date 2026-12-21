/**
 * Msingi Breadcrumbs: the trail of pages above the one you're on, like
 * "Items / Reports / Annual report". Each step links back up.
 *
 * The last step is the page you're on: plain text, not a link.
 *
 * On phones there's rarely room for the whole trail, so by default it
 * shows only a back link to the page one level up: "← Reports".
 * Pass collapse={false} to show the whole trail at every width.
 *
 * Pass renderLink to use your framework's own Link.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Label (label): each page above this one, as a link. items.
 * 2. Connector (connector): the › between steps. Always shown.
 * 3. Label, current page (current): plain text, not a link. The last item.
 *
 * Plain React, no framework imports. Needs text-link.tsx and icons.tsx next to it.
 */

import type { ReactNode } from "react";
import { ArrowBackIcon, ChevronRightIcon } from "./icons";
import { textLinkClasses } from "./text-link";

export interface Crumb {
  title: string;
  /** Leave out for the page you're on. */
  href?: string;
}

export interface CrumbLinkProps {
  href: string;
  className: string;
  children: ReactNode;
}

export interface BreadcrumbsProps {
  /** From the top level down to the page you're on. */
  items: Crumb[];
  /** Below 640px, show only a back link to the page one level up. Default true. */
  collapse?: boolean;
  /** Draws links with your framework's Link. Default: a plain <a>. */
  renderLink?: (props: CrumbLinkProps) => ReactNode;
  className?: string;
}

const plainLink = (props: CrumbLinkProps) => <a {...props} />;

export function Breadcrumbs({ items, collapse = true, renderLink = plainLink, className = "" }: BreadcrumbsProps) {
  // The nearest step up that has a link: where "back" goes on a phone.
  const parent = [...items.slice(0, -1)].reverse().find((c) => c.href);

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
      <ol className={`${collapse && parent ? "hidden sm:flex" : "flex"} flex-wrap items-center gap-1.5 text-muted-foreground`}>
        {items.map((crumb, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${crumb.title}-${i}`} className="flex min-w-0 items-center gap-1.5">
              {last || !crumb.href ? (
                <span aria-current={last ? "page" : undefined} data-part={last ? "current" : "label"} className={last ? "font-medium text-foreground" : undefined}>
                  {crumb.title}
                </span>
              ) : (
                renderLink({
                  href: crumb.href,
                  className: textLinkClasses("quiet"),
                  children: <span data-part="label">{crumb.title}</span>,
                })
              )}
              {/* Icons are hidden from screen readers, which say "list, 3 items" instead. */}
              {!last && <ChevronRightIcon data-part="connector" size={16} className="shrink-0" />}
            </li>
          );
        })}
      </ol>

      {collapse && parent?.href && (
        <p className="sm:hidden">
          {renderLink({
            href: parent.href,
            className: `${textLinkClasses("quiet")} inline-flex items-center gap-1`,
            children: (
              <>
                <ArrowBackIcon size={16} />
                <span>
                  <span className="sr-only">Back to </span>
                  {parent.title}
                </span>
              </>
            ),
          })}
        </p>
      )}
    </nav>
  );
}
