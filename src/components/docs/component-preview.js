"use client";

import { useId, useState } from "react";
import { CodeBlock } from "@/components/docs/code-block";

/**
 * Shows a component live, with a switch to see the code that makes it.
 * Usage in MDX: <ComponentPreview code={`<Button>Save</Button>`}><Button>Save</Button></ComponentPreview>
 */
export default function ComponentPreview({ code, children, align = "center" }) {
  const [tab, setTab] = useState("preview");
  const id = useId();
  const tabs = [
    { key: "preview", label: "Preview" },
    { key: "code", label: "Code" },
  ];

  return (
    <div className="not-prose my-6">
      <div role="tablist" aria-label="Show preview or code" className="mb-3 flex gap-1 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            id={`${id}-${t.key}-tab`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-${t.key}`}
            onClick={() => setTab(t.key)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium ${
              tab === t.key
                ? "border-focus text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "preview" ? (
        <div
          role="tabpanel"
          id={`${id}-preview`}
          aria-labelledby={`${id}-preview-tab`}
          className={`flex min-h-48 flex-wrap items-center gap-3 rounded-control border border-border p-8 ${
            align === "start" ? "justify-start" : "justify-center"
          }`}
        >
          {children}
        </div>
      ) : (
        <div role="tabpanel" id={`${id}-code`} aria-labelledby={`${id}-code-tab`}>
          <CodeBlock code={code} title="jsx" />
        </div>
      )}
    </div>
  );
}
