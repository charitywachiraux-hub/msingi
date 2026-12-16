import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads the Msingi colour tokens straight from globals.css, so the Colour
 * page always shows the values the site really uses.
 */

type Scope = Record<string, string>;

function readScopes(): { light: Scope; dark: Scope } {
  const css = readFileSync(path.join(process.cwd(), "src", "app", "globals.css"), "utf8");
  const block = (selector: string) => {
    const m = css.match(new RegExp(`(?:^|\\n)${selector.replace(".", "\\.")}\\s*\\{([\\s\\S]*?)\\n\\}`));
    const scope: Scope = {};
    for (const [, name, value] of (m?.[1] ?? "").matchAll(/--([\w-]+):\s*([^;]+);/g)) scope[name] = value.trim();
    return scope;
  };
  const light = block(":root");
  return { light, dark: { ...light, ...block(".dark") } };
}

/** Swaps var(--x) for its value in the same mode, so dark mode mixes dark values. */
function resolve(value: string, scope: Scope, depth = 0): string {
  if (depth > 5) return value;
  return value.replace(/var\(--([\w-]+)\)/g, (_, name: string) => resolve(scope[name] ?? "", scope, depth + 1));
}

export interface ColourToken {
  name: string;
  light: string;
  dark: string;
  /** The value as written, like "color-mix(in srgb, var(--foreground) 4%, var(--background))". */
  source: string;
}

export function colourTokens(names: string[]): ColourToken[] {
  const { light, dark } = readScopes();
  return names.map((name) => ({
    name,
    light: resolve(light[name] ?? "", light),
    dark: resolve(dark[name] ?? "", dark),
    source: light[name] ?? "",
  }));
}

/** The control radius, like "4px". */
export function tokenValue(name: string): string {
  return readScopes().light[name] ?? "";
}

// Contrast, from WCAG 2.2. Only for plain hex colours.
function luminance(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number | null {
  if (!/^#[0-9a-f]{6}$/i.test(a) || !/^#[0-9a-f]{6}$/i.test(b)) return null;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
