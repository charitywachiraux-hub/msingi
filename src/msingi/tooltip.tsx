"use client";

/**
 * Msingi Tooltip and InfoTip: a short note that appears next to something.
 *
 * - Tooltip: names or explains a control when you point at it or move to it
 *   with the keyboard. Best for icon-only buttons ("Copy link").
 * - InfoTip: a small "?" button that shows a longer note. Works on phones too,
 *   because you tap it instead of hovering.
 *
 * Both follow WCAG 1.4.13: the note stays while you move the pointer onto it,
 * Escape closes it, and it never hides on its own while you're reading.
 *
 * Placement: above by default. If there isn't room, it shows below instead,
 * and it shifts sideways to stay inside the window.
 *
 * Anatomy (each part carries data-part, in this order)
 * 1. Icon (icon): the ? button. InfoTip only.
 * 2. Container (container): the dark box. side.
 * 3. Label (label): the words. content.
 *
 * Plain React, no framework imports, so it works in Next.js, React Router or
 * any React app.
 */

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";

export type TooltipSide = "top" | "bottom";

// While a tooltip is open, or just after one closed, the next opens at once,
// so moving along a toolbar doesn't make you wait at every button.
let openTips = 0;
let lastClosedAt = 0;
const SKIP_DELAY_MS = 500;
const CLOSE_DELAY_MS = 100;
const EDGE = 8;

function useTip({ delay, side, forced }: { delay: number; side: TooltipSide; forced?: boolean }) {
  const [open, setOpen] = useState(false);
  // With the `open` prop, the caller decides; otherwise hover, focus and taps do.
  const shown = forced ?? open;
  const [pinned, setPinned] = useState(false);
  const [placed, setPlaced] = useState<{ side: TooltipSide; shift: number }>({ side, shift: 0 });
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();

  const clear = () => clearTimeout(timer.current);

  const show = useCallback((wait: number) => {
    clear();
    const skip = openTips > 0 || Date.now() - lastClosedAt < SKIP_DELAY_MS;
    if (wait <= 0 || skip) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), wait);
  }, []);

  const hide = useCallback((wait: number) => {
    clear();
    const close = () => {
      setOpen(false);
      setPinned(false);
    };
    if (wait <= 0) close();
    else timer.current = setTimeout(close, wait);
  }, []);

  useEffect(() => clear, []);

  useEffect(() => {
    if (!open) return;
    openTips++;
    return () => {
      openTips--;
      lastClosedAt = Date.now();
    };
  }, [open]);

  // Escape closes it, and so does a click or tap anywhere else.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide(0);
    };
    const onDown = (e: Event) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) hide(0);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, hide]);

  // Measure before paint: flip below if there's no room above (or the other
  // way round), then shift sideways to stay inside the window. Measure again
  // when the page scrolls or the window resizes while it is showing.
  useLayoutEffect(() => {
    if (!shown) return;
    const measure = () => {
      if (!tipRef.current || !wrapRef.current) return;
      const wrap = wrapRef.current.getBoundingClientRect();
      const tip = tipRef.current.getBoundingClientRect();
      const room = tip.height + EDGE * 2;
      let next = side;
      if (side === "top" && wrap.top < room && window.innerHeight - wrap.bottom > room) next = "bottom";
      if (side === "bottom" && window.innerHeight - wrap.bottom < room && wrap.top > room) next = "top";
      const centre = wrap.left + wrap.width / 2;
      const left = centre - tip.width / 2;
      const right = centre + tip.width / 2;
      let shift = 0;
      if (left < EDGE) shift = EDGE - left;
      else if (right > window.innerWidth - EDGE) shift = window.innerWidth - EDGE - right;
      setPlaced((was) => (was.side === next && was.shift === shift ? was : { side: next, shift }));
    };
    measure();
    let frame = 0;
    const onChange = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onChange, { passive: true, capture: true });
    window.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onChange, { capture: true });
      window.removeEventListener("resize", onChange);
    };
  }, [shown, side]);

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === "touch") return; // Touch has no hover.
    show(delay);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === "touch" || pinned) return;
    hide(CLOSE_DELAY_MS);
  };

  return { open: shown, pinned, setPinned, placed, wrapRef, tipRef, id, show, hide, onPointerEnter, onPointerLeave };
}

