import type { ReactNode } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { Tabs } from "@/msingi/tabs";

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
 * Built on Msingi Tabs.
 * Usage in MDX: <ComponentPreview code={`<Button>Save</Button>`}><Button>Save</Button></ComponentPreview>
 */
export default function ComponentPreview({ code, children, align = "center", title = "tsx" }: ComponentPreviewProps) {
  return (
    <Tabs
      label="Show preview or code"
      className="not-prose my-6"
      panelClassName="mt-3"
      items={[
        {
          value: "preview",
          label: "Preview",
          content: (
            <div
              className={`flex min-h-48 flex-wrap items-center gap-3 rounded-control border border-border p-8 ${
                align === "start" ? "justify-start" : "justify-center"
              }`}
            >
              {children}
            </div>
          ),
        },
        { value: "code", label: "Code", content: <CodeBlock code={code} title={title} /> },
      ]}
    />
  );
}
