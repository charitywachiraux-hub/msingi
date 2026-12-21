<!--
  Msingi Chip (Vue): a small, fully rounded label for a tag, topic or filter.

  Anatomy (each part carries data-part, in this order)
  1. Container (container): the pill. Always shown. selected, @click.
  2. Icon (icon-start): optional. #iconStart slot. 14px.
  3. Label (label): required. Default slot. One or two words; cut off with "…" if too long.

  Shows a label. Listen for @click to make it a button, and pass selected to
  make it a filter that turns on and off.

  Vue 3, no router imports. For a chip that goes to another page, put
  chipClasses() on your RouterLink or NuxtLink.
-->
<script lang="ts">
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

<script setup lang="ts">
import { computed, useAttrs } from "vue";

const props = withDefaults(
  defineProps<{
    /** A filter that is on (true) or off (false). Leave it out for a chip that is not a filter. */
    selected?: boolean;
  }>(),
  { selected: undefined },
);

// A chip with @click or selected is a button; otherwise it is plain text.
const attrs = useAttrs();
const isButton = computed(() => Boolean(attrs.onClick) || props.selected !== undefined);
</script>

<template>
  <button
    v-if="isButton"
    type="button"
    data-part="container"
    :aria-pressed="selected === undefined ? undefined : selected"
    :class="chipClasses({ interactive: true, selected })"
  >
    <span v-if="$slots.iconStart" data-part="icon-start" aria-hidden="true" class="inline-flex shrink-0 [&>svg]:size-3.5"><slot name="iconStart" /></span>
    <span data-part="label" class="min-w-0 truncate"><slot /></span>
  </button>
  <span v-else data-part="container" :class="chipClasses()">
    <span v-if="$slots.iconStart" data-part="icon-start" aria-hidden="true" class="inline-flex shrink-0 [&>svg]:size-3.5"><slot name="iconStart" /></span>
    <span data-part="label" class="min-w-0 truncate"><slot /></span>
  </span>
</template>
