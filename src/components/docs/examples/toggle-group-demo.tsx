"use client";

import { useState } from "react";
import type { ButtonSize } from "@/msingi/button";
import { ToggleGroup, type ToggleOption } from "@/msingi/toggle-group";
import { Chip } from "@/msingi/chip";

const houses: ToggleOption[] = [
  { value: "", label: "All" },
  { value: "national-assembly", label: "National Assembly" },
  { value: "senate", label: "Senate" },
];

const shown: Record<string, string> = {
  "": "all members",
  "national-assembly": "National Assembly members",
  senate: "senators",
};

/** The House example: matches the code shown next to it, plus a line saying what's showing. */
export function HouseDemo({ size, start = "" }: { size?: ButtonSize; start?: string }) {
  const [house, setHouse] = useState(start);
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup label="House" options={houses} value={house} onValueChange={setHouse} size={size} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {shown[house]}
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
        label="Bill status"
        options={["All", "First reading", "Second reading", "Committee", "Passed"]}
        value={status}
        onValueChange={setStatus}
        size="sm"
      />
    </div>
  );
}

/** Side by side: one-of (Toggle group) against any-of (filter chips). */
export function CompareDemo() {
  const [house, setHouse] = useState("senate");
  const [topics, setTopics] = useState(["Health", "Education"]);
  const toggle = (t: string) =>
    setTopics((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]));
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup label="House" options={houses} value={house} onValueChange={setHouse} />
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
