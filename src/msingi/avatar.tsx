"use client";

/**
 * Msingi Avatar: a small picture of a person, or of a team or organisation.
 *
 * Give it a name and, if you have one, a photo address (src). When there is
 * no photo, or the photo fails to load, it shows the person's initials
 * instead, so there is never a broken image.
 *
 * - Sizes: sm (24px) in dense lists, md (32px, default) next to a name,
 *   lg (48px) at the top of a profile.
 * - Shapes: circle (default) for people, square for teams and organisations.
 * - Screen readers: by default it is read as the name. When the name is
 *   already written next to it, pass decorative so it isn't read twice.
 *
 * No colour: initials sit on the muted grey, so the core stays neutral.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Media (media): the photo. Optional. src.
 * 2. Container (container): the circle or square. size, shape.
 * 3. Label (label): the initials, when there's no photo. name.
 *
 * Plain React, no framework imports.
 */

import { useState } from "react";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarShape = "circle" | "square";

export interface AvatarProps {
  /** The person's or team's name. Used for the initials and for screen readers. */
  name: string;
  /** The photo's address. Leave it out to show initials. */
  src?: string | null;
  /** sm 24px, md 32px (default), lg 48px. */
  size?: AvatarSize;
  /** circle (default) for people, square for teams and organisations. */
  shape?: AvatarShape;
  /** The name is written right next to it, so screen readers should skip it. */
  decorative?: boolean;
  className?: string;
}

const sizes: Record<AvatarSize, string> = {
  sm: "size-6 text-[0.625rem]",
  md: "size-8 text-xs",
  lg: "size-12 text-base",
};

const shapes: Record<AvatarShape, string> = {
  circle: "rounded-full",
  square: "rounded-control",
};

/** "Amina Hassan" → "AH", "Wanjiru" → "W", "" → "?". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, size = "md", shape = "circle", decorative = false, className }: AvatarProps) {
  // Remember which address failed, so a new src gets a fresh try.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const box = [
    "inline-flex shrink-0 items-center justify-center overflow-hidden border border-border select-none",
    sizes[size],
    shapes[shape],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (src && failedSrc !== src) {
    return (
      // A plain <img> on purpose: Msingi components don't import a framework.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={decorative ? "" : name}
        loading="lazy"
        decoding="async"
        data-part="media"
        className={[box, "object-cover"].join(" ")}
        onError={() => setFailedSrc(src)}
        // A photo can fail before the page is interactive, when onError has
        // nothing listening yet. Catch that case when the image is attached.
        ref={(img) => {
          if (img && img.complete && img.naturalWidth === 0) setFailedSrc(src);
        }}
      />
    );
  }

  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      data-part="container"
      className={[box, "bg-muted font-medium text-muted-foreground"].join(" ")}
    >
      <span data-part="label">{initials(name)}</span>
    </span>
  );
}
