"use client";

import { useEffect, useEffectEvent, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/msingi/empty-state";
import type { SearchPage } from "@/lib/search-index";

interface Result {
  key: string;
  title: string;
  /** The line under the title: the sidebar group for a page, the page for a section. */
  context: string;
  /** For a match in the text: the words around it. */
  snippet?: string;
  href: string;
}

const MAX_RESULTS = 30;

function pageResult(p: SearchPage): Result {
  return { key: p.href, title: p.title, context: p.group, href: p.href };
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
function search(pages: SearchPage[], query: string): Result[] {
  const q = query.trim().toLowerCase();
  if (!q) return pages.map(pageResult);
  const words = q.split(/\s+/);
  const scored: { r: Result; score: number }[] = [];

  const add = (r: Result, label: string, text: string, isSection: number) => {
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
      add({ key: href, title: s.title, context: p.title, href }, `${s.title} ${p.title}`, s.text, 1);
    }
  }
  return scored
    .sort((a, b) => a.score - b.score)
    .slice(0, MAX_RESULTS)
    .map((s) => s.r);
}

// "⌘K" on Apple devices, "Ctrl K" everywhere else. The server doesn't know, so it says ⌘K.
const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

/**
 * The docs search: a button in the header, and ⌘K / Ctrl K or "/" from anywhere.
 * Opens a modal dialog with a search box and a list of pages and sections.
 */
export default function DocsSearch() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pages, setPages] = useState<SearchPage[] | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const apple = useSyncExternalStore(subscribe, isApple, () => true);

  const results = useMemo(() => (pages ? search(pages, query) : []), [pages, query]);
  const optionId = (i: number) => `${listId}-option-${i}`;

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

  function open() {
    load();
    setQuery("");
    setActive(0);
    dialogRef.current?.showModal();
  }

  function go(r: Result | undefined) {
    if (!r) return;
    dialogRef.current?.close();
    router.push(r.href);
    // For a section, move keyboard focus to its heading once the page shows it,
    // so keyboard and screen reader users carry on from there.
    const [path, id] = r.href.split("#");
    if (id) focusWhenReady(path, id);
  }

  // ⌘K / Ctrl K anywhere; "/" when you aren't typing in a field.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else open();
      return;
    }
    const t = e.target as HTMLElement;
    const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (e.key === "/" && !typing && !dialog.open) {
      e.preventDefault();
      open();
    }
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  // Keep the highlighted result in view while moving with the arrow keys.
  useEffect(() => {
    document.getElementById(`${listId}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  }

  const shortcut = apple ? "⌘K" : "Ctrl K";

  return (
    <>
      <button
        type="button"
        onClick={open}
        onPointerEnter={load}
        onFocus={load}
        aria-label="Search docs"
        aria-keyshortcuts="Meta+K Control+K /"
        className="flex h-8 w-8 items-center justify-center gap-2 rounded-control border border-border text-sm text-muted-foreground transition-colors hover:bg-hover hover:text-foreground sm:w-56 sm:justify-start sm:px-2"
      >
        <SearchIcon />
        <span className="hidden sm:inline">Search docs</span>
        <kbd className="ml-auto hidden rounded-control border border-border px-1.5 font-sans text-xs sm:inline">
          {shortcut}
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search docs"
        className="mx-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] overflow-hidden rounded-control border border-border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/40"
        onClick={(e) => {
          // A click on the dark backdrop lands on the dialog itself: close it.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {/* Focus shows as the line under the box turning the focus colour, not a ring inside the dialog. */}
        <div className="flex items-center gap-2 border-b border-border px-3 focus-within:border-focus">
          <SearchIcon />
          <input
            type="text"
            role="combobox"
            aria-label="Search docs"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length > 0 ? optionId(active) : undefined}
            placeholder="Search pages and sections"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            className="h-12 flex-1 bg-transparent text-sm outline-none! placeholder:text-muted-foreground"
          />
        </div>

        {results.length > 0 ? (
          <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
            {results.map((r, i) => (
              <li
                key={r.key}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                // Keep focus in the search box when clicking a result.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(r)}
                className={[
                  "flex cursor-pointer items-center gap-3 rounded-control px-3 py-2",
                  i === active ? "bg-pressed" : "",
                ].join(" ")}
              >
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-muted-foreground">
                  {r.href.includes("#") ? "#" : "›"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{r.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{r.context}</span>
                  {r.snippet && <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{r.snippet}</span>}
                </span>
              </li>
            ))}
          </ul>
        ) : !pages ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">Loading…</p>
        ) : (
          <EmptyState
            size="sm"
            title={`Nothing matches "${query.trim()}"`}
            description="Try a shorter word, or the name of a component, like Button."
          />
        )}

        <p className="sr-only" aria-live="polite">
          {query.trim() && results.length > 0 ? `${results.length} ${results.length === 1 ? "result" : "results"}` : ""}
        </p>

        <div className="hidden gap-4 border-t border-border px-3 py-2 text-xs text-muted-foreground sm:flex">
          <span>↑ ↓ to move</span>
          <span>Enter to open</span>
          <span>Esc to close</span>
        </div>
      </dialog>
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

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" />
    </svg>
  );
}
