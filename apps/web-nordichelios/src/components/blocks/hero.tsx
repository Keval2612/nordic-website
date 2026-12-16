import type { ReactNode } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";

/*
 * Hero (PRD 6.2.1, wireframe 7.2), a brand-owned signature section.
 *
 * - Navy band. The header sits over it, transparent (Proposed, see
 *   site-header.tsx), so the band starts under the header.
 * - The sun as light (PRD 4.6.2; inspiration board move 3; Valtech orb):
 *   a soft red-to-amber CSS glow that rises once on load (Proposed
 *   motion). CSS only, so the H1 (the LCP element) never waits for it.
 * - Aurora light lines (Proposed; Nitor glow-line hero): three thin SVG
 *   strokes drawn once on load. Decoration only, Aurora on Navy only.
 * - No photo. PRD 6.2.1 allows an optional team photo; none exists yet
 *   [Verify: photography], so the right side stays light, not stock.
 * - One promise (H1), one red button, one outline button.
 * Under reduced motion every animation has zero duration.
 */

export function SunGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute aspect-square rounded-full", className)}
      style={{
        // Amber core, red ring, fading to Navy. Screen blending keeps the
        // warm colours from turning muddy over Navy.
        background:
          "radial-gradient(circle at center, color-mix(in srgb, var(--color-decor-sun-halo) 70%, transparent) 0%, color-mix(in srgb, var(--color-decor-sun-core) 55%, transparent) 26%, color-mix(in srgb, var(--color-decor-sun-core) 18%, transparent) 46%, transparent 68%)",
        mixBlendMode: "screen",
      }}
    />
  );
}

export function AuroraLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 600"
      preserveAspectRatio="none"
      fill="none"
      className={cx("hero-lines pointer-events-none absolute inset-0 size-full", className)}
    >
      {[
        "M-20 470 C 260 400, 520 520, 820 420 S 1180 300, 1240 330",
        "M-20 520 C 300 470, 560 560, 860 470 S 1160 380, 1240 400",
        "M-20 560 C 340 530, 600 590, 900 520 S 1160 450, 1240 470",
      ].map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          stroke="var(--color-decor-aurora)"
          strokeOpacity={0.7 - i * 0.2}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

type HeroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Content under the hero text on the same Navy band, for example the proof strip. */
  children?: ReactNode;
  /** Sets the band under a transparent header (home only). */
  underHeader?: boolean;
};

export function Hero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  children,
  underHeader = false,
}: HeroProps) {
  return (
    <section
      data-ground="navy"
      className={cx(
        "relative isolate overflow-hidden bg-surface-deep text-ink-on-deep",
        underHeader
          ? "-mt-(--site-header-height) pt-[calc(var(--site-header-height)+var(--space-64))] lg:pt-[calc(var(--site-header-height)+var(--space-96))]"
          : "pt-64 lg:pt-96",
      )}
    >
      <SunGlow className="hero-sun top-[45%] -right-[45%] -z-10 w-[130vw] sm:top-[10%] sm:-right-[20%] sm:w-[85vw] lg:-top-[10%] lg:-right-[8%] lg:w-[60vw] lg:max-w-[calc(var(--space-96)*9)]" />
      <AuroraLines className="-z-10" />
      <div className={containerClass}>
        <div className="max-w-[calc(var(--space-96)*7)] pb-64 lg:pb-96">
          {eyebrow && <p className="mb-16 text-ui text-ink-secondary-on-deep">{eyebrow}</p>}
          <h1 className="text-ink-on-deep">{title}</h1>
          <p className="mt-24 max-w-measure text-body text-ink-secondary-on-deep">{lead}</p>
          <div className="mt-32 flex flex-col gap-12 min-[30rem]:flex-row min-[30rem]:flex-wrap">
            <Button href={primary.href} tone="dark" arrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} tone="dark" variant="secondary">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
