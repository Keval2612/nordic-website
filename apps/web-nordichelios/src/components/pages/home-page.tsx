import type { Metadata } from "next";
import { ArticleCard } from "@/components/blocks/article-card";
import { Hero } from "@/components/blocks/hero";
import { ProofStrip } from "@/components/blocks/proof-strip";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Button, Card, Container, Section } from "@/components/ui";
import { homeCopy } from "@/lib/content/home";
import { postById, postHref, posts } from "@/lib/content/insights";
import { homeStoryIds, stories } from "@/lib/content/references";
import { teamBuilderStrings } from "@/lib/content/team-builder";
import type { Locale } from "@/lib/i18n";
import { anchorId, anchors, pages } from "@/lib/routes";

/*
 * Home page (PRD 7.6 order; copy file section 2), EN and FI.
 *   Hero and proof strip (Navy) > What do you need? (Paper) > Tech
 *   consulting (Paper) > How the hybrid model works (Paper) > References
 *   (Birch) > Insights (Paper) > Team-builder band (Spruce) > FAQ (Paper)
 *   > Closing CTA (Paper).
 * Industries (7.6 item 5) is left out: no industry list exists [Verify
 * list with sales]. Adjacent Paper sections are split by a 1px divider.
 */

export function homeMetadata(locale: Locale): Metadata {
  const c = homeCopy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${locale === "fi" ? "prototyyppi" : "prototype"})` },
    description: c.metaDescription,
    alternates: { languages: { en: pages.home.en, fi: pages.home.fi } },
  };
}

const divider = "border-t border-input/40";

export function HomePage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const tb = teamBuilderStrings[locale];
  const homeStories = homeStoryIds.map((id) => stories.find((s) => s.id === id)!);
  const ids = {
    teams: anchorId("teams", locale),
    consulting: anchorId("consulting", locale),
    how: anchorId("howWeWork", locale),
    build: anchorId("buildTeam", locale),
  };

  return (
    <>
      <Hero
        underHeader
        eyebrow={c.eyebrow}
        title={c.h1}
        lead={<span lang={c.answerLang}>{c.answer}</span>}
        primary={{ label: c.primary, href: anchors.buildTeam[locale] }}
        secondary={{ label: c.secondary, href: pages.contact[locale] }}
      >
        <ProofStrip title={c.proofTitle} items={c.proof} />
      </Hero>

      {/* Two intents (delivery plan, Website 1) */}
      <Section ground="paper" id={ids.teams} aria-labelledby={`${ids.teams}-title`}>
        <Container>
          <h2 id={`${ids.teams}-title`} data-reveal="" className="text-ink-brand">
            {c.intentsTitle}
          </h2>
          <ul className="mt-32 grid gap-24 md:grid-cols-2">
            <li data-reveal="">
              <Card
                title={c.teamCard.title}
                link={{ href: anchors.buildTeam[locale], label: c.teamCard.link }}
                className="border border-input/40"
              >
                {c.teamCard.text}
              </Card>
            </li>
            <li data-reveal="">
              <Card
                title={c.consultingCard.title}
                link={{ href: anchors.consulting[locale], label: c.consultingCard.link }}
                className="border border-input/40"
              >
                {c.consultingCard.text}
              </Card>
            </li>
          </ul>
          {/* AI-assisted engineering and data strip (7.6 item 3) [Copy] */}
          <div
            data-reveal=""
            className="mt-32 flex flex-col gap-8 border-l-[3px] border-rule-accent py-4 pl-16 md:flex-row md:items-baseline md:gap-16"
          >
            <p className="text-ui text-ink">{c.aiStrip.title}</p>
            <p className="text-body text-ink-secondary">{c.aiStrip.text}</p>
          </div>
        </Container>
      </Section>

      <Section
        ground="paper"
        id={ids.consulting}
        aria-labelledby={`${ids.consulting}-title`}
        className={divider}
      >
        <Container>
          <div data-reveal="" className="max-w-measure">
            <h2 id={`${ids.consulting}-title`} className="text-ink-brand">
              {c.consultingTitle}
            </h2>
            <p className="mt-16 text-ink-secondary">{c.consultingIntro}</p>
          </div>
          <div className="mt-32 grid gap-32 md:grid-cols-2">
            {c.consultingGroups.map((g) => (
              <div key={g.title} data-reveal="">
                <h3 className="text-ink-brand">{g.title}</h3>
                <ul className="mt-16 grid gap-8">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-12 text-body">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-[2px] w-16 shrink-0 bg-rule-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section ground="paper" id={ids.how} aria-labelledby={`${ids.how}-title`} className={divider}>
        <Container>
          <div data-reveal="" className="max-w-measure">
            <h2 id={`${ids.how}-title`} className="text-ink-brand">
              {c.howTitle}
            </h2>
            <p className="mt-16 text-ink-secondary">{c.howIntro}</p>
          </div>
          <ol className="mt-48 grid gap-32 md:grid-cols-3">
            {c.howSteps.map((s, i) => (
              <li key={s.title} data-reveal="" className="border-t-2 border-action-secondary pt-16">
                <span aria-hidden="true" className="font-display text-proof text-ink-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-ink">{s.title}</h3>
                <p className="mt-8 text-ink-secondary">{s.text}</p>
              </li>
            ))}
          </ol>
          {/* Reserved "Your Nordic lead" block (M5 in 4.7) */}
          <div
            data-reveal=""
            className="mt-48 grid gap-16 rounded-control border border-dashed border-input p-24 sm:grid-cols-[auto_1fr] sm:items-center"
          >
            <div
              aria-hidden="true"
              className="grid size-[calc(var(--space-64)+var(--space-32))] place-items-center rounded-full bg-surface-subtle text-ui text-ink-meta"
            >
              [Demo]
            </div>
            <div>
              <h3 className="text-ink-brand">{c.leadBlock.title}</h3>
              <p className="mt-8 text-ink-secondary">{c.leadBlock.text}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section ground="birch" aria-labelledby="home-references-title">
        <Container>
          <div data-reveal="" className="max-w-measure">
            <h2 id="home-references-title" className="text-ink-brand">
              {c.referencesTitle}
            </h2>
            <p className="mt-16 text-ink-secondary">{c.referencesIntro}</p>
          </div>
          <ul className="mt-32 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {homeStories.map((story) => {
              const post = story.relatedPost ? postById(story.relatedPost) : undefined;
              return (
                <li
                  key={story.id}
                  data-reveal=""
                  className="row-span-2 grid grid-rows-subgrid gap-y-12"
                >
                  <ReferenceCard
                    story={story}
                    locale={locale}
                    related={
                      post ? { href: postHref(post, locale), title: post.title[locale] } : undefined
                    }
                  />
                </li>
              );
            })}
          </ul>
          <p className="mt-32">
            <ArrowLink href={pages.references[locale]}>{c.allReferences}</ArrowLink>
          </p>
        </Container>
      </Section>

      <Section ground="paper" aria-labelledby="home-insights-title">
        <Container>
          <h2 id="home-insights-title" data-reveal="" className="text-ink-brand">
            {c.insightsTitle}
          </h2>
          <ul className="mt-32 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.id} data-reveal="">
                <ArticleCard post={post} locale={locale} />
              </li>
            ))}
          </ul>
          <p className="mt-32">
            <ArrowLink href={pages.insights[locale]}>
              {locale === "fi" ? "Kaikki artikkelit" : "All insights"}
            </ArrowLink>
          </p>
        </Container>
      </Section>

      {/* Team-builder band: the page's one Spruce band (6.4.1) */}
      <Section ground="spruce" id={ids.build} aria-labelledby={`${ids.build}-title`}>
        <Container>
          <div data-reveal="" className="mx-auto mb-32 max-w-measure text-center">
            <h2 id={`${ids.build}-title`} tabIndex={-1} className="text-ink-on-deep">
              {tb.title}
            </h2>
            <p className="mt-12 text-ink-secondary-on-deep">{tb.intro}</p>
          </div>
          <TeamBuilder locale={locale} />
        </Container>
      </Section>

      <Section ground="paper" aria-labelledby="home-faq-title">
        <Container className="max-w-[calc(var(--space-96)*8+2*var(--layout-gutter))]">
          <h2 id="home-faq-title" data-reveal="" className="text-ink-brand">
            {c.faqTitle}
          </h2>
          <div className="mt-32 border-t border-input/40">
            {c.faq.map((item) => (
              <details key={item.q} className="group border-b border-input/40">
                <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-16 rounded-control py-16 font-display text-h3 text-ink [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{item.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="size-24 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-out) group-open:rotate-45"
                    style={{ strokeWidth: "var(--icon-stroke)" }}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-measure pb-24 text-body text-ink-secondary">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section ground="paper" aria-labelledby="home-closing-title" className={divider}>
        <Container>
          <div
            data-reveal=""
            className="flex flex-col gap-24 md:flex-row md:items-center md:justify-between"
          >
            <div className="max-w-measure">
              <h2 id="home-closing-title" className="text-ink-brand">
                {c.closingTitle}
              </h2>
              <p className="mt-12 text-ink-secondary">{c.closingText}</p>
            </div>
            <Button href={pages.contact[locale]} arrow className="shrink-0">
              {c.closingButton}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
