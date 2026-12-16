import NextLink from "next/link";
import { cx } from "@/components/ui/cx";
import { frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Sun mark. [Demo] A simple placeholder until the vector original exists
 * (PRD 4.5). One colour, in currentColor: Navy on light grounds, Paper on
 * Navy (the brand kit's one-colour and white versions).
 */
export function SunMark({ className }: { className?: string }) {
  const rays = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      data-demo="sun-mark"
      className={cx("shrink-0", className)}
    >
      <circle cx="16" cy="16" r="7" fill="currentColor" />
      <g stroke="currentColor" strokeLinecap="round" style={{ strokeWidth: "var(--icon-stroke)" }}>
        {rays.map((deg) => (
          <line key={deg} x1="16" y1="3" x2="16" y2="6.5" transform={`rotate(${deg} 16 16)`} />
        ))}
      </g>
    </svg>
  );
}

/*
 * Lockup (PRD 4.5, Proposed interim): sun mark, then "Nordic" in Inter 600
 * before the Helios wordmark. [Verify: artwork from group brand lead.]
 * Accessible name "Nordic Helios, home" / "Nordic Helios, etusivu": it
 * starts with the visible text (WCAG 2.5.3).
 */
export function Logo({
  locale,
  tone = "light",
  asLink = true,
  onNavigate,
  className,
}: {
  locale: Locale;
  tone?: "light" | "dark";
  asLink?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const content = (
    <>
      <SunMark className="size-32" />
      <span className="text-button whitespace-nowrap">
        <span className="font-sans font-semibold">Nordic</span>{" "}
        <span className="font-display font-semibold tracking-tight">Helios</span>
      </span>
    </>
  );
  const classes = cx(
    "inline-flex min-h-control min-w-max items-center gap-8 rounded-control",
    tone === "dark" ? "text-ink-on-deep" : "text-ink-brand",
    className,
  );
  if (!asLink) {
    return <span className={classes}>{content}</span>;
  }
  return (
    <NextLink href={pages.home[locale]} onClick={onNavigate} className={classes}>
      {content}
      <span className="sr-only">, {frameCopy[locale].logoHome}</span>
    </NextLink>
  );
}
