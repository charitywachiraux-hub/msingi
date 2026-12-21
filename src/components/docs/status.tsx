/** A component's status, shown under its title: Stable, New or Changing, and when it last changed. */
export default function Status({ value, changed }: { value: "Stable" | "New" | "Changing"; changed: string }) {
  return (
    <p className="not-prose -mt-2 mb-6 flex items-center gap-2 text-xs text-muted-foreground">
      <span className="rounded-full border border-border px-2 py-0.5 font-medium text-foreground">{value}</span>
      Last changed {changed}
    </p>
  );
}
