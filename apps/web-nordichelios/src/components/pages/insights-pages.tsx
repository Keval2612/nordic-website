import type { Metadata } from "next";
import { ArticleCard } from "@/components/blocks/article-card";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { CtaBand } from "@/components/blocks/cta-band";
import { InBrief } from "@/components/blocks/in-brief";
import { ReadingProgress } from "@/components/blocks/reading-progress";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { Container, Section, Tag } from "@/components/ui";
import { ExternalIcon } from "@/components/ui/icons";
import { bodies, headingsOf, type BodyBlock } from "@/lib/content/insights-bodies";
import { insightsUi, postHref, posts, type PostMeta } from "@/lib/content/insights";
import { stories } from "@/lib/content/references";
import type { Locale } from "@/lib/i18n";
import { anchors, pages } from "@/lib/routes";

/*
 * Insights listing (PRD 6.7.2) and article page (6.7.3, wireframe 7.7).
 * Article pages: Paper ground, no hero. TOC from body H2s only: sticky
 * column from lg, a <details> block below lg. Finnish pages show the
 * Finnish title, standfirst and takeaways, and the English body under
 * "Suomenkielinen teksti tulossa" (6.7.1 rule 2). Cross-brand links: the
 * attribution link (with its SourceList entry) plus at most one related
 * reference (6.7.3).
 */

const cta: Record<Locale, { title: string; text: string; button: string }> = {
  en: {
    title: "Ready to build your team?",
    text: "Tell us which roles you need and when you want to start.",
    button: "Build your team",
  },
  fi: {
    title: "Valmis kokoamaan tiimisi?",
    text: "Kerro, mitä rooleja tarvitset ja milloin haluat aloittaa.",
    button: "Kokoa tiimisi",
  },
};

const suffix = (locale: Locale) => (locale === "fi" ? "prototyyppi" : "prototype");

export function insightsMetadata(locale: Locale): Metadata {
  const ui = insightsUi[locale];
  return {
    title: { absolute: `${ui.title} | Nordic Helios (${suffix(locale)})` },
    description: ui.intro,
    alternates: { languages: { en: pages.insights.en, fi: pages.insights.fi } },
  };
}

