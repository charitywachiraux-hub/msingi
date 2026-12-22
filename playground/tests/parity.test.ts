// Renders each component in React, Vue and Svelte with the same props and
// checks all three give the same HTML. If a class or part drifts, this fails.
import { describe, expect, it } from "vitest";
import { createElement as r, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createSSRApp, h, type Component as VueComponent } from "vue";
import { renderToString } from "vue/server-renderer";
import { createRawSnippet, type Component as SvelteComponent } from "svelte";
import { render as svelteRender } from "svelte/server";
import { normalize } from "./normalize";

import { Button } from "../../src/msingi/button";
import { Chip } from "../../src/msingi/chip";
import { TextLink } from "../../src/msingi/text-link";
import { Skeleton, SkeletonText, Loading } from "../../src/msingi/skeleton";
import { Avatar } from "../../src/msingi/avatar";
import { Alert } from "../../src/msingi/alert";
import { Breadcrumbs } from "../../src/msingi/breadcrumbs";
import { EmptyState } from "../../src/msingi/empty-state";
import { Stepper } from "../../src/msingi/stepper";

import VButton from "../../src/msingi/vue/Button.vue";
import VChip from "../../src/msingi/vue/Chip.vue";
import VTextLink from "../../src/msingi/vue/TextLink.vue";
import VSkeleton from "../../src/msingi/vue/Skeleton.vue";
import VSkeletonText from "../../src/msingi/vue/SkeletonText.vue";
import VLoading from "../../src/msingi/vue/Loading.vue";
import VAvatar from "../../src/msingi/vue/Avatar.vue";
import VAlert from "../../src/msingi/vue/Alert.vue";
import VBreadcrumbs from "../../src/msingi/vue/Breadcrumbs.vue";
import VEmptyState from "../../src/msingi/vue/EmptyState.vue";
import VStepper from "../../src/msingi/vue/Stepper.vue";

import SButton from "../../src/msingi/svelte/Button.svelte";
import SChip from "../../src/msingi/svelte/Chip.svelte";
import STextLink from "../../src/msingi/svelte/TextLink.svelte";
import SSkeleton from "../../src/msingi/svelte/Skeleton.svelte";
import SSkeletonText from "../../src/msingi/svelte/SkeletonText.svelte";
import SLoading from "../../src/msingi/svelte/Loading.svelte";
import SAvatar from "../../src/msingi/svelte/Avatar.svelte";
import SAlert from "../../src/msingi/svelte/Alert.svelte";
import SBreadcrumbs from "../../src/msingi/svelte/Breadcrumbs.svelte";
import SEmptyState from "../../src/msingi/svelte/EmptyState.svelte";
import SStepper from "../../src/msingi/svelte/Stepper.svelte";

/** Content passed into a component, written once as HTML for all three. */
const STAR = '<span class="star">★</span>';
const TRY = '<button class="try">Try again</button>';

const reactHtml = (html: string): ReactNode => r("span", { dangerouslySetInnerHTML: { __html: html }, "data-wrap": "" });
const vueHtml = (html: string) => () => h("span", { innerHTML: html, "data-wrap": "" });
const svelteHtml = (html: string) => createRawSnippet(() => ({ render: () => `<span data-wrap="">${html}</span>` }));

type Slots = Record<string, string>;
interface Case {
  name: string;
  react: [unknown, Record<string, unknown>, Slots?];
  vue: [unknown, Record<string, unknown>, Slots?];
  svelte: [unknown, Record<string, unknown>, Slots?];
}

/** One case, same props for all three; slots are named the way each framework names them. */
function same(name: string, R: unknown, V: unknown, S: unknown, props: Record<string, unknown>, slots: Slots = {}, reactSlotNames: Record<string, string> = {}): Case {
  const reactProps = { ...props };
  for (const [slot, html] of Object.entries(slots)) {
    const key = slot === "default" ? "children" : (reactSlotNames[slot] ?? slot);
    reactProps[key] = reactHtml(html);
  }
  return { name, react: [R, reactProps], vue: [V, props, slots], svelte: [S, props, slots] };
}

