import NextLink from "next/link";
import { useId } from "react";
import { Tag, TextLink } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { ArrowRightIcon, ExternalIcon } from "@/components/ui/icons";
import { referenceUi, storyHref, type Story } from "@/lib/content/references";
import type { Locale } from "@/lib/i18n";
import { SunGlow } from "./hero";

/*
 * Reference card (PRD 6.3.3, CaseStudyCard "reference" mode), with step 5
 * patterns (Proposed):
 * - The outcome leads the title (Twoday) and the metric sits on the card
 *   (Solita, results first).
 * - Hover lifts the card with a soft shadow, the graphic zooms slightly and
 *   the arrow slides. Departs from PRD 6.3.4 (border to 2px Navy, no
 *   movement).
 * - An abstract sun-light graphic on Navy at the top. Departs from PRD
 *   6.3.3 "Image: none at launch". It is decoration (aria-hidden), not a
 *   photo, so it adds no consent risk and almost no payload.
 *
 * Structure (6.3.7): an <article> with an H3, inside an <li>. One link
 * covers the card (.card-link). The related-article link sits below the
 * card surface, as a separate tab stop.
 */

const glowPosition = [
  "-right-[30%] -bottom-[120%] w-[90%]",
  "-left-[20%] -bottom-[140%] w-[100%]",
  "right-[10%] -bottom-[160%] w-[80%]",
];

function CardGraphic({ variant }: { variant: Story["graphic"] }) {
  return (
    <div
      aria-hidden="true"
      data-demo="abstract graphic"
      className="relative h-[calc(var(--space-96)+var(--space-24))] overflow-hidden rounded-t-control bg-surface-deep"
    >
      <div className="absolute inset-0 transition-transform duration-(--motion-duration-slow) ease-(--motion-ease-out) group-hover:scale-[1.05]">
        <SunGlow className={glowPosition[variant]} />
        <svg
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-0 size-full"
        >
          <path
            d={
              variant === 1
                ? "M-10 70 C 120 40, 240 110, 410 60"
                : variant === 2
                  ? "M-10 95 C 140 60, 260 100, 410 50"
                  : "M-10 85 C 100 100, 260 40, 410 75"
            }
            stroke="var(--color-decor-aurora)"
            strokeOpacity={0.8}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

export function ReferenceCard({
  story,
  locale,
  related,
  headingLevel = "h3",
}: {
  story: Story;
  locale: Locale;
  related?: { href: string; title: string };
  headingLevel?: "h2" | "h3";
}) {
  const ui = referenceUi[locale];
  const titleId = useId();
  const Heading = headingLevel;
  return (
    // display: contents, so the card and the related link sit in the
    // parent <li> subgrid and align across a row.
    <div className="contents">
      <article
        data-surface="light"
        className={cx(
          "card group relative flex flex-col rounded-control border border-input/40 bg-surface text-ink",
          "transition-[translate,box-shadow] duration-(--motion-duration-base) ease-(--motion-ease-out) hover:-translate-y-4 hover:shadow-lift has-[.card-link:focus-visible]:-translate-y-4",
        )}
      >
        <CardGraphic variant={story.graphic} />
        <div className="flex flex-1 flex-col gap-12 p-24">
          <p>
            <Tag>{story.industry[locale]}</Tag>
          </p>
          <p className="text-ui text-ink">{story.client[locale]}</p>
          <Heading id={titleId} className="text-h3 wrap-break-word text-ink">
            {story.title[locale]}
          </Heading>
          <p className="text-body text-ink-secondary">{story.challenge[locale]}</p>

          {story.outcome.kind === "metric" ? (
            <p className="flex flex-wrap items-baseline gap-x-8">
              <span className="font-display text-proof text-ink-brand">{story.outcome.figure}</span>
              <span className="text-body text-ink">{story.outcome.label[locale]}</span>
              <span className="text-ui font-regular text-ink-meta">[Demo]</span>
            </p>
          ) : (
            <p className="text-body text-ink">
              <span className="font-semibold text-ink-brand">{ui.outcome}: </span>
              {story.outcome.text[locale]}
            </p>
          )}

          <ul aria-label={ui.techLabel} className="flex flex-wrap gap-8">
            {story.tech.map((t, i) => (
              <li
                key={i}
                className="rounded-tag border border-input px-8 py-4 text-ui font-regular text-ink-meta"
              >
                {t}
              </li>
            ))}
          </ul>

          <p className="text-ui font-regular text-ink-meta">
            {ui.disclosure} · {ui.attribution}
          </p>

          <p className="mt-auto pt-12">
            <NextLink
              href={storyHref}
              aria-describedby={titleId}
              className="card-link inline-flex max-w-full items-center gap-8 rounded-control text-button wrap-break-word text-link underline decoration-1 underline-offset-[0.15em] group-hover:decoration-2"
            >
              <span className="min-w-0">
                {ui.linkLabel}
                <span className="sr-only"> {ui.linkHidden}</span>
              </span>
              <ExternalIcon className="size-16 shrink-0" />
              <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover:translate-x-4" />
            </NextLink>
          </p>
        </div>
      </article>
      {related && (
        <p className="px-4 text-body">
          <span className="text-ink-secondary">{ui.relatedArticle} </span>
          <TextLink href={related.href}>{related.title}</TextLink>
        </p>
      )}
    </div>
  );
}
