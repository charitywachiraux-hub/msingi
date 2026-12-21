/**
 * Msingi theme script: sets dark mode before the page paints, so a dark-mode
 * visitor never sees a white flash. Goes with theme-toggle.tsx.
 *
 * Put it in a <script> in the <head>:
 *   <script dangerouslySetInnerHTML={{ __html: themeScript }} />
 *
 * Kept in its own file, with no "use client", so a server layout can read it.
 */

/** Where the choice is saved. Change it if two sites share one domain. */
export const THEME_KEY = "theme";

export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
