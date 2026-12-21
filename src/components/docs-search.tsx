"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchButton, SearchDialog, type SearchResult } from "@/msingi/search-dialog";
import type { SearchPage } from "@/lib/search-index";

const MAX_RESULTS = 30;

function pageResult(p: SearchPage): SearchResult {
  return { id: p.href, title: p.title, description: p.group, icon: "›" };
}

/** About 80 characters of text around a word, cut at spaces. */
function snippetFor(text: string, word: string): string {
  const at = text.toLowerCase().indexOf(word);
  // Start and end on whole words.
  let start = Math.max(0, at - 30);
  if (start > 0) start = text.indexOf(" ", start) + 1 || start;
  let end = Math.min(text.length, at + word.length + 50);
  if (end < text.length) end = text.lastIndexOf(" ", end) > at ? text.lastIndexOf(" ", end) : end;
  return `${start > 0 ? "…" : ""}${text.slice(start, end).trim()}${end < text.length ? "…" : ""}`;
}

/**
 * Every word typed must appear somewhere. Best first: titles that start with
 * the query, then titles that contain it, then matches in the text. At the
 * same level, a page comes before a section.
 */
function search(pages: SearchPage[], query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return pages.map(pageResult);
  const words = q.split(/\s+/);
  const scored: { r: SearchResult; score: number }[] = [];

  const add = (r: SearchResult, label: string, text: string, isSection: number) => {
    const title = r.title.toLowerCase();
    const named = label.toLowerCase();
    const all = `${named} ${text.toLowerCase()}`;
    if (!words.every((w) => all.includes(w))) return;
    let level: number;
    if (title.startsWith(q)) level = 0;
    else if (title.includes(q)) level = 1;
    else if (words.every((w) => named.includes(w))) level = 2;
    else {
      level = 3;
      const missing = words.find((w) => !named.includes(w)) ?? words[0];
      r.snippet = snippetFor(text, missing);
    }
    scored.push({ r, score: level * 2 + isSection });
  };

  for (const p of pages) {
    add(pageResult(p), `${p.title} ${p.group}`, p.text, 0);
    for (const s of p.sections) {
      const href = `${p.href}#${s.id}`;
      add({ id: href, title: s.title, description: p.title, icon: "#" }, `${s.title} ${p.title}`, s.text, 1);
    }
  }
  return scored
    .sort((a, b) => a.score - b.score)
    .slice(0, MAX_RESULTS)
    .map((s) => s.r);
}

/**
 * The docs search: a button in the header, and ⌘K / Ctrl K or "/" from anywhere.
 * Built on the Msingi Search dialog; this file only knows the docs.
 */
export default function DocsSearch() {
  const router = useRouter();
  const [pages, setPages] = useState<SearchPage[] | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => (pages ? search(pages, query) : []), [pages, query]);

  // Fetch the index once, the first time it is needed. Pointing at the
  // button starts it early, so it is usually there by the time search opens.
  const loading = useRef(false);
  function load() {
    if (loading.current) return;
    loading.current = true;
    fetch("/search-index.json")
      .then((res) => res.json())
      .then(setPages)
      .catch(() => {
        loading.current = false;
      });
  }

  function onOpenChange(next: boolean) {
    if (next) {
      load();
      setQuery("");
    }
    setOpen(next);
  }

  function go(r: SearchResult) {
    router.push(r.id);
    // For a section, move keyboard focus to its heading once the page shows it,
    // so keyboard and screen reader users carry on from there.
    const [path, id] = r.id.split("#");
    if (id) focusWhenReady(path, id);
  }

  return (
    <>
      <SearchButton label="Search docs" onClick={() => onOpenChange(true)} onPrepare={load} />
      <SearchDialog
        open={open}
        onOpenChange={onOpenChange}
        query={query}
        onQueryChange={setQuery}
        results={results}
        onSelect={go}
        loading={!pages}
        label="Search docs"
        placeholder="Search pages and sections"
        emptyHelperText="Try a shorter word, or the name of a component, like Button."
      />
    </>
  );
}

/**
 * Waits up to two seconds for the new page and the heading to show, then
 * focuses the heading. Checks the address too, because many pages share a
 * section name like "Accessibility".
 */
function focusWhenReady(path: string, id: string, triesLeft = 40) {
  const el = location.pathname === path ? document.getElementById(id) : null;
  if (el) {
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    return;
  }
  if (triesLeft > 0) setTimeout(() => focusWhenReady(path, id, triesLeft - 1), 50);
}
