<script setup lang="ts">
import { ref } from "vue";
import Button from "../../src/msingi/vue/Button.vue";
import Chip from "../../src/msingi/vue/Chip.vue";
import TextLink from "../../src/msingi/vue/TextLink.vue";
import Loading from "../../src/msingi/vue/Loading.vue";
import Skeleton from "../../src/msingi/vue/Skeleton.vue";
import SkeletonText from "../../src/msingi/vue/SkeletonText.vue";
import Avatar from "../../src/msingi/vue/Avatar.vue";
import Alert from "../../src/msingi/vue/Alert.vue";
import Breadcrumbs from "../../src/msingi/vue/Breadcrumbs.vue";
import Stepper from "../../src/msingi/vue/Stepper.vue";
import EmptyState from "../../src/msingi/vue/EmptyState.vue";
import ChipGroup from "../../src/msingi/vue/ChipGroup.vue";
import Icon from "../../src/msingi/vue/Icon.vue";

const topics = ["Health", "Education", "Water"];
const on = ref(["Health"]);
const count = ref(0);
const toggle = (t: string) => (on.value = on.value.includes(t) ? on.value.filter((x) => x !== t) : [...on.value, t]);
</script>

<template>
  <div class="space-y-6" data-demo="vue">
    <div class="flex flex-wrap gap-2">
      <Button variant="filled" @click="count++"><template #iconStart><Icon name="plus" /></template>Add ({{ count }})</Button>
      <Button><template #iconEnd><Icon name="chevron-right" /></template>Next</Button>
      <Button variant="text" size="sm">Cancel</Button>
      <Button disabled>Disabled</Button>
      <Button icon-only aria-label="Search"><Icon name="search" /></Button>
    </div>
    <div class="flex flex-wrap gap-2">
      <Chip v-for="t in topics" :key="t" :selected="on.includes(t)" @click="toggle(t)">{{ t }}</Chip>
      <Chip>Static</Chip>
    </div>
    <ChipGroup label="Topics" :items="['Health','Education','Water','Roads','Farming','Trade','Energy']" :step="3" />
    <p class="text-sm">Read <TextLink href="#button">the Button page</TextLink> or <TextLink href="https://example.com">an outside site</TextLink>. <TextLink href="#about" variant="quiet">Quiet link</TextLink></p>
    <Loading label="Loading activity" class="space-y-3">
      <div class="flex items-center gap-3"><Skeleton shape="circle" /><SkeletonText :lines="2" class="flex-1" /></div>
      <Skeleton shape="block" class="h-12" />
    </Loading>
    <div class="flex items-center gap-2">
      <Avatar name="Amina Hassan" />
      <Avatar name="Wanjiru" size="lg" shape="square" />
      <Avatar name="Brian Mwangi" size="sm" />
      <Avatar name="Broken Photo" src="/no-such-photo.jpg" />
    </div>
    <Alert title="Shared with everyone">Anyone with the link can see it.</Alert>
    <Alert tone="warning" title="Almost full">You've used 90% of your space.</Alert>
    <Alert tone="error" title="Changes not saved">The connection dropped.<template #action><Button size="sm">Try again</Button></template></Alert>
    <Breadcrumbs :items="[{ title: 'Items', href: '#items' }, { title: 'Reports', href: '#reports' }, { title: 'Annual report' }]" />
    <Stepper orientation="auto" aria-label="Order progress" :steps="[{ label: 'Ordered', status: 'done', helperText: '1 Dec' }, { label: 'Shipped', status: 'current', helperText: '3 Dec' }, { label: 'Delivered', status: 'upcoming' }]" />
    <EmptyState title="No items match these filters" description="Try a different status.">
      <template #icon><Icon name="search" /></template>
      <template #action><Button>Clear filters</Button></template>
    </EmptyState>
  </div>
</template>
