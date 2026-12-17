"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { motionReduced } from "./motion";

/*
 * Shared viewport reveals and count-ups (Proposed, step 5):
 *
 * - [data-reveal]: fades up once when it enters the viewport. Only elements
 *   that start below the fold are hidden first, so nothing above the fold
 *   (and never the hero H1, the LCP element) waits for script. Without
 *   script, or with reduced motion, everything is simply visible.
 *   The footer wordmark uses a longer fade and rise, and "line" draws
 *   from left to right.
 * - [data-countup]: counts a numeric figure up once when visible (Futurice
 *   pattern; departs from PRD 6.2.3). Placeholder figures such as "XX+"
 *   have no number and stay static. The animated text is aria-hidden; the
 *   final figure is in visually hidden text next to it.
 *
 * Hydration: this provider lives in the root layout, so its effect runs
 * before streamed page content has hydrated. It must never change
 * attributes that React rendered. Hiding and revealing therefore use the
 * Web Animations API (element.animate), which leaves the DOM attributes
 * untouched, and progress is kept in WeakSets, not data attributes.
 */

type Variant = "fade" | "wordmark" | "line";

/** Elements already revealed or shown, kept across client navigations. */
const seen = new WeakSet<HTMLElement>();
const counted = new WeakSet<HTMLElement>();
/** The animations holding a below-the-fold element in its hidden state. */
const holds = new WeakMap<HTMLElement, Animation[]>();

function variantOf(el: HTMLElement): Variant {
  const v = el.dataset.revealVariant;
  return v === "wordmark" || v === "line" ? v : "fade";
}

/** Token values, read from CSS so motion stays token-driven. */
function tokens(el: HTMLElement) {
  const cs = getComputedStyle(el);
  const raw = cs.getPropertyValue("--motion-duration-slow").trim();
  const ms = raw.endsWith("ms") ? parseFloat(raw) : parseFloat(raw) * 1000;
  return {
    duration: Number.isFinite(ms) ? ms : 0,
    easing: cs.getPropertyValue("--motion-ease-out").trim() || "ease-out",
    distance: cs.getPropertyValue("--motion-reveal-distance").trim() || "0px",
  };
}

/** Targets, hidden and shown keyframes, and duration factor per variant. */
function frames(el: HTMLElement, distance: string) {
  const variant = variantOf(el);
  if (variant === "line") {
    return { targets: [el], hidden: { scale: "0 1" }, shown: { scale: "1 1" }, factor: 3 };
  }
  return {
    targets: [el],
    hidden: { opacity: 0, translate: `0 ${distance}` },
    shown: { opacity: 1, translate: "0 0" },
    factor: variant === "wordmark" ? 1.5 : 1,
  };
}

function hide(el: HTMLElement) {
  const { distance } = tokens(el);
  const { targets, hidden } = frames(el, distance);
  holds.set(
    el,
    targets.map((t) => t.animate([hidden, hidden], { duration: 1, fill: "forwards" })),
  );
}

function reveal(el: HTMLElement) {
  seen.add(el);
  const hold = holds.get(el);
  if (!hold) return;
  holds.delete(el);
  const { duration, easing, distance } = tokens(el);
  const { targets, hidden, shown, factor } = frames(el, distance);
  hold.forEach((a) => a.cancel());
  targets.forEach((t) => t.animate([hidden, shown], { duration: duration * factor, easing }));
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.countup);
  if (!Number.isFinite(target)) return;
  const duration = 1200;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${Math.round(target * eased)}`;
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
}

export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (motionReduced() || !("IntersectionObserver" in window)) return;

    const onIntersect: IntersectionObserverCallback = (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        if (el.dataset.reveal !== undefined) reveal(el);
        if (el.dataset.countup !== undefined && !counted.has(el)) {
          counted.add(el);
          countUp(el);
        }
      }
    };
    const observer = new IntersectionObserver(onIntersect, {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.1,
    });
    // The footer wordmark can sit against the bottom edge of the viewport.
    const wordmarkObserver = new IntersectionObserver(onIntersect);

    const fold = window.innerHeight;
    const pending: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (seen.has(el) || holds.has(el)) return;
      if (el.getBoundingClientRect().top > fold) {
        hide(el);
        pending.push(el);
        if (el.dataset.revealVariant === "wordmark") wordmarkObserver.observe(el);
        else observer.observe(el);
      } else {
        seen.add(el);
      }
    });
    document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
      if (!counted.has(el)) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      wordmarkObserver.disconnect();
      // Never leave an element hidden when this effect is torn down.
      for (const el of pending) {
        holds.get(el)?.forEach((a) => a.cancel());
        holds.delete(el);
      }
    };
  }, [pathname]);

  return null;
}
