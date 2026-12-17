import Image from "next/image";
import NextLink from "next/link";
import { cx } from "@/components/ui/cx";
import { frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Nordic Helios logo. Dark text for light grounds ("light" tone), white text
 * for Navy or Spruce grounds ("dark" tone). Source art is 206 x 54.
 * Accessible name "Nordic Helios, home" / "Nordic Helios, etusivu": it
 * starts with the visible text (WCAG 2.5.3).
 */
const LOGO_WIDTH = 160;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * 54) / 206);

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
    <Image
      src={tone === "dark" ? "/brand/nordic-helios-logo-white.png" : "/brand/nordic-helios-logo.png"}
      alt="Nordic Helios"
      width={LOGO_WIDTH}
      height={LOGO_HEIGHT}
      priority
      className="h-auto max-w-none shrink-0"
    />
  );
  const classes = cx("inline-flex min-h-control min-w-max items-center rounded-control", className);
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
