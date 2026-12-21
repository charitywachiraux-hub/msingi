<!--
  Msingi Empty state (Vue): what to show where a list, table or panel has
  nothing in it, like "No items match these filters".

  There are three kinds of empty, and each needs different words:
  - Nothing yet: there is nothing to show at all. Say so plainly.
  - Filtered to nothing: say that, and offer a way back, like "Clear filters".
  - No search results: repeat what they searched for, and suggest what to try.

  It takes a title, an optional description, an optional #icon and an
  optional #action (usually a Msingi Button). Use size "sm" inside tabs,
  panels and menus, and "md" where a whole page or list is empty.

  It has role="status", so when filtering or searching empties a list,
  screen readers announce the message without moving focus.

  Anatomy (each part carries data-part, in this order)
  1. Icon (icon): optional. #icon slot.
  2. Label (label): required. title.
  3. Helper text (helper-text): optional. description.
  4. Action (action): optional. #action slot.

  Vue 3.
-->
<script lang="ts">
export type EmptyStateSize = "sm" | "md";

const sizes: Record<EmptyStateSize, { box: string; icon: string; title: string; text: string }> = {
  sm: { box: "gap-1.5 px-4 py-6", icon: "mb-1 size-8 [&_svg]:size-4", title: "text-sm", text: "text-xs" },
  md: { box: "gap-2 px-6 py-12", icon: "mb-2 size-12 [&_svg]:size-6", title: "text-base", text: "text-sm" },
};
</script>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    /** One short line saying what is empty, like "No items match these filters". */
    title: string;
    /** Why it's empty, or what to try next. One or two sentences. */
    description?: string;
    /** "sm" inside tabs, panels and menus. "md" (default) for a whole page or list. */
    size?: EmptyStateSize;
  }>(),
  { description: undefined, size: "md" },
);
const s = computed(() => sizes[props.size]);
</script>

<template>
  <div role="status" data-part="container" :class="['flex flex-col items-center text-center', s.box]">
    <span
      v-if="$slots.icon"
      aria-hidden="true"
      data-part="icon"
      :class="['flex items-center justify-center rounded-full bg-muted text-muted-foreground', s.icon]"
      ><slot name="icon"
    /></span>
    <p data-part="label" :class="['font-medium text-foreground', s.title]">{{ title }}</p>
    <p v-if="description" data-part="helper-text" :class="['max-w-sm text-muted-foreground', s.text]">{{ description }}</p>
    <div v-if="$slots.action" data-part="action" :class="size === 'sm' ? 'mt-2' : 'mt-3'"><slot name="action" /></div>
  </div>
</template>
