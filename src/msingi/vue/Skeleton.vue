<!--
  Msingi Skeleton (Vue): a grey shape that stands in for content while it
  loads, so the page keeps its layout and doesn't jump when the content arrives.

  shape "line" (text), "circle" (an avatar) or "block" (an image or card).
  Size it with class, like class="h-4 w-32". Use SkeletonText for a few lines
  of text, and wrap skeletons in Loading so screen readers hear what's loading.

  Anatomy
  1. Placeholder (placeholder): each grey shape. shape, class.

  The shapes pulse gently. People who ask their device for less motion get
  still shapes instead.

  Vue 3. Pass class as a plain string.
-->
<script lang="ts">
export type SkeletonShape = "line" | "circle" | "block";

const shapes: Record<SkeletonShape, { corner: string; height: string; width: string }> = {
  line: { corner: "rounded-control", height: "h-4", width: "w-full" },
  circle: { corner: "rounded-full", height: "h-8", width: "w-8" },
  block: { corner: "rounded-control", height: "h-24", width: "w-full" },
};
</script>

<script setup lang="ts">
import { computed, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<{ shape?: SkeletonShape }>(), { shape: "line" });
const attrs = useAttrs();

const classes = computed(() => {
  const className = typeof attrs.class === "string" ? attrs.class : "";
  const { corner, height, width } = shapes[props.shape];
  // A height or width you pass replaces the default, rather than fighting it.
  const own = (prefix: string) => new RegExp(`(^|\\s)(${prefix}|size)-`).test(className);
  const size = [own("h") ? "" : height, own("w") ? "" : width].join(" ");
  return `animate-pulse bg-muted motion-reduce:animate-none ${corner} ${size} ${className}`;
});
</script>

<template>
  <div aria-hidden="true" data-part="placeholder" :class="classes" />
</template>
