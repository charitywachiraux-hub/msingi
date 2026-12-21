/**
 * Msingi Skeleton: grey shapes that stand in for content while it loads, so
 * the page keeps its layout and doesn't jump when the content arrives.
 *
 * - Skeleton: one shape. Size it with className, like "h-4 w-32".
 *   shape "line" (text), "circle" (an avatar) or "block" (an image or card).
 * - SkeletonText: a few lines of text, the last one shorter.
 * - Loading: wraps the skeletons and tells screen readers what's loading.
 *   The shapes themselves are hidden from screen readers.
 *
 * Anatomy
 * 1. Placeholder (placeholder): each grey shape. shape, className.
 * 2. Label: what's loading, read by screen readers only. Loading's label.
 *
 * The shapes pulse gently. People who ask their device for less motion get
 * still shapes instead.
 *
 * Plain React, no framework imports.
 */

import type { ReactNode } from "react";

export type SkeletonShape = "line" | "circle" | "block";

export interface SkeletonProps {
  shape?: SkeletonShape;
  /** Size and spacing, like "h-4 w-32". Lines are 16px tall and full width by default. */
  className?: string;
}

const shapes: Record<SkeletonShape, { corner: string; height: string; width: string }> = {
  line: { corner: "rounded-control", height: "h-4", width: "w-full" },
  circle: { corner: "rounded-full", height: "h-8", width: "w-8" },
  block: { corner: "rounded-control", height: "h-24", width: "w-full" },
};

export function Skeleton({ shape = "line", className = "" }: SkeletonProps) {
  const { corner, height, width } = shapes[shape];
  // A height or width you pass replaces the default, rather than fighting it.
  const own = (prefix: string) => new RegExp(`(^|\\s)(${prefix}|size)-`).test(className);
  const size = [own("h") ? "" : height, own("w") ? "" : width].join(" ");
  return <div aria-hidden="true" data-part="placeholder" className={`animate-pulse bg-muted motion-reduce:animate-none ${corner} ${size} ${className}`} />;
}

export interface SkeletonTextProps {
  /** How many lines. Default 3. */
  lines?: number;
  className?: string;
}

export function SkeletonText({ lines = 3, className = "" }: SkeletonTextProps) {
  return (
    <div aria-hidden="true" className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        // The last line is shorter, like the end of a paragraph.
        <Skeleton key={i} className={i === lines - 1 && lines > 1 ? "w-3/5" : ""} />
      ))}
    </div>
  );
}

export interface LoadingProps {
  /** What screen readers hear, like "Loading items". Default "Loading". */
  label?: string;
  children: ReactNode;
  className?: string;
}

/** Wrap skeletons in this, so screen readers hear one "Loading items" instead of nothing. */
export function Loading({ label = "Loading", children, className = "" }: LoadingProps) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      {/* className goes on its own box, so the hidden label doesn't count in its spacing. */}
      <div className={className}>{children}</div>
    </div>
  );
}
