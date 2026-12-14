"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docsNav } from "@/lib/nav";

export default function DocsSidebar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Docs" className="space-y-6 text-sm">
      {docsNav.map((group) => (
        <div key={group.title}>
          <p className="mb-2 px-2 font-medium">{group.title}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-control px-2 py-1 ${
                      active
                        ? "bg-highlight font-medium text-highlight-foreground"
                        : "text-muted-foreground hover:bg-hover hover:text-foreground"
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
