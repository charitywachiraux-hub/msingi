"use client";

/**
 * Msingi Theme toggle: one icon button that switches between light and dark.
 *
 * Dark mode is a "dark" class on <html>, which is how the Msingi tokens switch.
 * The choice is saved, so the next visit opens the same way. Until someone
 * chooses, the page follows their device setting.
 *
 * Put themeScript (from theme-script.ts) in the <head> too. It sets the class
 * before the page paints, so a dark-mode visitor never sees a white flash.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Container (container): an icon-only Button, text variant. size.
 * 2. Icon (icon): a moon while light, a sun while dark. Always shown.
 *
 * Plain React, no framework imports. Needs button.tsx and theme-script.ts next to it.
 */

import { useSyncExternalStore } from "react";
import { buttonClasses, type ButtonSize } from "./button";
import { THEME_KEY } from "./theme-script";

// Reads the class on <html>, and hears when anything changes it, so every
// toggle on the page stays in step.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export interface ThemeToggleProps {
  /** 28px or 32px square. Default "md". */
  size?: ButtonSize;
  className?: string;
}

export function ThemeToggle({ size = "md", className }: ThemeToggleProps) {
  // The server can't know the theme, so it draws the light-mode button first.
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
  }

  const iconSize = size === "sm" ? 16 : 20;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={dark}
      data-part="container"
      className={buttonClasses({ variant: "text", size, iconOnly: true, className })}
    >
      {/* A moon while light, a sun while dark: the button shows where it takes you. */}
      {dark ? (
        <svg data-part="icon" width={iconSize} height={iconSize} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="3.25" />
          <path d="M10 2.5v1.5M10 16v1.5M4.7 4.7l1.06 1.06M14.24 14.24l1.06 1.06M2.5 10H4M16 10h1.5M4.7 15.3l1.06-1.06M14.24 5.76l1.06-1.06" />
        </svg>
      ) : (
        <svg data-part="icon" width={iconSize} height={iconSize} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M16.5 11.2A6.75 6.75 0 1 1 8.8 3.5a5.25 5.25 0 0 0 7.7 7.7Z" />
        </svg>
      )}
    </button>
  );
}
