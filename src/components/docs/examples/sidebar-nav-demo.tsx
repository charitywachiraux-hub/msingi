"use client";

import { useState } from "react";
import { SidebarMenu, SidebarNav, type NavLinkProps, type NavSection } from "@/msingi/sidebar-nav";

const sections: NavSection[] = [
  {
    title: "Items",
    items: [
      { title: "All items", href: "#all" },
      { title: "Saved", href: "#saved" },
      { title: "Shared with me", href: "#shared" },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Profile", href: "#profile" },
      { title: "Settings", href: "#settings" },
    ],
  },
];

// In the examples, links change which page is marked instead of leaving this page.
function useDemoLink() {
  const [current, setCurrent] = useState("#all");
  const renderLink = ({ href, ...props }: NavLinkProps) => (
    <a
      href={href}
      {...props}
      onClick={(e) => {
        e.preventDefault();
        setCurrent(href);
      }}
    />
  );
  return { current, renderLink };
}

export function NavDemo() {
  const { current, renderLink } = useDemoLink();
  return (
    <div className="w-56 self-start">
      <SidebarNav sections={sections} currentHref={current} label="Example" renderLink={renderLink} />
    </div>
  );
}

export function MenuDemo() {
  const { current, renderLink } = useDemoLink();
  return (
    <div className="flex items-center gap-2">
      <SidebarMenu sections={sections} currentHref={current} label="Example" title="My items" renderLink={renderLink} />
      <span className="text-sm text-muted-foreground">Open the menu, then pick a page</span>
    </div>
  );
}
