<!--
  Msingi Alert (Vue): a message in the page that people need to notice, like
  "Your changes weren't saved" or "This item is shared with everyone".

  Three tones:
  - info: grey. Something worth knowing.
  - warning: amber. Something that might go wrong, or needs a look.
  - error: red. Something went wrong and needs fixing.

  The colour is in the edge and the icon; the words stay in the text colour,
  so they're easy to read in every tone. Errors are announced to screen
  readers as soon as they appear.

  Anatomy (each part carries data-part, in this order)
  1. Container (container): the box, coloured edge. Always shown. tone.
  2. Icon (icon-start): always shown; each tone has its own.
  3. Label (label): the title. Required. title, or the #title slot.
  4. Helper text (helper-text): the detail. Optional. Default slot.
  5. Action (action): optional. #action slot. Buttons or links.

  Vue 3. Needs Icon.vue next to it.
-->
<script lang="ts">
import type { IconName } from "../icon-paths";

export type AlertTone = "info" | "warning" | "error";

const tones: Record<AlertTone, { box: string; icon: string; name: IconName }> = {
  info: { box: "border-border border-l-control-border bg-muted", icon: "text-muted-foreground", name: "info" },
  warning: { box: "border-warning bg-warning-subtle", icon: "text-warning", name: "warning" },
  error: { box: "border-error bg-error-subtle", icon: "text-error", name: "red-info" },
};
</script>

<script setup lang="ts">
import { computed } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    tone?: AlertTone;
    /** A short summary, like "Changes not saved". */
    title?: string;
  }>(),
  { tone: "info", title: undefined },
);
const t = computed(() => tones[props.tone]);
</script>

<template>
  <div
    :role="tone === 'error' ? 'alert' : 'status'"
    data-part="container"
    :class="`flex gap-3 rounded-control border border-l-4 p-3 text-sm ${t.box}`"
  >
    <Icon :name="t.name" data-part="icon-start" :size="20" :class="`shrink-0 ${t.icon}`" />
    <div class="min-w-0 flex-1 space-y-1">
      <p data-part="label" class="font-medium text-foreground"><slot name="title">{{ title }}</slot></p>
      <div v-if="$slots.default" data-part="helper-text" class="text-foreground/80 leading-6"><slot /></div>
      <div v-if="$slots.action" data-part="action" class="flex flex-wrap gap-2 pt-1"><slot name="action" /></div>
    </div>
  </div>
</template>
