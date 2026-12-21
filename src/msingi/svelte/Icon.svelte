<!--
  Msingi Icon (Svelte): Charity Wachira's own icon set, drawn in Figma on a 20px grid.
  <Icon name="info" /> draws one of the icons in icon-paths.ts.

  Every icon follows the text colour (currentColor) and is 20px by default.
  Icons are hidden from screen readers unless you give them a title, because
  the words next to them usually say the same thing.

  Svelte 5. Needs icon-paths.ts one folder up.
-->
<script lang="ts">
  import type { SVGAttributes } from "svelte/elements";
  import { iconPaths, type IconName } from "../icon-paths";

  interface Props extends Omit<SVGAttributes<SVGSVGElement>, "name"> {
    /** Which icon, like "info" or "chevron-right". */
    name: IconName;
    /** Width and height in px. Default 20, the grid the icons are drawn on. */
    size?: number;
    /** Give the icon a name for screen readers when it stands alone. */
    title?: string;
  }

  let { name, size = 20, title, ...rest }: Props = $props();
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 20 20"
  fill="none"
  aria-hidden={title ? undefined : true}
  role={title ? "img" : undefined}
  focusable="false"
  {...rest}
>{#if title}<title>{title}</title>{/if}{@html iconPaths[name]}</svg>
