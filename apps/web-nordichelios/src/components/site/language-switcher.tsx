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
 * The mobile drawer uses inline names. The desktop disclosure shows a list
 * with a selected state for the current language.
 */
export function LanguageSwitcher({
  locale,
  variant = "codes",
  tone = "light",
  onNavigate,
  className,
}: {
  locale: Locale;
  variant?: "codes" | "names" | "dropdown";
  tone?: "light" | "dark";
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  const dropdown = variant === "dropdown";
  return (
    <ul className={cx(dropdown ? "grid gap-4" : "flex items-center", className)}>
      {locales.map((target, i) => {
        const copy = languageCopy[target];
        const visible = variant === "codes" ? copy.code : copy.name;
        const hidden = variant === "codes" ? ` ${copy.hidden}` : `, ${copy.hidden.split(", ")[1]}`;
        const current = target === locale;
        return (
          <li key={target} className={dropdown ? undefined : "flex items-center"}>
            {!dropdown && i > 0 && (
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
                "inline-flex min-h-control min-w-control items-center rounded-control px-8 text-ui",
                dropdown
                  ? "w-full justify-between gap-12 transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-subtle aria-[current=true]:bg-surface-cool"
                  : "justify-center decoration-2 underline-offset-[0.35em] hover:underline aria-[current=true]:underline",
                tone === "dark" ? "text-ink-on-deep" : "text-ink",
              )}
            >
              {visible}
              <span className="sr-only">{hidden}</span>
              {dropdown && current && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                  className="size-16 shrink-0 text-ink-brand"
                  style={{ strokeWidth: "var(--icon-stroke)" }}
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              )}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
