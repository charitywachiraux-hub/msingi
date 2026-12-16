import { readFileSync } from "node:fs";
import path from "node:path";
import { docsNav } from "@/lib/nav";
import { slug } from "@/lib/slug";

/** One docs page for the ⌘K search: its title, its opening text and its sections. */
export interface SearchPage {
  title: string;
  href: string;
  /** The sidebar group it sits in, like "Components". */
  group: string;
  /** The text under the page title, before the first section. */
  text: string;
  sections: { title: string; id: string; text: string }[];
}

/** Turns Markdown and MDX into plain words: no code, tags, links, or marks. */
function plain(md: string): string {
  return md
    .replace(/code=\{`[\s\S]*?[^\\]`\}/g, " ") // example code shown in a ComponentPreview
    .replace(/`{3}[\s\S]*?`{3}/g, " ") // fenced code
    .replace(/^import[\s\S]*?from\s+"[^"]+";?/gm, " ") // imports, even over several lines
    .replace(/^export .*$/gm, " ")
    .replace(/<PropsTable\s+rows=\{([\s\S]*?)\}\s*\/>/g, "$1") // keep the props table text, drop its tag
    .replace(/^\s*[-*]\s+/gm, "") // list markers
    .replace(/<[^>]*>/g, " ") // MDX tags like <ComponentPreview>
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links keep their text
    .replace(/[`*_#[\]{}"]/g, " ")
    .replace(/,\s*(?=,|\s)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Reads every page in the sidebar from src/app/docs and splits it at its
 * "## " headings. Served as a static file (/search-index.json) built with the
 * site, so search needs no server or outside service.
 */
export function buildSearchIndex(): SearchPage[] {
  const pages: SearchPage[] = [];
  for (const group of docsNav) {
    for (const item of group.items) {
      const file = path.join(process.cwd(), "src", "app", item.href, "page.mdx");
      let source: string;
      try {
        source = readFileSync(file, "utf8");
      } catch {
        continue;
      }
      // Split at the section headings; the first part is the page's opening.
      const [opening, ...parts] = source.split(/^## /m);
      const sections = parts.map((part) => {
        const newline = part.indexOf("\n");
        const title = plain(part.slice(0, newline === -1 ? undefined : newline));
        return { title, id: slug(title), text: plain(part.slice(newline + 1)) };
      });
      pages.push({
        title: item.title,
        href: item.href,
        group: group.title,
        text: plain(opening.replace(/^# .*$/m, " ")),
        sections,
      });
    }
  }
  return pages;
}
