"use client";

import { useEffect, useState } from "react";
import { cx } from "@/components/ui/cx";
import { MOTION_STORAGE_KEY } from "./motion";

/*
 * "Reduce motion" toggle (Proposed, step 5; Nitor pattern). A toggle
 * button (aria-pressed). It sets data-motion="reduce" on <html>, which sets
 * every motion token to 0 (tokens.css). When the system already asks for
 * reduced motion, the toggle shows as on and cannot turn motion back on.
 */
export function MotionToggle({ label, className }: { label: string; className?: string }) {
  const [reduced, setReduced] = useState(false);
  const [system, setSystem] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setSystem(query.matches);
      setReduced(query.matches || document.documentElement.dataset.motion === "reduce");
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  function toggle() {
    if (system) return;
    const next = !reduced;
    setReduced(next);
    if (next) document.documentElement.dataset.motion = "reduce";
    else delete document.documentElement.dataset.motion;
    try {
      if (next) localStorage.setItem(MOTION_STORAGE_KEY, "reduce");
      else localStorage.removeItem(MOTION_STORAGE_KEY);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
  }

  return (
    <button
      type="button"
      aria-pressed={reduced}
      aria-disabled={system || undefined}
      onClick={toggle}
      data-surface="dark"
      className={cx(
        "group inline-flex min-h-control items-center gap-12 rounded-control text-left text-body text-link-on-deep",
        className,
      )}
    >
      {/* Switch track, decorative: the state is in aria-pressed. */}
      <span
        aria-hidden="true"
        className="relative inline-block h-24 w-48 shrink-0 rounded-control border border-action-secondary-on-deep transition-colors duration-(--motion-duration-fast) group-aria-pressed:bg-surface-page"
      >
        <span className="absolute top-4 left-4 size-16 rounded-tag bg-surface-page transition-[translate] duration-(--motion-duration-fast) ease-(--motion-ease-out) group-aria-pressed:translate-x-24 group-aria-pressed:bg-surface-deep" />
      </span>
      <span className="underline decoration-1 underline-offset-[0.15em]">{label}</span>
    </button>
  );
}
