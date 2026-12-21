import type { ReactNode } from "react";

/**
 * React, Vue or Svelte: which version of the code the docs show.
 * The choice lives on <html data-framework="…"> and in localStorage, so it
 * holds across pages. Every version is in the page; CSS in globals.css shows
 * only the chosen one, so nothing jumps when the page loads.
 */

export const FRAMEWORKS = ["react", "vue", "svelte"] as const;
export type FrameworkName = (typeof FRAMEWORKS)[number];
export const FRAMEWORK_KEY = "msingi-framework";

/** Runs before the page paints, like the theme script. */
export const frameworkScript = `try{var f=localStorage.getItem("${FRAMEWORK_KEY}");if(f==="vue"||f==="svelte")document.documentElement.dataset.framework=f}catch(e){}`;

/** Content for one framework. Shown only when that framework is picked. */
export function Framework({ name, children }: { name: FrameworkName; children: ReactNode }) {
  return <div data-framework-panel={name}>{children}</div>;
}