export function InsightsListing({ locale }: { locale: Locale }) {
  const ui = insightsUi[locale];
  const c = cta[locale];
  return (
    <>
      <Section ground="paper">
        <Container>
          <Breadcrumbs
            label={ui.breadcrumb}
            items={[{ label: ui.home, href: pages.home[locale] }, { label: ui.title }]}
          />
          <h1 className="text-ink-brand">{ui.title}</h1>
          <p className="mt-16 max-w-measure text-ink-secondary">{ui.intro}</p>
          <ul className="mt-48 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id} data-reveal="">
                <ArticleCard post={post} locale={locale} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand
        id="insights-cta"
        title={c.title}
        text={c.text}
        action={{ label: c.button, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}

export function articleMetadata(post: PostMeta, locale: Locale): Metadata {
  return {
    title: { absolute: `${post.title[locale]} | Nordic Helios (${suffix(locale)})` },
    description: post.standfirst[locale],
    alternates: { languages: { en: postHref(post, "en"), fi: postHref(post, "fi") } },
  };
}

function Block({ block }: { block: BodyBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="mt-48 text-ink-brand">
          {block.text}
        </h2>
      );
    case "p":
      return <p className="mt-16">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-16 grid list-disc gap-8 pl-24 marker:text-ink-brand">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      // Pull quote: Montserrat 500, Navy, 3px Spruce rule, with a source.
      return (
        <figure className="my-32 border-l-[3px] border-rule-accent pl-24">
          <blockquote className="font-display text-h3 font-medium text-ink-brand">
            <p>{block.text}</p>
          </blockquote>
          <figcaption className="mt-12 text-ui font-regular text-ink-meta">
            {block.source}
          </figcaption>
        </figure>
      );
  }
}

export function ArticlePage({ post, locale }: { post: PostMeta; locale: Locale }) {
  const ui = insightsUi[locale];
  const c = cta[locale];
  const body = bodies[post.id];
  const toc = headingsOf(body);
  const story = post.relatedStory ? stories.find((s) => s.id === post.relatedStory) : undefined;
  const bodyLang = locale === "fi" ? "en" : undefined;

  const tocList = (
    <ol className="grid gap-4">
      {toc.map((h, i) => (
        <li key={h.id} lang={bodyLang}>
          <a
            href={`#${h.id}`}
            className="flex min-h-control gap-8 rounded-control py-4 text-body text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
          >
            <span aria-hidden="true" className="text-ink-meta no-underline">
              {i + 1}.
            </span>
            <span className="min-w-0">{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <ReadingProgress targetId="article" />
      <article id="article">
        <Section ground="paper" className="pb-48 lg:pb-64">
          <Container>
            <Breadcrumbs
              label={ui.breadcrumb}
              items={[
                { label: ui.home, href: pages.home[locale] },
                { label: ui.title, href: pages.insights[locale] },
                { label: post.title[locale] },
              ]}
            />
            <div className="max-w-[calc(var(--space-96)*8+var(--space-48))]">
              <p>
                <Tag>{post.topic[locale]}</Tag>
              </p>
              <h1 className="mt-16 text-h2 text-ink-brand md:text-proof">{post.title[locale]}</h1>
              <p className="mt-16 font-sans text-h3 font-regular tracking-normal text-ink-secondary">
                {post.standfirst[locale]}
              </p>
              <p className="mt-16 text-ui font-regular text-ink-meta">
                {ui.byline} · <time>{ui.date}</time> · {post.readingTime[locale]}{" "}
                <span className="sr-only">[Demo]</span>
              </p>
              <p
                data-surface="light"
                className="mt-24 rounded-control bg-panel-attribution p-16 text-body text-ink"
              >
                {ui.adaptedFrom}{" "}
                <a
                  href={post.source.href}
                  className="rounded-control text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                >
                  <span lang="en">{post.source.title}</span>
                  {ui.inEnglish && ` ${ui.inEnglish}`}
                  <span className="sr-only"> {ui.opensSite}</span>
                  <ExternalIcon className="ml-4 inline size-16 align-[-0.15em]" />
                </a>
              </p>
            </div>

            <div className="mt-48 grid gap-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-48">
              {toc.length >= 3 && (
                <nav
                  aria-label={ui.toc}
                  className="hidden lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-24))] lg:block lg:self-start"
                >
                  <p className="mb-8 text-ui text-ink">{ui.toc}</p>
                  {tocList}
                </nav>
              )}
              <div className="min-w-0 lg:col-start-2">
                <InBrief title={ui.inBrief} points={post.takeaways[locale]} />
                {toc.length >= 3 && (
                  <details className="group mt-24 rounded-control border border-input/40 bg-surface lg:hidden">
                    <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-8 rounded-control px-16 text-ui text-ink [&::-webkit-details-marker]:hidden">
                      {ui.toc}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="size-16 transition-transform duration-(--motion-duration-fast) group-open:rotate-180"
                        style={{ strokeWidth: "var(--icon-stroke)" }}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <nav aria-label={ui.toc} className="px-16 pb-16">
                      {tocList}
                    </nav>
                  </details>
                )}

                {locale === "fi" && (
                  <p className="mt-32 rounded-control border border-dashed border-input p-16 text-ui text-ink">
                    {ui.fiNote} [FI review]
                  </p>
                )}

                <div lang={bodyLang} className="mt-16 max-w-measure text-body">
                  {body.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </div>

                <section aria-labelledby="sources-title" className="mt-48 max-w-measure">
                  <h2 id="sources-title" className="text-h3 text-ink-brand">
                    {ui.sources}
                  </h2>
                  <ol className="mt-12 grid list-decimal gap-8 pl-24 text-body">
                    <li>
                      <a
                        href={post.source.href}
                        lang="en"
                        className="rounded-control text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                      >
                        {post.source.title}
                        <span className="sr-only"> {ui.opensSite}</span>
                      </a>
                      <span className="text-ink-secondary">
                        , {ui.sourcePublisher}, {post.source.date}
                      </span>
                    </li>
                  </ol>
                </section>

                {/* AuthorCard: organisation author, no photo (D24) */}
                <section
                  aria-label={ui.author}
                  data-surface="light"
                  className="mt-48 flex max-w-measure gap-16 rounded-control border border-input/40 bg-surface p-24"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-48 shrink-0 place-items-center rounded-full bg-surface-deep font-display text-ui text-ink-on-deep"
                  >
                    NH
                  </span>
                  <div>
                    <p className="text-ui text-ink">{ui.author}</p>
                    <p className="mt-4 text-body text-ink-secondary">{ui.authorNote}</p>
                  </div>
                </section>
              </div>
            </div>
          </Container>
        </Section>
      </article>

      {story && (
        <Section
          ground="paper"
          aria-labelledby="related-title"
          className="border-t border-input/40"
        >
          <Container>
            <h2 id="related-title" className="text-ink-brand">
              {ui.relatedReference}
            </h2>
            <ul className="mt-24 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
              <li className="row-span-2 grid grid-rows-subgrid gap-y-12">
                <ReferenceCard story={story} locale={locale} />
              </li>
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand
        id="article-cta"
        title={c.title}
        text={c.text}
        action={{ label: c.button, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}