async function renderReact([C, props]: Case["react"]) {
  return renderToStaticMarkup(r(C as never, props as never));
}
async function renderVue([C, props, slots = {}]: Case["vue"]) {
  const vSlots = Object.fromEntries(Object.entries(slots).map(([k, html]) => [k, vueHtml(html)]));
  return renderToString(createSSRApp({ render: () => h(C as VueComponent, props, vSlots) }));
}
async function renderSvelte([C, props, slots = {}]: Case["svelte"]) {
  const snippets = Object.fromEntries(Object.entries(slots).map(([k, html]) => [k === "default" ? "children" : k, svelteHtml(html)]));
  return svelteRender(C as SvelteComponent, { props: { ...props, ...snippets } }).body;
}

const crumbs = [{ title: "Items", href: "/items" }, { title: "Reports", href: "/items/reports" }, { title: "Annual report" }];

const order = {
  "aria-label": "Order progress",
  steps: [
    { label: "Ordered", status: "done", helperText: "1 Dec" },
    { label: "Packed", status: "done" },
    { label: "Shipped", status: "current", helperText: "3 Dec" },
    { label: "Delivered", status: "upcoming" },
  ],
};

const cases: Case[] = [
  same("Button outlined", Button, VButton, SButton, {}, { default: "Save" }),
  same("Button filled sm full width", Button, VButton, SButton, { variant: "filled", size: "sm", fullWidth: true }, { default: "Continue" }),
  same("Button text disabled", Button, VButton, SButton, { variant: "text", disabled: true }, { default: "Cancel" }),
  same("Button with icons", Button, VButton, SButton, { variant: "filled" }, { default: "Upload", iconStart: STAR, iconEnd: STAR }),
  same("Button icon only", Button, VButton, SButton, { iconOnly: true, "aria-label": "Delete" }, { default: STAR }),
  same("Button submit", Button, VButton, SButton, { type: "submit", variant: "filled" }, { default: "Send" }),
  same("Chip static", Chip, VChip, SChip, {}, { default: "Health" }),
  same("Chip with icon", Chip, VChip, SChip, {}, { default: "Health", iconStart: STAR }),
  same("Chip filter on", Chip, VChip, SChip, { selected: true }, { default: "Health" }),
  same("Chip filter off", Chip, VChip, SChip, { selected: false }, { default: "Health" }),
  {
    name: "Chip clickable",
    react: [Chip, { onClick: () => {}, children: reactHtml("Open") }],
    vue: [VChip, { onClick: () => {} }, { default: "Open" }],
    svelte: [SChip, { onclick: () => {} }, { default: "Open" }],
  },
  same("Text link in-site", TextLink, VTextLink, STextLink, { href: "/docs/components/button" }, { default: "the Button page" }),
  same("Text link quiet", TextLink, VTextLink, STextLink, { href: "/about", variant: "quiet" }, { default: "About" }),
  same("Text link other site", TextLink, VTextLink, STextLink, { href: "https://example.com" }, { default: "Example" }),
  same("Text link other site, same tab", TextLink, VTextLink, STextLink, { href: "https://example.com", external: false }, { default: "Example" }),
  same("Skeleton line", Skeleton, VSkeleton, SSkeleton, {}),
  same("Skeleton circle", Skeleton, VSkeleton, SSkeleton, { shape: "circle" }),
  same("Skeleton block", Skeleton, VSkeleton, SSkeleton, { shape: "block" }),
  {
    name: "Skeleton with own size",
    react: [Skeleton, { className: "h-3 w-28" }],
    vue: [VSkeleton, { class: "h-3 w-28" }],
    svelte: [SSkeleton, { class: "h-3 w-28" }],
  },
  same("SkeletonText", SkeletonText, VSkeletonText, SSkeletonText, {}),
  same("SkeletonText 1 line", SkeletonText, VSkeletonText, SSkeletonText, { lines: 1 }),
  {
    name: "Loading",
    react: [Loading, { label: "Loading items", className: "space-y-4", children: reactHtml(STAR) }],
    vue: [VLoading, { label: "Loading items", class: "space-y-4" }, { default: STAR }],
    svelte: [SLoading, { label: "Loading items", class: "space-y-4" }, { default: STAR }],
  },
  same("Avatar initials", Avatar, VAvatar, SAvatar, { name: "Amina Hassan" }),
  same("Avatar one name lg square", Avatar, VAvatar, SAvatar, { name: "Wanjiru", size: "lg", shape: "square" }),
  same("Avatar decorative sm", Avatar, VAvatar, SAvatar, { name: "Brian Mwangi", size: "sm", decorative: true }),
  same("Avatar photo", Avatar, VAvatar, SAvatar, { name: "Amina Hassan", src: "/amina.jpg" }),
  same("Avatar empty name", Avatar, VAvatar, SAvatar, { name: "  " }),
  same("Alert info", Alert, VAlert, SAlert, { title: "Shared with everyone" }),
  same("Alert warning with detail", Alert, VAlert, SAlert, { tone: "warning", title: "Almost full" }, { default: "You've used 90% of your space." }),
  same("Alert error with action", Alert, VAlert, SAlert, { tone: "error", title: "Changes not saved" }, { default: "The connection dropped.", action: TRY }),
  same("Breadcrumbs", Breadcrumbs, VBreadcrumbs, SBreadcrumbs, { items: crumbs }),
  same("Breadcrumbs no collapse", Breadcrumbs, VBreadcrumbs, SBreadcrumbs, { items: crumbs, collapse: false }),
  same("Breadcrumbs middle without link", Breadcrumbs, VBreadcrumbs, SBreadcrumbs, { items: [{ title: "Items", href: "/items" }, { title: "Reports" }, { title: "Annual report" }] }),
  same("Breadcrumbs one step", Breadcrumbs, VBreadcrumbs, SBreadcrumbs, { items: [{ title: "Items" }] }),
  same("Empty state title only", EmptyState, VEmptyState, SEmptyState, { title: "Nothing saved yet" }),
  same("Empty state full", EmptyState, VEmptyState, SEmptyState, { title: "No items match", description: "Try a different status." }, { icon: STAR, action: TRY }),
  same("Empty state sm", EmptyState, VEmptyState, SEmptyState, { title: "No results", description: "Try fewer words.", size: "sm" }, { action: TRY }),
  same("Stepper", Stepper, VStepper, SStepper, order),
  same("Stepper no indicators", Stepper, VStepper, SStepper, { ...order, indicators: false }),
  same("Stepper success", Stepper, VStepper, SStepper, { ...order, tone: "success" }),
  same("Stepper stopped sm", Stepper, VStepper, SStepper, { ...order, tone: "stopped", size: "sm" }),
  same("Stepper vertical", Stepper, VStepper, SStepper, { ...order, orientation: "vertical" }),
  same("Stepper auto sm no indicators", Stepper, VStepper, SStepper, { ...order, orientation: "auto", size: "sm", indicators: false }),
  {
    name: "Stepper auto with own class",
    react: [Stepper, { ...order, orientation: "auto", className: "mt-4" }],
    vue: [VStepper, { ...order, orientation: "auto", class: "mt-4" }],
    svelte: [SStepper, { ...order, orientation: "auto", class: "mt-4" }],
  },
];

