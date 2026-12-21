<!--
  Msingi Text link (Svelte): one look for links in words, like "see the Button page".

  - default: underlined, in the text colour. Use it inside sentences.
  - quiet: grey, underlined only on hover. Only for links that stand alone,
    like a footer or a list of related pages, never inside a sentence.

  Links to other sites (any address starting http:// or https://) open in a
  new tab, with a small arrow and "opens in a new tab" for screen readers.
  Pass external={false} to keep one in the same tab.

  It's a plain <a>, which SvelteKit already turns into in-app navigation.

  Anatomy (each part carries data-part, in this order)
  1. Label (label): the linked words. Required. children, variant.
  2. Icon (icon-end): the ↗ arrow. Shown only for other sites. external.

  Svelte 5. Needs Icon.svelte next to it.
-->
<script module lang="ts">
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

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";
  import Icon from "./Icon.svelte";

  interface Props extends Omit<HTMLAnchorAttributes, "class" | "href"> {
    href: string;
    variant?: TextLinkVariant;
    /** Opens in a new tab with an arrow. Default: true for http(s) addresses. */
    external?: boolean;
    class?: string;
    children: Snippet;
  }

  let { href, variant = "default", external, class: className, children, ...rest }: Props = $props();
  const opensNewTab = $derived(external ?? /^https?:\/\//.test(href));
</script>

{#if opensNewTab}
  <a {href} target="_blank" rel="noopener noreferrer" data-part="label" class={textLinkClasses(variant, className)} {...rest}
    >{@render children()}<span class="whitespace-nowrap"
      >&#8288;<Icon name="external-link" data-part="icon-end" size={14} class="ml-0.5 inline-block align-[-2px]" /><span class="sr-only">{" (opens in a new tab)"}</span
      ></span
    ></a
  >
{:else}
  <a {href} data-part="label" class={textLinkClasses(variant, className)} {...rest}>{@render children()}</a>
{/if}
