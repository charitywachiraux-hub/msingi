<!--
  Msingi Icon (Vue): Charity Wachira's own icon set, drawn in Figma on a 20px grid.
  <Icon name="info" /> draws one of the icons in icon-paths.ts.

  Every icon follows the text colour (currentColor) and is 20px by default.
  Icons are hidden from screen readers unless you give them a title, because
  the words next to them usually say the same thing.

  Vue 3. Needs icon-paths.ts one folder up.
-->
<script setup lang="ts">
import { computed } from "vue";
import { iconPaths, type IconName } from "../icon-paths";

const props = withDefaults(
  defineProps<{
    /** Which icon, like "info" or "chevron-right". */
    name: IconName;
    /** Width and height in px. Default 20, the grid the icons are drawn on. */
    size?: number;
    /** Give the icon a name for screen readers when it stands alone. */
    title?: string;
  }>(),
  { size: 20, title: undefined },
);

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const inner = computed(() => (props.title ? `<title>${escape(props.title)}</title>` : "") + iconPaths[props.name]);
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 20 20"
    fill="none"
    :aria-hidden="title ? undefined : true"
    :role="title ? 'img' : undefined"
    focusable="false"
    v-html="inner"
  />
</template>
