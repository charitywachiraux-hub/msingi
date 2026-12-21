<!--
  Msingi ChipGroup (Vue): a labelled row of chips. Shows a few, then "+N more"
  reveals the rest a few at a time.

  Pass plain labels as items, or any items you like with the #chip slot to
  draw each one (for example as a link): <template #chip="{ item }">…</template>

  Vue 3. Needs Chip.vue next to it.
-->
<script setup lang="ts" generic="T">
import { computed, ref } from "vue";
import Chip, { chipClasses } from "./Chip.vue";

const props = withDefaults(
  defineProps<{
    /** A short label before the chips, such as "Topics". */
    label?: string;
    /** The chip labels, or any items you draw with the #chip slot. */
    items: T[];
    /** How many to show at first, and how many more each "+N more" click reveals. Default: 5. */
    step?: number;
  }>(),
  { label: undefined, step: 5 },
);

defineSlots<{ chip?: (props: { item: T; index: number }) => unknown }>();

const shown = ref(props.step);
const visible = computed(() => props.items.slice(0, shown.value));
const hidden = computed(() => props.items.length - visible.value.length);
</script>

<template>
  <div v-if="items.length" class="flex flex-wrap items-center gap-2">
    <span v-if="label" class="mr-1 text-xs font-medium text-muted-foreground">{{ label }}</span>
    <template v-for="(item, i) in visible" :key="i">
      <slot name="chip" :item="item" :index="i"><Chip>{{ item }}</Chip></slot>
    </template>
    <button
      v-if="hidden > 0"
      type="button"
      :class="chipClasses({ interactive: true, className: 'text-muted-foreground' })"
      @click="shown += step"
    >+{{ Math.min(step, hidden) }} more</button>
  </div>
</template>
