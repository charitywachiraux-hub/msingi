import Link from "next/link";

const pillars = [
  {
    title: "Foundations",
    text: "Colour roles, an 8px grid, one 4px control radius, named type styles and icons.",
    href: "/docs/foundations/colour",
  },
  {
    title: "Components",
    text: "Real React components you can see, try and copy, documented with every state. A growing number also come in Vue and Svelte.",
    href: "/docs/components",
  },
  {
    title: "Themes",
    text: "Each product brings its own colours and fonts. Msingi stays the same underneath.",
    href: "/docs/themes/bunge-hub",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-screen-xl px-4 sm:px-6">
      <section className="py-20 sm:py-28">
        <p className="inline-block rounded-full bg-highlight px-3 py-1 text-sm font-medium text-highlight-foreground">
          Msingi means foundation in Swahili
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          A foundation for building interfaces.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Msingi is a design system with no brand of its own. Products bring their colours and fonts. Msingi brings the
          components, tokens and rules, all checked for accessibility.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/docs"
            className="inline-flex h-10 items-center rounded-control bg-accent px-4 text-sm font-medium text-accent-contrast hover:opacity-90"
          >
            Get started
          </Link>
          <Link
            href="/docs/components"
            className="inline-flex h-10 items-center rounded-control border border-border px-4 text-sm font-medium hover:bg-hover active:bg-pressed"
          >
            Browse components
          </Link>
        </div>
      </section>

      <section className="grid gap-4 pb-24 sm:grid-cols-3">
        {pillars.map((p) => (
          <Link
            key={p.title}
            href={p.href}
            className="group rounded-control border border-border p-6 hover:bg-hover"
          >
            <h2 className="font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            <p className="mt-4 text-sm font-medium text-muted-foreground group-hover:text-foreground">
              View <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
          </Link>
        ))}
      </section>
    </main>
  );
}
