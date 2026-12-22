<script lang="ts">
  import Button from "../../src/msingi/svelte/Button.svelte";
  import Chip from "../../src/msingi/svelte/Chip.svelte";
  import TextLink from "../../src/msingi/svelte/TextLink.svelte";
  import Loading from "../../src/msingi/svelte/Loading.svelte";
  import Skeleton from "../../src/msingi/svelte/Skeleton.svelte";
  import SkeletonText from "../../src/msingi/svelte/SkeletonText.svelte";
  import Avatar from "../../src/msingi/svelte/Avatar.svelte";
  import Alert from "../../src/msingi/svelte/Alert.svelte";
  import Breadcrumbs from "../../src/msingi/svelte/Breadcrumbs.svelte";
  import Stepper from "../../src/msingi/svelte/Stepper.svelte";
  import EmptyState from "../../src/msingi/svelte/EmptyState.svelte";
  import ChipGroup from "../../src/msingi/svelte/ChipGroup.svelte";
  import Icon from "../../src/msingi/svelte/Icon.svelte";

  const topics = ["Health", "Education", "Water"];
  let on = $state(["Health"]);
  let count = $state(0);
  const toggle = (t: string) => (on = on.includes(t) ? on.filter((x) => x !== t) : [...on, t]);
</script>

<div class="space-y-6" data-demo="svelte">
  <div class="flex flex-wrap gap-2">
    <Button variant="filled" onclick={() => count++}>{#snippet iconStart()}<Icon name="plus" />{/snippet}Add ({count})</Button>
    <Button>{#snippet iconEnd()}<Icon name="chevron-right" />{/snippet}Next</Button>
    <Button variant="text" size="sm">Cancel</Button>
    <Button disabled>Disabled</Button>
    <Button iconOnly aria-label="Search"><Icon name="search" /></Button>
  </div>
  <div class="flex flex-wrap gap-2">
    {#each topics as t (t)}
      <Chip selected={on.includes(t)} onclick={() => toggle(t)}>{t}</Chip>
    {/each}
    <Chip>Static</Chip>
  </div>
  <ChipGroup label="Topics" items={["Health","Education","Water","Roads","Farming","Trade","Energy"]} step={3} />
  <p class="text-sm">Read <TextLink href="#button">the Button page</TextLink> or <TextLink href="https://example.com">an outside site</TextLink>. <TextLink href="#about" variant="quiet">Quiet link</TextLink></p>
  <Loading label="Loading activity" class="space-y-3">
    <div class="flex items-center gap-3"><Skeleton shape="circle" /><SkeletonText lines={2} class="flex-1" /></div>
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
  <Alert tone="error" title="Changes not saved">The connection dropped.{#snippet action()}<Button size="sm">Try again</Button>{/snippet}</Alert>
  <Breadcrumbs items={[{ title: "Items", href: "#items" }, { title: "Reports", href: "#reports" }, { title: "Annual report" }]} />
  <Stepper orientation="auto" aria-label="Order progress" steps={[{ label: "Ordered", status: "done", helperText: "1 Dec" }, { label: "Shipped", status: "current", helperText: "3 Dec" }, { label: "Delivered", status: "upcoming" }]} />
  <EmptyState title="No items match these filters" description="Try a different status.">
    {#snippet icon()}<Icon name="search" />{/snippet}
    {#snippet action()}<Button>Clear filters</Button>{/snippet}
  </EmptyState>
</div>
