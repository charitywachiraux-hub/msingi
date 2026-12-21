// Builds src/msingi/icon-paths.ts from src/msingi/icons.tsx, so the Vue and
// Svelte versions draw exactly the same icons as React.
// Run after changing icons.tsx: node scripts/build-icon-paths.mjs
import { readFileSync, writeFileSync } from "node:fs";

const src = readFileSync("src/msingi/icons.tsx", "utf8");
const S = src.match(/const S = ([\d.]+);/)[1];
const kebab = (s) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

const icons = [];
const re = /export function (\w+)Icon\(props: IconProps\) \{\s*return \(\s*<Icon \{\.\.\.props\}>([\s\S]*?)<\/Icon>\s*\);\s*\}/g;
for (const [, name, body] of src.matchAll(re)) {
  const svg = body
    .replace(/\{`scale\(\$\{S\}\) ([^`]*)`\}/g, `"scale(${S}) $1"`)
    .replace(/ ([a-z]+[A-Z][a-zA-Z]*)=/g, (_, a) => ` ${kebab(a)}=`)
    .replace(/\s*\n\s*/g, "")
    .trim();
  if (/[{}]/.test(svg)) throw new Error(`${name}Icon has JSX left in it: ${svg.slice(0, 80)}`);
  icons.push([kebab(name).replace(/^-/, ""), svg]);
}

const out = `/**
 * Msingi icon drawings, shared by the Vue and Svelte versions.
 * Generated from icons.tsx by scripts/build-icon-paths.mjs. Don't edit by hand:
 * change the icon in Figma, export to icons.tsx, then run the script.
 *
 * Each value is the inside of a 20 × 20 <svg>. Plain TypeScript, no framework.
 */

export const iconPaths = {
${icons.map(([n, s]) => `  "${n}": ${JSON.stringify(s)},`).join("\n")}
} as const;

export type IconName = keyof typeof iconPaths;
`;
writeFileSync("src/msingi/icon-paths.ts", out);
console.log(`${icons.length} icons`);
