import { useId, type ReactNode } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import styles from "./hero.module.css";

/** Helios daylight treatment used in the reference covers. */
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

function MidnightSun() {
  const id = useId();
  const sky = `${id}-sky`;
  const sunlight = `${id}-sunlight`;
  const engraving = `${id}-engraving`;
  const water = `${id}-water`;

  return (
    <div className="aspect-[3/2] overflow-hidden rounded-panel bg-surface-cool sm:aspect-[4/3] lg:self-center">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 640 480"
        preserveAspectRatio="xMidYMid slice"
        className="block size-full"
      >
        <defs>
          <linearGradient id={sky} x2="0" y2="1">
            <stop stopColor="var(--color-bg-section-cool)" />
            <stop offset=".72" stopColor="var(--color-bg-page)" />
            <stop offset="1" stopColor="var(--color-bg-section-warm)" />
          </linearGradient>
          <linearGradient id={sunlight} x1=".2" y1="0" x2=".75" y2="1">
            <stop stopColor="var(--color-decor-sun-halo)" />
            <stop
              offset=".5"
              stopColor="color-mix(in srgb, var(--color-decor-sun-halo) 58%, var(--color-decor-sun-core))"
            />
            <stop offset="1" stopColor="var(--color-decor-sun-core)" />
          </linearGradient>
          <pattern id={engraving} width="6" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 .5h6" stroke="var(--color-bg-page)" strokeOpacity=".2" />
          </pattern>
          <linearGradient id={water} x2="0" y2="1">
            <stop stopColor="var(--color-bg-section-cool)" />
            <stop
              offset="1"
              stopColor="color-mix(in srgb, var(--color-bg-section-cool), var(--color-text-secondary) 24%)"
            />
          </linearGradient>
        </defs>

        <path d="M0 0h640v480H0z" fill={`url(#${sky})`} />
        <g className={styles.sun}>
          <circle cx="334" cy="217" r="145" fill={`url(#${sunlight})`} />
          <circle cx="334" cy="217" r="145" fill={`url(#${engraving})`} />
        </g>
        <path d="M0 308h640v172H0z" fill={`url(#${water})`} />
        <g fill="none" stroke="var(--color-text-secondary)">
          <path d="M0 308h640" strokeOpacity=".45" />
          <path d="M0 323h640M0 345h640M0 377h640M0 422h640" strokeOpacity=".22" />
        </g>
        <g fill="none" stroke="var(--color-decor-sun-core)" strokeLinecap="round">
          <path d="M219 318h232" strokeOpacity=".33" />
          <path d="M246 336h178" strokeOpacity=".24" />
          <path d="M272 362h122" strokeOpacity=".16" />
          <path d="M299 399h68" strokeOpacity=".13" />
        </g>
      </svg>
    </div>
  );
}

type HeroProps = {
  title: ReactNode;
  lead: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Content in the Navy band below the hero, for example the proof strip. */
  children?: ReactNode;
  /** Extends the hero surface behind the floating header (home only). */
  underHeader?: boolean;
};

export function Hero({
  title,
  lead,
  primary,
  secondary,
  children,
  underHeader = false,
}: HeroProps) {
  return (
    <section
      data-ground="paper"
      className={cx(
        "relative bg-surface-page text-ink",
        underHeader
          ? "-mt-(--site-header-height) pt-[calc(var(--site-header-height)+var(--space-32))] lg:pt-[calc(var(--site-header-height)+var(--space-64))]"
          : "pt-32 lg:pt-64",
      )}
    >
      <div className={containerClass}>
        <div className="grid gap-32 pb-48 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-48 lg:pb-64">
          <div className="min-w-0 self-center">
            <h1 className="max-w-[21ch] text-[clamp(2rem,4.3vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink-brand">
              {title}
            </h1>
            <p className="mt-16 max-w-[58ch] text-body text-pretty text-ink-secondary lg:mt-24">
              {lead}
            </p>
            <div className="mt-24 flex flex-wrap gap-12 lg:mt-32">
              <Button href={primary.href} arrow>
                {primary.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="secondary">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
          <MidnightSun />
        </div>
      </div>
      {children && (
        <div data-ground="navy" className="bg-surface-deep text-ink-on-deep">
          <div className={containerClass}>{children}</div>
        </div>
      )}
    </section>
  );
}