function Bubble({
  id,
  open,
  placed,
  tipRef,
  className,
  wide,
  children,
}: {
  id: string;
  open: boolean;
  placed: { side: TooltipSide; shift: number };
  tipRef: RefObject<HTMLSpanElement | null>;
  className?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      ref={tipRef}
      id={id}
      role="tooltip"
      data-part="container"
      style={{ translate: `calc(-50% + ${placed.shift}px) 0` }}
      className={[
        "absolute left-1/2 z-50 w-max rounded-control bg-foreground px-2 py-1 text-left text-xs leading-relaxed text-background shadow-md",
        "transition-opacity duration-100 motion-reduce:transition-none",
        wide ? "max-w-64 px-3 py-2" : "max-w-56",
        placed.side === "top" ? "bottom-full mb-2" : "top-full mt-2",
        open ? "visible opacity-100" : "invisible opacity-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span data-part="label">{children}</span>
    </span>
  );
}

export interface TooltipProps {
  /** What the tooltip says. Keep it short: a few words. */
  content: ReactNode;
  /** The one element it belongs to, such as a Button. It must be focusable. */
  children: ReactElement;
  /** Show above or below. Flips if there isn't room. Default: "top". */
  side?: TooltipSide;
  /** Milliseconds to wait on hover before showing. Keyboard focus shows it at once. Default: 400. */
  delay?: number;
  /** Keep it showing (true) or hidden (false), whatever the pointer does. Leave it out to let hover and focus decide. */
  open?: boolean;
  /** Extra classes on the tooltip itself. */
  className?: string;
}

export function Tooltip({ content, children, side = "top", delay = 400, open: forced, className }: TooltipProps) {
  const { open, placed, wrapRef, tipRef, id, show, hide, onPointerEnter, onPointerLeave } = useTip({ delay, side, forced });
  // Link the tooltip to the element it belongs to. This is done on the page
  // itself, so it also works when the element was drawn on the server.
  useEffect(() => {
    const el = wrapRef.current?.firstElementChild;
    if (!el) return;
    const ids = (el.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
    if (!ids.includes(id)) el.setAttribute("aria-describedby", [...ids, id].join(" "));
    return () => {
      const rest = (el.getAttribute("aria-describedby") ?? "").split(" ").filter((x) => x && x !== id);
      if (rest.length) el.setAttribute("aria-describedby", rest.join(" "));
      else el.removeAttribute("aria-describedby");
    };
  }, [id, wrapRef]);

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      // Show on keyboard focus, not when a mouse click focuses the button.
      onFocus={(e) => {
        if ((e.target as HTMLElement).matches(":focus-visible")) show(0);
      }}
      onBlur={() => hide(0)}
    >
      {children}
      <Bubble id={id} open={open} placed={placed} tipRef={tipRef} className={className}>
        {content}
      </Bubble>
    </span>
  );
}

export interface InfoTipProps {
  /** The note. Can be a sentence or two. */
  content: ReactNode;
  /** What screen readers call the button. Default: "More information". */
  label?: string;
  /** Show above or below. Flips if there isn't room. Default: "top". */
  side?: TooltipSide;
  /** Keep it showing (true) or hidden (false). Leave it out to let hover, focus and taps decide. */
  open?: boolean;
  /** Extra classes on the "?" button, for example to change its colour. */
  className?: string;
}

export function InfoTip({ content, label = "More information", side = "top", open: forced, className }: InfoTipProps) {
  const { open, pinned, setPinned, placed, wrapRef, tipRef, id, show, hide, onPointerEnter, onPointerLeave } =
    useTip({ delay: 200, side, forced });

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex align-middle"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        aria-expanded={open}
        data-part="icon"
        onFocus={() => show(0)}
        onBlur={() => hide(0)}
        onClick={() => {
          // A click or tap keeps it open until you click elsewhere or press Escape.
          if (pinned) hide(0);
          else {
            setPinned(true);
            show(0);
          }
        }}
        className={[
          "inline-flex size-5 cursor-help items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <svg aria-hidden="true" className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01" />
        </svg>
      </button>
      <Bubble id={id} open={open} placed={placed} tipRef={tipRef} wide>
        {content}
      </Bubble>
    </span>
  );
}
