import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { slug, textOf } from "@/lib/slug";
import { TextLink } from "@/msingi/text-link";

// How Markdown in the docs pages is styled.
const components: MDXComponents = {
  h1: (props) => <h1 className="mb-3 text-3xl font-bold tracking-tight" {...props} />,
  // Section headings get an id, so search results and links can jump straight to them.
  h2: (props) => (
    <h2
      id={slug(textOf(props.children))}
      className="mb-3 mt-10 scroll-mt-20 border-b border-border pb-2 text-xl font-semibold tracking-tight"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mb-2 mt-8 text-lg font-semibold" {...props} />,
  p: (props) => <p className="mb-4 leading-7 text-muted-foreground [&:first-of-type]:text-lg" {...props} />,
  ul: (props) => <ul className="mb-4 ml-6 list-disc space-y-1 leading-7 text-muted-foreground" {...props} />,
  ol: (props) => <ol className="mb-4 ml-6 list-decimal space-y-1 leading-7 text-muted-foreground" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  code: (props) => <code className="rounded-control bg-muted px-1.5 py-0.5 font-mono text-sm" {...props} />,
  // Links are Msingi Text links: pages in the site use the Next.js Link; other sites open in a new tab.
  a: ({ href = "", ref: _ref, children, ...props }) => (
    <TextLink href={href} renderLink={(p) => <Link {...p} />} {...props}>
      {children}
    </TextLink>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
