"use client";

import { useRef, useState } from "react";
import { Button } from "@/msingi/button";
import { EmptyState } from "@/msingi/empty-state";
import { ToggleGroup } from "@/msingi/toggle-group";
import { DocumentIcon, FilterIcon, SearchIcon } from "./demo-icons";

/** The first example on the page: filtered to nothing, with a way back. */
export function IntroDemo() {
  return (
    <EmptyState
      icon={<FilterIcon />}
      title="No items match these filters"
      description="Try a different status, or clear the filters to see every item."
      action={<Button>Clear filters</Button>}
    />
  );
}

/** Nothing yet: a small empty state inside a panel. */
export function NothingYetDemo() {
  return (
    <section className="w-full max-w-md rounded-control border border-border">
      <h3 className="border-b border-border px-4 py-2 text-sm font-medium">Saved items</h3>
      <EmptyState
        size="sm"
        icon={<DocumentIcon />}
        title="No saved items yet"
        description="Items you save will show up here."
      />
    </section>
  );
}

/** Filtered to nothing: pick a status with no items, then press Show all items. */
export function FilterDemo() {
  const items = [
    { title: "Annual report", status: "Draft" },
    { title: "Budget summary", status: "In review" },
    { title: "Meeting notes", status: "Draft" },
  ];

  const [status, setStatus] = useState("Published");
  const shown = status === "All" ? items : items.filter((item) => item.status === status);
  const filtersRef = useRef<HTMLDivElement>(null);

  function showAll() {
    setStatus("All");
    filtersRef.current?.querySelector("button")?.focus();
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div ref={filtersRef}>
        <ToggleGroup
          size="sm"
          label="Status"
          options={["All", "Draft", "In review", "Published"]}
          value={status}
          onValueChange={setStatus}
        />
      </div>
      <div className="rounded-control border border-border">
        {shown.length === 0 ? (
          <EmptyState
            size="sm"
            icon={<FilterIcon />}
            title={`No items marked "${status}"`}
            description="None of these items has been published yet."
            action={
              <Button size="sm" onClick={showAll}>
                Show all items
              </Button>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {shown.map((item) => (
              <li key={item.title} className="flex justify-between px-4 py-2 text-sm">
                {item.title}
                <span className="text-muted-foreground">{item.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** No search results: starts with a search that finds nothing. */
export function SearchDemo() {
  const items = ["Annual report", "Budget summary", "Meeting notes", "Project plan"];

  const [query, setQuery] = useState("Otieno");
  const found = items.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Search items
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-8 rounded-control border border-border bg-background px-2 text-sm"
        />
      </label>
      <div className="rounded-control border border-border">
        {found.length === 0 ? (
          <EmptyState
            size="sm"
            icon={<SearchIcon />}
            title={`No items match "${query.trim()}"`}
            description="Check the spelling, or try a shorter word."
          />
        ) : (
          <ul className="divide-y divide-border">
            {found.map((item) => (
              <li key={item} className="px-4 py-2 text-sm">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
