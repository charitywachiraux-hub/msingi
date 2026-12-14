"use client";

import { useId, useState, type ReactNode } from "react";
import { CodeBlock } from "@/components/docs/code-block";

type Tab = "preview" | "code";

interface ComponentPreviewProps {
  /** The code shown in the Code tab. */
  code: string;
  /** The live example shown in the Preview tab. */
  children: ReactNode;
  /** Where the example sits in the preview box. Default: "center". */
  align?: "center" | "start";
  /** The label above the code. Default: "tsx". */
  title?: string;
}

/**
 * Shows a component live, with a switch to see the code that makes it.
 * Usage in MDX: <ComponentPreview code={`<Button>Save</Button>`}><Button>Save</Button></ComponentPreview>
 */
export default function ComponentPreview({ code, children, align = "center", title = "tsx" }: ComponentPreviewProps) {
  const [tab, setTab] = useState<Tab>("preview");
  const id = useId();
  const tabs: { key: Tab; label: string }[] = [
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
          <CodeBlock code={code} title={title} />
        </div>
      )}
    </div>
  );
}
