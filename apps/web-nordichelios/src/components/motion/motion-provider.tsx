"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { motionReduced } from "./motion";

/*
 * One observer for the whole page (Proposed, step 5):
 *
 * - [data-reveal]: fades up once when it enters the viewport. Only elements
 *   that start below the fold are hidden first, so nothing above the fold
 *   (and never the hero H1, the LCP element) waits for script. Without
 *   script, or with reduced motion, everything is simply visible.
 * - [data-countup]: counts a numeric figure up once when visible (Futurice
 *   pattern; departs from PRD 6.2.3). Placeholder figures such as "XX+"
 *   have no number and stay static. The animated text is aria-hidden; the
 *   final figure is in visually hidden text next to it.
 */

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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.dataset.reveal === "pending") el.dataset.reveal = "done";
          if (el.dataset.countup !== undefined && el.dataset.counted !== "true") {
            el.dataset.counted = "true";
            countUp(el);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    const fold = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.dataset.reveal === "done") return;
      if (el.getBoundingClientRect().top > fold) {
        el.dataset.reveal = "pending";
        observer.observe(el);
      } else {
        el.dataset.reveal = "done";
      }
    });
    document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
      if (el.dataset.counted !== "true") observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
