"use client";

import { useState } from "react";
import type { ButtonSize } from "@/msingi/button";
import { ToggleGroup, type ToggleOption } from "@/msingi/toggle-group";
import { Chip } from "@/msingi/chip";

const views: ToggleOption[] = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
];

const shown: Record<string, string> = {
  "": "all items",
  active: "active items",
  archived: "archived items",
};

/** The view example: matches the code shown next to it, plus a line saying what's showing. */
export function ViewDemo({ size, start = "" }: { size?: ButtonSize; start?: string }) {
  const [view, setView] = useState(start);
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup label="View" options={views} value={view} onValueChange={setView} size={size} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {shown[view]}
      </p>
    </div>
  );
}

/** Plain strings, in a narrow box so you can see it wrap. */
export function WrapDemo() {
  const [status, setStatus] = useState("All");
  return (
    <div className="w-64 rounded-control border border-dashed border-border p-2">
      <ToggleGroup
        label="Stage"
        options={["All", "Draft", "In review", "Approved", "Published"]}
        value={status}
        onValueChange={setStatus}
        size="sm"
      />
    </div>
  );
}

/** Side by side: one-of (Toggle group) against any-of (filter chips). */
export function CompareDemo() {
  const [view, setView] = useState("active");
  const [topics, setTopics] = useState(["Health", "Education"]);
  const toggle = (t: string) =>
    setTopics((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]));
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup label="View" options={views} value={view} onValueChange={setView} />
      <div className="flex gap-2">
        {["Health", "Education", "Finance"].map((t) => (
          <Chip key={t} selected={topics.includes(t)} onClick={() => toggle(t)}>
            {t}
          </Chip>
        ))}
      </div>
    </div>
  );
}

/** The Anatomy picture: the group alone, so the numbers point at its parts. */
export function AnatomyDemo() {
  const [view, setView] = useState("All");
  return <ToggleGroup label="View" options={["All", "Active", "Archived"]} value={view} onValueChange={setView} />;
}
