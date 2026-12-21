"use client";

import { useMemo, useState } from "react";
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
