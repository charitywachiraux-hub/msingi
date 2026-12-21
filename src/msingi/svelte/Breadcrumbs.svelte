<!--
  Msingi Breadcrumbs (Svelte): the trail of pages above the one you're on, like
  "Items / Reports / Annual report". Each step links back up.

  The last step is the page you're on: plain text, not a link.

  When narrow (under 640px) there's rarely room for the whole trail, so by
  default it shows only a back link to the page one level up: "← Reports".
  Pass collapse={false} to show the whole trail at every width.

  Links are plain <a>, which SvelteKit already turns into in-app navigation.

  Anatomy (each part carries data-part, in this order)
  1. Label (label): each page above this one, as a link. items.
  2. Connector (connector): the › between steps. Always shown.
  3. Label, current page (current): plain text, not a link. The last item.

  Svelte 5. Needs TextLink.svelte and Icon.svelte next to it.
-->
<script module lang="ts">
  export interface Crumb {
    title: string;
    /** Leave out for the page you're on. */
    href?: string;
  }
</script>

<script lang="ts">
  import Icon from "./Icon.svelte";
  import { textLinkClasses } from "./TextLink.svelte";

  interface Props {
    /** From the top level down to the page you're on. */
    items: Crumb[];
    /** Below 640px, show only a back link to the page one level up. Default true. */
    collapse?: boolean;
    class?: string;
  }

  let { items, collapse = true, class: className = "" }: Props = $props();

  // The nearest step up that has a link: where "back" goes when narrow.
  const parent = $derived([...items.slice(0, -1)].reverse().find((c) => c.href));
</script>

<nav aria-label="Breadcrumb" class="text-sm {className}">
  <ol class="{collapse && parent ? 'hidden sm:flex' : 'flex'} flex-wrap items-center gap-1.5 text-muted-foreground">
    {#each items as crumb, i (`${crumb.title}-${i}`)}
      {const last = $derived(i === items.length - 1)}
      <li class="flex min-w-0 items-center gap-1.5">
        {#if last || !crumb.href}
          <span
            aria-current={last ? "page" : undefined}
            data-part={last ? "current" : "label"}
            class={last ? "font-medium text-foreground" : undefined}>{crumb.title}</span
          >
        {:else}
          <a href={crumb.href} class={textLinkClasses("quiet")}><span data-part="label">{crumb.title}</span></a>
        {/if}
        <!-- Icons are hidden from screen readers, which say "list, 3 items" instead. -->
        {#if !last}<Icon name="chevron-right" data-part="connector" size={16} class="shrink-0" />{/if}
      </li>
    {/each}
  </ol>

  {#if collapse && parent?.href}
    <p class="sm:hidden">
      <a href={parent.href} class="{textLinkClasses('quiet')} inline-flex items-center gap-1"
        ><Icon name="arrow-back" size={16} /><span><span class="sr-only">{"Back to "}</span>{parent.title}</span></a
      >
    </p>
  {/if}
</nav>
