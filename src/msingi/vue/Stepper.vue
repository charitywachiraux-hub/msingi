<!--
  Msingi Stepper (Vue): shows the steps of a process in order, and where it is now,
  like an order going Ordered, Packed, Shipped, Delivered.

  Each step has a status:
  - done: finished.
  - current: where things are now. Use exactly one.
  - upcoming: not reached yet.

  It's read only: nothing is clickable and nothing moves.

  The colours are in one place, `colours` below, using Msingi's core colours.
  To use your project's own, change them there in your copy.

  Anatomy (each part carries data-part, in this order)
  1. Container (container): the pill around each step. Always shown. size, tone.
  2. Indicator (indicator): a tick or an X. indicators.
  3. Label (label): the step's name. steps[].label.
  4. Helper text (helper-text): a date or short note. steps[].helperText.
  5. Connector (connector): the arrow or line to the next step. Always shown.

  Vue 3. Needs no other file.
-->
<script lang="ts">
export type StepStatus = "done" | "current" | "upcoming";
export type StepperTone = "progress" | "success" | "stopped";
export type StepperSize = "sm" | "md";
export type StepperOrientation = "horizontal" | "vertical" | "auto";

export interface Step {
  label: string;
  status: StepStatus;
  /** A date or short note, already formatted, like "3 Dec". */
  helperText?: string;
}
</script>

<script setup lang="ts">
import { computed } from "vue";

// Always give it an aria-label, like "Order progress": it names the list for
// screen readers. It and any class go on the list itself.
defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** In the order they happen: done, then the current one, then upcoming. */
    steps: Step[];
    /** Tick for done, X for not done. All steps have one or none do. Default true. */
    indicators?: boolean;
    /** How the current step is going: moving, reached a good end, or ended early. */
    tone?: StepperTone;
    size?: StepperSize;
    /** auto is vertical below 640px and horizontal from there up. */
    orientation?: StepperOrientation;
  }>(),
  { indicators: true, tone: "progress", size: "md", orientation: "horizontal" },
);

/** Every colour the Stepper uses. A project with its own colours changes them here. */
const colours = {
  done: { pill: "border-border bg-background text-foreground", indicator: "bg-foreground text-background" },
  upcoming: { pill: "border-dashed border-control-border bg-background text-muted-foreground", indicator: "border border-control-border text-muted-foreground" },
  progress: { pill: "border-accent bg-muted text-foreground", indicator: "border border-accent text-foreground" },
  success: { pill: "border-foreground bg-muted text-foreground", indicator: "bg-foreground text-background" },
  stopped: { pill: "border-muted-foreground bg-muted text-muted-foreground", indicator: "border border-muted-foreground text-muted-foreground" },
  travelled: "bg-foreground text-foreground",
  ahead: "bg-border text-border",
};

const sizes = {
  md: { pill: "py-1.5 pr-3.5", start: "pl-2", startBare: "pl-3.5", indicator: "size-4", text: "flex flex-col", label: "text-sm", helper: "text-xs", arrow: "w-6", line: "ml-4" },
  sm: { pill: "py-0.5 pr-2.5 text-xs", start: "pl-1.5", startBare: "pl-2.5", indicator: "size-3.5", text: "", label: "", helper: "", arrow: "w-3.5", line: "ml-[13px]" },
};

const arrowHead =
  "after:absolute after:top-1/2 after:-right-px after:-translate-y-1/2 after:border-y-4 after:border-l-[5px] after:border-y-transparent after:border-l-current";

const statusText = { done: "done", current: "current step", upcoming: "upcoming" };

const s = computed(() => sizes[props.size]);
// auto draws both, and the screen's width hides one (from screen readers too).
const auto = computed(() => props.orientation === "auto");
const layouts = computed(() =>
  (props.orientation === "auto" ? (["vertical", "horizontal"] as const) : [props.orientation]).map((name) => ({
    name,
    vertical: name === "vertical",
    list:
      name === "vertical"
        ? `inline-flex max-w-full flex-col ${auto.value ? "sm:hidden" : ""}`
        : `${auto.value ? "hidden sm:flex" : "flex"} flex-wrap items-center gap-y-2`,
  })),
);
const items = computed(() =>
  props.steps.map((step) => ({
    ...step,
    colour: colours[step.status === "current" ? props.tone : step.status],
    tick: step.status === "done" || (step.status === "current" && props.tone === "success"),
    path: step.status === "upcoming" ? colours.ahead : colours.travelled,
    helper: step.helperText || (step.status === "upcoming" ? "Not yet" : ""),
  })),
);
</script>

<template>
  <ol v-for="layout in layouts" :key="layout.name" v-bind="$attrs" :class="layout.list">
    <li
      v-for="(step, i) in items"
      :key="`${step.label}-${i}`"
      :aria-current="step.status === 'current' ? 'step' : undefined"
      :class="layout.vertical ? 'flex flex-col' : 'flex max-w-full items-center'"
    >
      <span
        v-if="i > 0"
        aria-hidden="true"
        data-part="connector"
        :class="[layout.vertical ? `h-3 w-0.5 ${s.line}` : `relative mx-1 h-0.5 shrink-0 ${s.arrow} ${arrowHead}`, step.path]"
      />
      <span
        data-part="container"
        :class="[layout.vertical ? 'flex' : 'inline-flex', 'items-center gap-2 rounded-full border', s.pill, indicators ? s.start : s.startBare, step.colour.pill]"
      >
        <span
          v-if="indicators"
          aria-hidden="true"
          data-part="indicator"
          :class="['inline-flex shrink-0 items-center justify-center rounded-full', s.indicator, step.colour.indicator]"
        >
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-[60%]">
            <path :d="step.tick ? 'M2.5 6.2 5 8.6l4.5-5' : 'M3 3l6 6M9 3l-6 6'" />
          </svg>
        </span>
        <span :class="s.text"
          ><span data-part="label" :class="[s.label, step.status === 'upcoming' ? '' : 'font-medium']">{{ step.label }}</span
          ><!-- Small steps have one line, so only the current one has room for it. --><span
            v-if="step.helper && (size === 'md' || step.status === 'current')"
            data-part="helper-text"
            :class="[s.helper, 'text-muted-foreground']"
            >{{ size === "sm" ? ` · ${step.helper}` : step.helper }}</span
          ></span
        >
        <span class="sr-only">, {{ statusText[step.status] }}</span>
      </span>
    </li>
  </ol>
</template>
