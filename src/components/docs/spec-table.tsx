import type { ReactNode } from "react";

/**
 * A plain docs table: part names, keyboard keys, Figma properties.
 * The first column is set in medium weight; `mono` columns are set as code.
 */
export default function SpecTable({
  columns,
  rows,
  mono = [],
}: {
  columns: string[];
  rows: ReactNode[][];
  /** Indexes of columns to show as code, like prop names. */
  mono?: number[];
}) {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-control border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-4 py-2 font-medium whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t border-border align-top">
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={[
                    "px-4 py-2",
                    c === 0 ? "font-medium text-foreground" : "text-muted-foreground",
                    mono.includes(c) ? "font-mono text-xs" : "",
                  ].join(" ")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
