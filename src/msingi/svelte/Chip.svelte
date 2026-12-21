<!--
  Msingi Chip (Svelte): a small, fully rounded label for a tag, topic or filter.

  Anatomy (each part carries data-part, in this order)
  1. Container (container): the pill. Always shown. selected, onclick.
  2. Icon (icon-start): optional. iconStart snippet. 14px.
  3. Label (label): required. children. One or two words; cut off with "…" if too long.

  Shows a label. Pass onclick to make it a button, and selected to make it a
  filter that turns on and off.

  Svelte 5. For a chip that goes to another page, put chipClasses() on an <a>.
-->
<script module lang="ts">
  export interface ChipStyleOptions {
    interactive?: boolean;
    selected?: boolean;
    className?: string;
  }

  type ChipState = "static" | "interactive" | "selected";

  const base =
    "inline-flex max-w-full items-center gap-1 overflow-hidden whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors";

  const states: Record<ChipState, string> = {
    static: "border-border bg-muted text-foreground",
    interactive:
      "cursor-pointer border-border bg-background text-foreground hover:border-foreground hover:bg-hover active:bg-pressed",
    selected: "cursor-pointer border-transparent bg-accent text-accent-contrast hover:bg-accent-hover active:bg-accent-pressed",
  };

  export function chipClasses({ interactive = false, selected = false, className }: ChipStyleOptions = {}): string {
    const state: ChipState = selected ? "selected" : interactive ? "interactive" : "static";
    return [base, states[state], className].filter(Boolean).join(" ");
  }
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends Omit<HTMLButtonAttributes, "class" | "children"> {
    /** The label. Keep it short. */
    children: Snippet;
    /** An icon before the label, like a topic's icon. Sized for you: 14px. */
    iconStart?: Snippet;
    /** A filter that is on (true) or off (false). Leave it out for a chip that is not a filter. */
    selected?: boolean;
    class?: string;
  }

  let { children, iconStart, onclick, selected, class: className, ...rest }: Props = $props();
</script>

{#snippet parts()}
  {#if iconStart}<span data-part="icon-start" aria-hidden="true" class="inline-flex shrink-0 [&>svg]:size-3.5">{@render iconStart()}</span>{/if}
  <span data-part="label" class="min-w-0 truncate">{@render children()}</span>
{/snippet}

<!-- A chip with onclick or selected is a button; otherwise it is plain text. -->
{#if onclick || selected !== undefined}
  <button
    type="button"
    data-part="container"
    {onclick}
    aria-pressed={selected === undefined ? undefined : selected}
    class={chipClasses({ interactive: true, selected, className })}
    {...rest}
  >
    {@render parts()}
  </button>
{:else}
  <span data-part="container" class={chipClasses({ className })} {...rest as Record<string, unknown>}>{@render parts()}</span>
{/if}
