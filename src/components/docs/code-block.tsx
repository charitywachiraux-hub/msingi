"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-control px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-hover hover:text-foreground"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export function CodeBlock({ code, title }: { code: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-control border border-border">
      <div className="flex items-center justify-between border-b border-border bg-muted px-3 py-1.5">
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
        <CopyButton text={code} />
      </div>
      <pre className="max-h-[32rem] overflow-auto bg-muted/50 p-4 text-sm leading-6">
        <code className="font-mono">{code.trim()}</code>
      </pre>
    </div>
  );
}
