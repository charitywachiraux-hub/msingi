import { Suspense } from "react";
import DocsSidebar from "@/components/docs-sidebar";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto flex max-w-screen-2xl gap-10 px-4 sm:px-6">
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 md:block">
        <Suspense>
          <DocsSidebar />
        </Suspense>
      </aside>
      <main className="min-w-0 max-w-3xl flex-1 py-10">{children}</main>
    </div>
  );
}
