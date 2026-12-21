<!--
  Msingi Loading (Svelte): wrap skeletons in this, so screen readers hear one
  "Loading items" instead of nothing. The skeletons themselves are hidden.

  Anatomy
  2. Label: what's loading, read by screen readers only. label.

  Svelte 5. class goes on the inner box, so the hidden label doesn't count in its spacing.
-->
<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    /** What screen readers hear, like "Loading items". Default "Loading". */
    label?: string;
    class?: string;
    children: Snippet;
  }

  let { label = "Loading", class: className = "", children }: Props = $props();
</script>

<div role="status" aria-busy="true">
  <span class="sr-only">{label}</span>
  <div class={className}>{@render children()}</div>
</div>
