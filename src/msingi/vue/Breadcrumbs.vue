<!--
  Msingi Breadcrumbs (Vue): the trail of pages above the one you're on, like
  "Items / Reports / Annual report". Each step links back up.

  The last step is the page you're on: plain text, not a link.

  When narrow (under 640px) there's rarely room for the whole trail, so by
  default it shows only a back link to the page one level up: "← Reports".
  Pass :collapse="false" to show the whole trail at every width.

  Pass :as="RouterLink" (or NuxtLink) to use your router's link; it gets the
  address as `to`.

  Anatomy (each part carries data-part, in this order)
  1. Label (label): each page above this one, as a link. items.
  2. Connector (connector): the › between steps. Always shown.
  3. Label, current page (current): plain text, not a link. The last item.

  Vue 3. Needs TextLink.vue and Icon.vue next to it.
-->
<script lang="ts">
export interface Crumb {
  title: string;
  /** Leave out for the page you're on. */
  href?: string;
}
</script>

<script setup lang="ts">
import { computed, type Component } from "vue";
import Icon from "./Icon.vue";
import { textLinkClasses } from "./TextLink.vue";

const props = withDefaults(
  defineProps<{
    /** From the top level down to the page you're on. */
    items: Crumb[];
    /** Below 640px, show only a back link to the page one level up. Default true. */
    collapse?: boolean;
    /** Your router's link, like RouterLink or NuxtLink. Default: a plain <a>. */
    as?: string | Component;
  }>(),
  { collapse: true, as: "a" },
);

// The nearest step up that has a link: where "back" goes when narrow.
const parent = computed(() => [...props.items.slice(0, -1)].reverse().find((c) => c.href));
const linkProps = (href: string) => (props.as === "a" ? { href } : { to: href });
</script>

<template>
  <nav aria-label="Breadcrumb" class="text-sm">
    <ol :class="`${collapse && parent ? 'hidden sm:flex' : 'flex'} flex-wrap items-center gap-1.5 text-muted-foreground`">
      <li v-for="(crumb, i) in items" :key="`${crumb.title}-${i}`" class="flex min-w-0 items-center gap-1.5">
        <span
          v-if="i === items.length - 1 || !crumb.href"
          :aria-current="i === items.length - 1 ? 'page' : undefined"
          :data-part="i === items.length - 1 ? 'current' : 'label'"
          :class="i === items.length - 1 ? 'font-medium text-foreground' : undefined"
          >{{ crumb.title }}</span
        >
        <component :is="as" v-else v-bind="linkProps(crumb.href)" :class="textLinkClasses('quiet')"
          ><span data-part="label">{{ crumb.title }}</span></component
        >
        <!-- Icons are hidden from screen readers, which say "list, 3 items" instead. -->
        <Icon v-if="i !== items.length - 1" name="chevron-right" data-part="connector" :size="16" class="shrink-0" />
      </li>
    </ol>

    <p v-if="collapse && parent?.href" class="sm:hidden">
      <component :is="as" v-bind="linkProps(parent.href)" :class="`${textLinkClasses('quiet')} inline-flex items-center gap-1`"
        ><Icon name="arrow-back" :size="16" /><span><span class="sr-only">Back to </span>{{ parent.title }}</span></component
      >
    </p>
  </nav>
</template>
