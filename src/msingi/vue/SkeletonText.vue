<!--
  Msingi SkeletonText (Vue): a few grey lines standing in for text, the last
  one shorter, like the end of a paragraph. Vue 3. Needs Skeleton.vue next to it.
-->
<script setup lang="ts">
import Skeleton from "./Skeleton.vue";

/** lines: how many lines. Default 3. */
withDefaults(defineProps<{ lines?: number }>(), { lines: 3 });
</script>

<template>
  <div aria-hidden="true" class="space-y-2">
    <Skeleton v-for="i in lines" :key="i" :class="i === lines && lines > 1 ? 'w-3/5' : ''" />
  </div>
</template>
