import NextLink from "next/link";
import { cx } from "@/components/ui/cx";

/*
 * Proof strip (PRD 6.2.2, shared OutcomeMetrics block), on Navy under the
 * hero. Two columns on compact displays, four on wide displays.
 *
 * Count-up (Proposed, Futurice four linked outcome metrics; departs from
 * PRD 6.2.3 "no count-up"): an item with a numeric `countTo` counts up
 * once when it enters the viewport. The animated number is aria-hidden;
 * screen readers get the final figure. Placeholder figures ("XX+") have
 * no number, so in the prototype every figure is static (PRD 2.4).
 *
 * Exactly one figure may use the amber highlight (the page's single
 * amber use, color.text.highlightOnDeep).
 */

export type ProofItem = {
  /** Figure as shown, for example "XX+" [Demo]. */
  figure: string;
  /** A real number to count up to. Leave out for placeholders. */
  countTo?: number;
  /** Text after the counted number, for example "+" or " weeks". */
  suffix?: string;
  label: string;
  highlight?: boolean;
  link?: { href: string; label: string };
};

export function ProofStrip({
  title,
  items,
  lang,
}: {
  /** Visually hidden H2. */
  title: string;
  items: ProofItem[];
  lang?: string;
}) {
  return (
    <div lang={lang} className="border-t border-ink-secondary-on-deep/30">
      <h2 className="sr-only">{title}</h2>
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const figure =
            item.countTo !== undefined ? (
              <>
                <span aria-hidden="true">
                  <span data-countup={item.countTo}>{item.countTo}</span>
                  {item.suffix}
                </span>
                <span className="sr-only">{item.figure}</span>
              </>
            ) : (
              item.figure
            );
          return (
            <li
              key={item.label}
              className="grid min-w-0 content-start gap-4 border-ink-secondary-on-deep/30 py-16 max-lg:odd:pr-16 max-lg:even:border-l max-lg:even:pl-16 max-lg:nth-[n+3]:border-t lg:py-24 lg:not-first:border-l lg:not-first:pl-24 lg:not-last:pr-24"
            >
              <span
                className={cx(
                  "leading-tight font-display text-[clamp(1.375rem,2.7vw,2.25rem)] font-semibold break-words tabular-nums",
                  item.highlight ? "text-ink-highlight-on-deep" : "text-ink-on-deep",
                )}
              >
                {figure}
              </span>
              <span className="text-ui font-regular text-ink-secondary-on-deep">
                {item.label}
                {item.link && (
                  <>
                    {" "}
                    <NextLink
                      href={item.link.href}
                      data-surface="dark"
                      className="rounded-control text-link-on-deep underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                    >
                      {/* Link text names the figure (PRD 6.2.5). */}
                      <span className="sr-only">
                        {item.figure} {item.label},{" "}
                      </span>
                      {item.link.label}
                    </NextLink>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
