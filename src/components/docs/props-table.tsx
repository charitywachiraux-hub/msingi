/** One row: prop name, type, default, what it does. */
export type PropRow = [prop: string, type: string, defaultValue: string, description: string];

export default function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-control border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            <th className="px-4 py-2 font-medium">Prop</th>
            <th className="px-4 py-2 font-medium">Type</th>
            <th className="px-4 py-2 font-medium">Default</th>
            <th className="px-4 py-2 font-medium">What it does</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([prop, type, def, desc]) => (
            <tr key={prop} className="border-t border-border align-top">
              <td className="px-4 py-2 font-mono text-xs text-foreground">{prop}</td>
              <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{type}</td>
              <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{def}</td>
              <td className="px-4 py-2 text-muted-foreground">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
