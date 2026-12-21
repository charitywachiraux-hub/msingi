<!--
  Msingi ChipGroup (Svelte): a labelled row of chips. Shows a few, then "+N more"
  reveals the rest a few at a time.

  Pass plain labels as items, or any items you like with a chip snippet to
  draw each one (for example as a link): {#snippet chip(item)}…{/snippet}

  Svelte 5. Needs Chip.svelte next to it.
-->
<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import Chip, { chipClasses } from "./Chip.svelte";

  interface Props {
    /** A short label before the chips, such as "Topics". */
    label?: string;
    /** The chip labels, or any items you draw with the chip snippet. */
    items: T[];
    /** How many to show at first, and how many more each "+N more" click reveals. Default: 5. */
    step?: number;
    /** Draws one chip. */
    chip?: Snippet<[T, number]>;
  }

  let { label, items, step = 5, chip }: Props = $props();

  // svelte-ignore state_referenced_locally
  let shown = $state(step);
  const visible = $derived(items.slice(0, shown));
  const hidden = $derived(items.length - visible.length);
</script>

{#if items.length}
  <div class="flex flex-wrap items-center gap-2">
    {#if label}<span class="mr-1 text-xs font-medium text-muted-foreground">{label}</span>{/if}
    {#each visible as item, i (i)}
      {#if chip}{@render chip(item, i)}{:else}<Chip>{String(item)}</Chip>{/if}
    {/each}
    {#if hidden > 0}
      <button type="button" class={chipClasses({ interactive: true, className: "text-muted-foreground" })} onclick={() => (shown += step)}>+{Math.min(step, hidden)} more</button>
    {/if}
  </div>
{/if}
