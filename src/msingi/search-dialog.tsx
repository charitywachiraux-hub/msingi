"use client";

/**
 * Msingi Search dialog: a search box over the page, opened with a button or
 * ⌘K / Ctrl K, that lists results as you type. Like the search on this site.
 *
 * It draws the box, the list, the keyboard and the empty state. Your product
 * decides what to search: pass the results for the current query, and say
 * what happens when one is chosen (usually going to a page).
 *
 * - SearchButton: the button that opens it, with the shortcut shown.
 * - SearchDialog: the dialog itself. Controlled: you hold open and query.
 *
 * Keyboard: ↑ ↓ move through results (and wrap round), Enter opens one,
 * Esc closes. Focus goes back to where it was.
 *
 * Anatomy of SearchButton (each part carries data-part, in this order)
 * 1. Container (container): 32px tall. 32px wide on phones, 224px above.
 * 2. Icon (icon-start): the magnifier. Always shown.
 * 3. Label (label): hidden on phones. label.
 * 4. Shortcut (shortcut): ⌘K or Ctrl K. Hidden on phones.
 * The dialog: a search box, a list of results (title, description, snippet,
 * icon), an Empty state (emptyHelperText), and a line of keyboard hints.
 *
 * Plain React, no framework imports. Needs empty-state.tsx and icons.tsx next to it.
 */

import { useEffect, useEffectEvent, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { EmptyState } from "./empty-state";
import { SearchIcon } from "./icons";

export interface SearchResult {
  /** Unique, like the page address. */
  id: string;
  /** The main line, like a page name. */
  title: string;
  /** A quieter line under it, like the section it sits in. */
  description?: string;
  /** Words around the match, when the match was in the text. */
  snippet?: string;
  /** A small mark at the start, like "#" for a section. */
  icon?: ReactNode;
}

// "⌘K" on Apple devices, "Ctrl K" elsewhere. The server can't tell, so it says ⌘K.
const noSubscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

/** "⌘K" or "Ctrl K", for the device in use. */
export function useShortcutLabel() {
  return useSyncExternalStore(noSubscribe, isApple, () => true) ? "⌘K" : "Ctrl K";
}

export interface SearchButtonProps {
  onClick: () => void;
  /** Called when the button is pointed at or focused: a good moment to start loading results. */
  onPrepare?: () => void;
  /** The words on the button and its name for screen readers. Default "Search". */
  label?: string;
  className?: string;
}

/** The button that opens search. Shows only the icon on phones. */
export function SearchButton({ onClick, onPrepare, label = "Search", className = "" }: SearchButtonProps) {
  const shortcut = useShortcutLabel();
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={onPrepare}
      onFocus={onPrepare}
      aria-label={label}
      aria-keyshortcuts="Meta+K Control+K /"
      data-part="container"
      className={`flex h-8 w-8 items-center justify-center gap-2 rounded-control border border-border text-sm text-muted-foreground transition-colors hover:bg-hover hover:text-foreground sm:w-56 sm:justify-start sm:px-2 ${className}`}
    >
      <SearchIcon data-part="icon-start" size={16} className="shrink-0" />
      <span data-part="label" className="hidden sm:inline">{label}</span>
      <kbd data-part="shortcut" className="ml-auto hidden rounded-control border border-border px-1.5 font-sans text-xs sm:inline">{shortcut}</kbd>
    </button>
  );
}

export interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  /** The results for the current query, best first. */
  results: SearchResult[];
  /** Called when a result is chosen with Enter or a click. The dialog closes itself. */
  onSelect: (result: SearchResult) => void;
  /** Names the dialog and the box, like "Search docs". Default "Search". */
  label?: string;
  placeholder?: string;
  /** Show "Loading…" instead of results. */
  loading?: boolean;
  /** The line under "Nothing matches". Default: a hint to try fewer words. */
  emptyHelperText?: string;
  /** Open with ⌘K / Ctrl K, and "/" when not typing. Default true. */
  shortcut?: boolean;
}

export function SearchDialog({
  open,
  onOpenChange,
  query,
  onQueryChange,
  results,
  onSelect,
  label = "Search",
  placeholder = "Search",
  loading = false,
  emptyHelperText = "Try a shorter word, or fewer words.",
  shortcut = true,
}: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeRaw, setActive] = useState(0);
  const listId = useId();
  const optionId = (i: number) => `${listId}-option-${i}`;
  // Start at the top each time it opens.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setActive(0);
  }
  // Stays in range when the results get shorter.
  const active = Math.min(activeRaw, Math.max(0, results.length - 1));

  // Keep the native dialog in step with `open`.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // ⌘K / Ctrl K anywhere; "/" when you aren't typing in a field.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (!shortcut) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      onOpenChange(!open);
      return;
    }
    const t = e.target as HTMLElement;
    const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (e.key === "/" && !typing && !open) {
      e.preventDefault();
      onOpenChange(true);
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

  function choose(r: SearchResult | undefined) {
    if (!r) return;
    onOpenChange(false);
    onSelect(r);
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((active + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((active - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    }
  }

  const showList = !loading && results.length > 0;

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={() => onOpenChange(false)}
      onClick={(e) => {
        // A click on the dark backdrop lands on the dialog itself: close it.
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
      className="mx-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] overflow-hidden rounded-control border border-border bg-background p-0 text-foreground shadow-xl backdrop:bg-black/40"
    >
      {/* Focus shows as the line under the box turning the focus colour, not a ring inside the dialog. */}
      <div className="flex items-center gap-2 border-b border-border px-3 focus-within:border-focus">
        <SearchIcon size={16} className="shrink-0" />
        <input
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={showList ? optionId(active) : undefined}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => {
            onQueryChange(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          className="h-12 flex-1 bg-transparent text-sm outline-none! placeholder:text-muted-foreground"
        />
      </div>

      {loading ? (
        <p className="px-3 py-6 text-center text-sm text-muted-foreground">Loading…</p>
      ) : showList ? (
        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
          {results.map((r, i) => (
            <li
              key={r.id}
              id={optionId(i)}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              // Keep focus in the search box when clicking a result.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(r)}
              className={`flex cursor-pointer items-center gap-3 rounded-control px-3 py-2 ${i === active ? "bg-pressed" : ""}`}
            >
              {r.icon !== undefined && (
                <span aria-hidden="true" className="w-4 shrink-0 text-center text-muted-foreground">
                  {r.icon}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{r.title}</span>
                {r.description && <span className="block truncate text-xs text-muted-foreground">{r.description}</span>}
                {r.snippet && <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{r.snippet}</span>}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState size="sm" title={query.trim() ? `Nothing matches "${query.trim()}"` : "Nothing to show yet"} description={emptyHelperText} />
      )}

      <p className="sr-only" aria-live="polite">
        {query.trim() && showList ? `${results.length} ${results.length === 1 ? "result" : "results"}` : ""}
      </p>

      <div className="hidden gap-4 border-t border-border px-3 py-2 text-xs text-muted-foreground sm:flex">
        <span>↑ ↓ to move</span>
        <span>Enter to open</span>
        <span>Esc to close</span>
      </div>
    </dialog>
  );
}
