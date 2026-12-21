<!--
  Msingi Text link (Vue): one look for links in words, like "see the Button page".

  - default: underlined, in the text colour. Use it inside sentences.
  - quiet: grey, underlined only on hover. Only for links that stand alone,
    like a footer or a list of related pages, never inside a sentence.

  Links to other sites (any address starting http:// or https://) open in a
  new tab, with a small arrow and "opens in a new tab" for screen readers.
  Pass :external="false" to keep one in the same tab.

  Pass :as="RouterLink" (or NuxtLink) for pages in your own site; it gets the
  address as `to`.

  Anatomy (each part carries data-part, in this order)
  1. Label (label): the linked words. Required. Default slot, variant.
  2. Icon (icon-end): the ↗ arrow. Shown only for other sites. external.

  Vue 3. Needs Icon.vue next to it.
-->
<script lang="ts">
export type TextLinkVariant = "default" | "quiet";

const variants: Record<TextLinkVariant, string> = {
  default: "font-medium text-foreground underline underline-offset-4 decoration-1 hover:decoration-2",
  quiet: "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
};

/** The classes alone, for when something else draws the link. */
export function textLinkClasses(variant: TextLinkVariant = "default", className = ""): string {
  return `${variants[variant]} rounded-[2px] ${className}`.trim();
}
</script>

<script setup lang="ts">
import { computed, type Component } from "vue";
import Icon from "./Icon.vue";

const props = withDefaults(
  defineProps<{
    href: string;
    variant?: TextLinkVariant;
    /** Opens in a new tab with an arrow. Default: true for http(s) addresses. */
    external?: boolean;
    /** Your router's link, like RouterLink or NuxtLink. Default: a plain <a>. */
    as?: string | Component;
  }>(),
  { variant: "default", external: undefined, as: "a" },
);

const opensNewTab = computed(() => props.external ?? /^https?:\/\//.test(props.href));
</script>

<template>
  <a
    v-if="opensNewTab"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    data-part="label"
    :class="textLinkClasses(variant)"
    ><slot /><span class="whitespace-nowrap"
      >&#8288;<Icon name="external-link" data-part="icon-end" :size="14" class="ml-0.5 inline-block align-[-2px]" /><span
        class="sr-only"
      > (opens in a new tab)</span></span
    ></a
  >
  <component :is="as" v-else-if="as !== 'a'" :to="href" data-part="label" :class="textLinkClasses(variant)"><slot /></component>
  <a v-else :href="href" data-part="label" :class="textLinkClasses(variant)"><slot /></a>
</template>
