"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/ui/cx";
import { languageCopy } from "@/lib/copy";
import { locales, type Locale } from "@/lib/i18n";
import { alternateHref } from "@/lib/routes";

/*
 * Language switcher (PRD 6.6.1). Each item links to the same page in its
 * language, or the nearest parent that exists. The visible text starts the
 * accessible name (WCAG 2.5.3); a visually hidden phrase in that language
 * follows it. The current language carries aria-current="true". No flags.
 *
 * variant "codes": EN | FI (header, footer). "names": English | Suomi
 * (mobile drawer).
 */
export function LanguageSwitcher({
  locale,
  variant = "codes",
  tone = "light",
  onNavigate,
  className,
}: {
  locale: Locale;
  variant?: "codes" | "names";
  tone?: "light" | "dark";
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  return (
    <ul className={cx("flex items-center", className)}>
      {locales.map((target, i) => {
        const copy = languageCopy[target];
        const visible = variant === "codes" ? copy.code : copy.name;
        const hidden = variant === "codes" ? ` ${copy.hidden}` : `, ${copy.hidden.split(", ")[1]}`;
        const current = target === locale;
        return (
          <li key={target} className="flex items-center">
            {i > 0 && (
              <span aria-hidden="true" className="px-4">
                |
              </span>
            )}
            <NextLink
              href={alternateHref(pathname, target)}
              lang={target}
              hrefLang={target}
              aria-current={current ? "true" : undefined}
              onClick={onNavigate}
              data-surface={tone}
              className={cx(
                "inline-flex min-h-control min-w-control items-center justify-center rounded-control px-8 text-ui decoration-2 underline-offset-[0.35em] hover:underline aria-[current=true]:underline",
                tone === "dark" ? "text-ink-on-deep" : "text-ink",
              )}
            >
              {visible}
              <span className="sr-only">{hidden}</span>
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
