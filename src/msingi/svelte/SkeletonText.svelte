<!--
  Msingi SkeletonText (Svelte): a few grey lines standing in for text, the
  last one shorter, like the end of a paragraph. Svelte 5. Needs Skeleton.svelte next to it.
-->
<script lang="ts">
  import Skeleton from "./Skeleton.svelte";

  /** lines: how many lines. Default 3. */
  let { lines = 3, class: className = "" }: { lines?: number; class?: string } = $props();
</script>

<div aria-hidden="true" class="space-y-2 {className}">
  {#each { length: lines }, i (i)}
    <Skeleton class={i === lines - 1 && lines > 1 ? "w-3/5" : ""} />
  {/each}
</div>
