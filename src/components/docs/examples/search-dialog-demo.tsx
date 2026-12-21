"use client";

import { useMemo, useState } from "react";
import { SearchIcon } from "@/msingi/icons";
import { SearchButton, SearchDialog, type SearchResult } from "@/msingi/search-dialog";

const items: SearchResult[] = [
  { id: "annual-report", title: "Annual report", description: "Reports" },
  { id: "budget-summary", title: "Budget summary", description: "Reports" },
  { id: "meeting-notes", title: "Meeting notes", description: "Notes" },
  { id: "project-plan", title: "Project plan", description: "Plans" },
  { id: "team-handbook", title: "Team handbook", description: "Guides" },
];

export function SearchDemo() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.title.toLowerCase().includes(q)) : items;
  }, [query]);

  return (
    <div className="flex flex-col items-center gap-3">
      <SearchButton
        label="Search items"
        onClick={() => {
          setQuery("");
          setOpen(true);
        }}
      />
      <SearchDialog
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        results={results}
        onSelect={(r) => setPicked(r.title)}
        label="Search items"
        placeholder="Search items"
        shortcut={false}
      />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {picked ? `You opened "${picked}"` : "Nothing opened yet"}
      </p>
    </div>
  );
}

/** The Anatomy picture: the button alone, with its shortcut. */
export function SearchButtonDemo() {
  return <SearchButton onClick={() => {}} />;
}

/**
 * A still picture of the search box open, with "an" typed, so people can see
 * it without opening it. It copies SearchDialog's look; it isn't interactive.
 */
export function SearchOpenPicture() {
  const shown = items.filter((i) => i.title.toLowerCase().includes("an"));
  return (
    <div
      inert
      aria-label="Picture of the search box open"
      role="img"
      className="w-full max-w-md overflow-hidden rounded-control border border-border bg-background text-foreground shadow-xl"
    >
      <div className="flex items-center gap-2 border-b border-focus px-3">
        <SearchIcon size={16} className="shrink-0" />
        <span className="flex h-12 flex-1 items-center text-sm">an</span>
      </div>
      <ul className="p-2">
        {shown.map((r, i) => (
          <li key={r.id} className={`flex items-center gap-3 rounded-control px-3 py-2 ${i === 0 ? "bg-pressed" : ""}`}>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{r.title}</span>
              <span className="block truncate text-xs text-muted-foreground">{r.description}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="hidden gap-4 border-t border-border px-3 py-2 text-xs text-muted-foreground sm:flex">
        <span>↑ ↓ to move</span>
        <span>Enter to open</span>
        <span>Esc to close</span>
      </div>
    </div>
  );
}
