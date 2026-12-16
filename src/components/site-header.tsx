import Link from "next/link";
import { headerNav } from "@/lib/nav";
import ThemeToggle from "@/components/theme-toggle";
import DocsSearch from "@/components/docs-search";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-4 px-4 sm:gap-6 sm:px-6">
        <Link href="/" className="font-semibold tracking-tight">
          msingi
        </Link>
        <nav aria-label="Main" className="flex items-center gap-3 text-sm sm:gap-4">
          {headerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DocsSearch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
