<!--
  Msingi Loading (Vue): wrap skeletons in this, so screen readers hear one
  "Loading items" instead of nothing. The skeletons themselves are hidden.

  Anatomy
  2. Label: what's loading, read by screen readers only. label.

  Vue 3. class goes on the inner box, so the hidden label doesn't count in its spacing.
-->
<script setup lang="ts">
defineOptions({ inheritAttrs: false });
/** label: what screen readers hear, like "Loading items". Default "Loading". */
withDefaults(defineProps<{ label?: string }>(), { label: "Loading" });
</script>

<template>
  <div role="status" aria-busy="true">
    <span class="sr-only">{{ label }}</span>
    <div :class="$attrs.class"><slot /></div>
  </div>
</template>
