/**
 * Msingi Text link: one look for links in words, like "see the Button page".
 *
 * - default: underlined, in the text colour. Use it inside sentences, where
 *   the underline is what tells a link apart from the words around it.
 * - quiet: grey, underlined only on hover. Only for links that stand alone,
 *   like a footer or a list of related pages, never inside a sentence.
 *
 * Links to other sites (any address starting http:// or https://) open in a
 * new tab, with a small arrow and "opens in a new tab" for screen readers.
 * Pass external={false} to keep one in the same tab.
 *
 * Pass renderLink to use your framework's own Link for pages in your site.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Label (label): the linked words. Required. children, variant.
 * 2. Icon (icon-end): the ↗ arrow. Shown only for other sites. external.
 *
 * Plain React, no framework imports. Needs icons.tsx next to it.
 */

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ExternalLinkIcon } from "./icons";

export type TextLinkVariant = "default" | "quiet";

export interface TextLinkRenderProps {
  href: string;
  className: string;
  children: ReactNode;
}

export interface TextLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: TextLinkVariant;
  /** Opens in a new tab with an arrow. Default: true for http(s) addresses. */
  external?: boolean;
  /** Draws links within your site with your framework's Link. Default: a plain <a>. */
  renderLink?: (props: TextLinkRenderProps) => ReactNode;
}

const variants: Record<TextLinkVariant, string> = {
  default: "font-medium text-foreground underline underline-offset-4 decoration-1 hover:decoration-2",
  quiet: "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
};

/** The classes alone, for when something else draws the link. */
export function textLinkClasses(variant: TextLinkVariant = "default", className = ""): string {
  return `${variants[variant]} rounded-[2px] ${className}`.trim();
}

export function TextLink({ href, variant = "default", external, renderLink, className, children, ...props }: TextLinkProps) {
  const opensNewTab = external ?? /^https?:\/\//.test(href);
  const classes = textLinkClasses(variant, className);

  if (opensNewTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" data-part="label" className={classes} {...props}>
        {children}
        {/* The arrow stays with the last word, so it never wraps onto a line alone. */}
        <span className="whitespace-nowrap">
          &#8288;
          <ExternalLinkIcon data-part="icon-end" size={14} className="ml-0.5 inline-block align-[-2px]" />
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
    );
  }
  if (renderLink) return renderLink({ href, className: classes, children });
  return (
    <a href={href} data-part="label" className={classes} {...props}>
      {children}
    </a>
  );
}