describe("React, Vue and Svelte draw the same HTML", () => {
  for (const c of cases) {
    it(c.name, async () => {
      const react = normalize(await renderReact(c.react));
      expect(normalize(await renderVue(c.vue)), "Vue").toBe(react);
      expect(normalize(await renderSvelte(c.svelte)), "Svelte").toBe(react);
    });
  }
});

import { ChipGroup } from "../../src/msingi/chip-group";
import VChipGroup from "../../src/msingi/vue/ChipGroup.vue";
import SChipGroup from "../../src/msingi/svelte/ChipGroup.svelte";

describe("ChipGroup", () => {
  const topics = ["Health", "Education", "Water", "Roads", "Farming", "Trade", "Energy"];
  for (const [name, props] of [
    ["seven items, five shown", { label: "Topics", items: topics }],
    ["step 3", { items: topics, step: 3 }],
    ["all fit", { items: ["Health", "Water"] }],
    ["empty", { items: [] }],
  ] as const) {
    it(name, async () => {
      const react = normalize(renderToStaticMarkup(r(ChipGroup as never, props as never)));
      expect(normalize(await renderToString(createSSRApp({ render: () => h(VChipGroup as VueComponent, props) }))), "Vue").toBe(react);
      expect(normalize(svelteRender(SChipGroup as SvelteComponent, { props: props as never }).body), "Svelte").toBe(react);
    });
  }
});
