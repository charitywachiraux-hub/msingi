"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/lib/nav";
import { SidebarMenu, SidebarNav, type NavLinkProps } from "@/msingi/sidebar-nav";

const nextLink = ({ href, ...props }: NavLinkProps) => <Link href={href} {...props} />;

/** The docs sidebar on wide screens. Built on Msingi Sidebar nav. */
export default function DocsSidebar() {
  return <SidebarNav sections={docsNav} currentHref={usePathname()} label="Docs" renderLink={nextLink} />;
}

/** The same pages on phones, behind a Menu button in the header. */
export function DocsPhoneMenu() {
  return (
    <SidebarMenu
      sections={docsNav}
      currentHref={usePathname()}
      label="Docs"
      title="Msingi docs"
      renderLink={nextLink}
      className="-ml-2 md:hidden"
    />
  );
}
