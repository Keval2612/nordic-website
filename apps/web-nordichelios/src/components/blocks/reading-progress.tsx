"use client";

import { useEffect, useRef } from "react";

/*
 * Reading-progress bar (Proposed, step 5; departs from PRD 9.2 "no
 * scroll-tracking script on article pages"). A thin Navy bar fixed at the
 * top of the viewport that fills as the article is read. Decorative
 * (aria-hidden): the scroll position already tells assistive tech where
 * the reader is. It follows the scroll directly, so it is not an
 * animation and stays on under reduced motion. It writes one transform
 * per frame and never sends data anywhere.
 */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        const bar = barRef.current;
        if (!target || !bar) return;
        const rect = target.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
        bar.style.transform = `scaleX(${done})`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-4">
      <div
        ref={barRef}
        className="h-full origin-left bg-surface-deep"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
