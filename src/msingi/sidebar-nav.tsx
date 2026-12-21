"use client";

/**
 * Msingi Sidebar nav: a list of pages in named sections, with the page you're
 * on marked, like the sidebar on this site.
 *
 * - SidebarNav: the list. Sits in a side column on wide screens.
 * - SidebarMenu: the same list for phones. A "Menu" button opens it in a
 *   panel from the left; choosing a page, Esc, or tapping outside closes it.
 *
 * Pass renderLink to use your framework's own Link (Next.js or React Router),
 * so moving between pages stays fast. Without it, plain <a> links are used.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Heading (heading): each section's name. sections[].title.
 * 2. Label (label): each page, as a link. sections[].items.
 * 3. Indicator (indicator): the page you're on. currentHref.
 *
 * Plain React, no framework imports. Needs button.tsx and icons.tsx next to it.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClasses } from "./button";
import { CancelIcon } from "./icons";

export interface NavLink {
  title: string;
  href: string;
}

export interface NavSection {
  /** The small heading above the links, like "Components". */
  title: string;
  items: NavLink[];
}

export interface NavLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  "aria-current"?: "page";
}

export interface SidebarNavProps {
  sections: NavSection[];
  /** The address of the page you're on. Its link is marked. */
  currentHref: string;
  /** Names the nav for screen readers, like "Docs". */
  label: string;
  /** Draws a link. Default: a plain <a>. */
  renderLink?: (props: NavLinkProps) => ReactNode;
  className?: string;
}

const plainLink = (props: NavLinkProps) => <a {...props} />;

export function SidebarNav({ sections, currentHref, label, renderLink = plainLink, className = "" }: SidebarNavProps) {
  return (
    <nav aria-label={label} className={`space-y-6 text-sm ${className}`}>
      {sections.map((section) => (
        <div key={section.title}>
          <p data-part="heading" className="mb-2 px-2 font-medium">{section.title}</p>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const current = item.href === currentHref;
              return (
                <li key={item.href} data-part={current ? "indicator" : "label"}>
                  {renderLink({
                    href: item.href,
                    "aria-current": current ? "page" : undefined,
                    className: `block rounded-control px-2 py-1.5 ${
                      current
                        ? "bg-highlight font-medium text-highlight-foreground"
                        : "text-muted-foreground hover:bg-hover hover:text-foreground"
                    }`,
                    children: item.title,
                  })}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export interface SidebarMenuProps extends SidebarNavProps {
  /** The words at the top of the open panel. Default: the label. */
  title?: string;
}

/** The phone version: a Menu button that opens the nav in a panel from the left. */
export function SidebarMenu({ title, className = "", ...nav }: SidebarMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Close when the page changes, however it changed.
  const [shownFor, setShownFor] = useState(nav.currentHref);
  if (shownFor !== nav.currentHref) {
    setShownFor(nav.currentHref);
    setOpen(false);
  }

  // Keep the native dialog in step with `open`.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={buttonClasses({ variant: "text", iconOnly: true, className })}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title ?? nav.label}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A tap on the dark backdrop, or on any link, closes the panel.
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="m-0 h-dvh max-h-dvh w-[min(18rem,85vw)] max-w-none border-r border-border bg-background p-0 text-foreground backdrop:bg-black/40"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
            <p className="font-medium">{title ?? nav.label}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className={buttonClasses({ variant: "text", iconOnly: true })}
            >
              <CancelIcon />
            </button>
          </div>
          <SidebarNav {...nav} className="flex-1 overflow-y-auto px-2 py-4" />
        </div>
      </dialog>
    </>
  );
}
