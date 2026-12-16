import NextLink from "next/link";
import { Tag } from "@/components/ui";
import { insightsUi, postHref, type PostMeta } from "@/lib/content/insights";
import type { Locale } from "@/lib/i18n";

/*
 * Article card (PRD 6.7.2). Topic tag, title, standfirst, date and reading
 * time. No image. The whole card is clickable through the title link (one
 * tab stop). Hover lifts the card (Proposed, PRD 11.1 P-S7).
 */
export function ArticleCard({
  post,
  locale,
  headingLevel = "h3",
}: {
  post: PostMeta;
  locale: Locale;
  headingLevel?: "h2" | "h3";
}) {
  const ui = insightsUi[locale];
  const Heading = headingLevel;
  return (
    <article
      data-surface="light"
      className="card group relative flex h-full flex-col gap-12 rounded-control border border-input/40 bg-surface p-24 text-ink transition-[translate,box-shadow] duration-(--motion-duration-base) ease-(--motion-ease-out) hover:-translate-y-4 hover:shadow-lift has-[.card-link:focus-visible]:-translate-y-4"
    >
      <p>
        <Tag>{post.topic[locale]}</Tag>
      </p>
      <Heading className="text-h3 wrap-break-word text-ink">
        <NextLink
          href={postHref(post, locale)}
          className="card-link rounded-control decoration-1 underline-offset-[0.15em] group-hover:underline"
        >
          {post.title[locale]}
        </NextLink>
      </Heading>
      <p className="line-clamp-3 text-body text-ink-secondary">{post.standfirst[locale]}</p>
      <p className="mt-auto pt-8 text-ui font-regular text-ink-meta">
        {ui.date} · {post.readingTime[locale]} <span className="sr-only">[Demo]</span>
      </p>
    </article>
  );
}
