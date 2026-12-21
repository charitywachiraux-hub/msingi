<!--
  Msingi Alert (Svelte): a message in the page that people need to notice, like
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
  3. Label (label): the title. Required. title.
  4. Helper text (helper-text): the detail. Optional. children.
  5. Action (action): optional. action snippet. Buttons or links.

  Svelte 5. Needs Icon.svelte next to it.
-->
<script module lang="ts">
  import type { IconName } from "../icon-paths";

  export type AlertTone = "info" | "warning" | "error";

  const tones: Record<AlertTone, { box: string; icon: string; name: IconName }> = {
    info: { box: "border-border border-l-control-border bg-muted", icon: "text-muted-foreground", name: "info" },
    warning: { box: "border-warning bg-warning-subtle", icon: "text-warning", name: "warning" },
    error: { box: "border-error bg-error-subtle", icon: "text-error", name: "red-info" },
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import Icon from "./Icon.svelte";

  interface Props {
    tone?: AlertTone;
    /** A short summary, like "Changes not saved". */
    title: string;
    /** More detail and what to do next. */
    children?: Snippet;
    /** Buttons or links, like "Try again". */
    action?: Snippet;
    class?: string;
  }

  let { tone = "info", title, children, action, class: className = "" }: Props = $props();
  const t = $derived(tones[tone]);
</script>

<!-- Errors interrupt; the others wait for a pause in what the screen reader is saying. -->
<div
  role={tone === "error" ? "alert" : "status"}
  data-part="container"
  class="flex gap-3 rounded-control border border-l-4 p-3 text-sm {t.box} {className}"
>
  <Icon name={t.name} data-part="icon-start" size={20} class="shrink-0 {t.icon}" />
  <div class="min-w-0 flex-1 space-y-1">
    <p data-part="label" class="font-medium text-foreground">{title}</p>
    {#if children}<div data-part="helper-text" class="text-foreground/80 leading-6">{@render children()}</div>{/if}
    {#if action}<div data-part="action" class="flex flex-wrap gap-2 pt-1">{@render action()}</div>{/if}
  </div>
</div>
