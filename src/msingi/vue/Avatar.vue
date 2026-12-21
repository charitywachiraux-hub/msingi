<!--
  Msingi Avatar (Vue): a small picture of a person, or of a team or organisation.

  Give it a name and, if you have one, a photo address (src). When there is
  no photo, or the photo fails to load, it shows the person's initials
  instead, so there is never a broken image.

  - Sizes: sm (24px) in dense lists, md (32px, default) next to a name,
    lg (48px) at the top of a profile.
  - Shapes: circle (default) for people, square for teams and organisations.
  - Screen readers: by default it is read as the name. When the name is
    already written next to it, pass decorative so it isn't read twice.

  Anatomy (each part carries data-part, in this order)
  1. Media (media): the photo. Optional. src.
  2. Container (container): the circle or square. size, shape.
  3. Label (label): the initials, when there's no photo. name.

  Vue 3.
-->
<script lang="ts">
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarShape = "circle" | "square";

const sizes: Record<AvatarSize, string> = {
  sm: "size-6 text-[0.625rem]",
  md: "size-8 text-xs",
  lg: "size-12 text-base",
};

const shapes: Record<AvatarShape, string> = {
  circle: "rounded-full",
  square: "rounded-control",
};

/** "Amina Hassan" → "AH", "Wanjiru" → "W", "" → "?". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}
</script>

<script setup lang="ts">
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    /** The person's or team's name. Used for the initials and for screen readers. */
    name: string;
    /** The photo's address. Leave it out to show initials. */
    src?: string | null;
    size?: AvatarSize;
    shape?: AvatarShape;
    /** The name is written right next to it, so screen readers should skip it. */
    decorative?: boolean;
  }>(),
  { src: null, size: "md", shape: "circle", decorative: false },
);

// Remember which address failed, so a new src gets a fresh try.
const failedSrc = ref<string | null>(null);
const box = computed(() =>
  ["inline-flex shrink-0 items-center justify-center overflow-hidden border border-border select-none", sizes[props.size], shapes[props.shape]].join(" "),
);

// A photo can fail before the page is interactive, when @error has nothing
// listening yet. Catch that case when the image is attached.
function checkImage(el: unknown) {
  const img = el as HTMLImageElement | null;
  if (img && img.complete && img.naturalWidth === 0) failedSrc.value = props.src ?? null;
}
</script>

<template>
  <img
    v-if="src && failedSrc !== src"
    :ref="checkImage"
    :src="src"
    :alt="decorative ? '' : name"
    loading="lazy"
    decoding="async"
    data-part="media"
    :class="[box, 'object-cover']"
    @error="failedSrc = src"
  />
  <span
    v-else
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : name"
    :aria-hidden="decorative || undefined"
    data-part="container"
    :class="[box, 'bg-muted font-medium text-muted-foreground']"
  >
    <span data-part="label">{{ initials(name) }}</span>
  </span>
</template>
