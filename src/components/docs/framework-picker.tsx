"use client";

import { useSyncExternalStore } from "react";
import { ToggleGroup } from "@/msingi/toggle-group";
import { FRAMEWORK_KEY, type FrameworkName } from "./framework";

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-framework"] });
  return () => observer.disconnect();
}

const read = () => (document.documentElement.dataset.framework as FrameworkName | undefined) ?? "react";

/** Picks React, Vue or Svelte for every code sample on the site. All pickers stay in step. */
export function FrameworkPicker() {
  const value = useSyncExternalStore(subscribe, read, () => "react");
  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted-foreground" aria-hidden="true">Code for</span>
      <ToggleGroup
        label="Show code for"
        options={options}
        value={value}
        size="sm"
        onValueChange={(v) => {
          if (v === "react") delete document.documentElement.dataset.framework;
          else document.documentElement.dataset.framework = v;
          try {
            localStorage.setItem(FRAMEWORK_KEY, v);
          } catch {}
        }}
      />
    </div>
  );
}
