import type { Metadata } from "next";
import { ArticleCard } from "@/components/blocks/article-card";
import { Hero } from "@/components/blocks/hero";
import { ProofStrip } from "@/components/blocks/proof-strip";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Button, Container, Section } from "@/components/ui";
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
const sectionSpace = "py-48 lg:py-64";
const sectionTitle =
  "text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.12] tracking-[-0.025em] text-ink-brand";
const rail = "grid gap-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-48";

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
        title={c.h1}
        lead={<span lang={c.answerLang}>{c.answer}</span>}
        primary={{ label: c.primary, href: anchors.buildTeam[locale] }}
        secondary={{ label: c.secondary, href: pages.contact[locale] }}
      >
        <ProofStrip title={c.proofTitle} items={c.proof} />
      </Hero>

      {/* Two intents (delivery plan, Website 1) */}
      <Section
        id={ids.teams}
        aria-labelledby={`${ids.teams}-title`}
        spacing="none"
        className={sectionSpace}
      >
        <Container className={rail}>
          <h2 id={`${ids.teams}-title`} className={sectionTitle}>
            {c.intentsTitle}
          </h2>
          <div>
            <ul className="grid border-y border-input/40 sm:grid-cols-2">
              {[
                { ...c.teamCard, href: anchors.buildTeam[locale] },
                { ...c.consultingCard, href: anchors.consulting[locale] },
              ].map((service) => (
                <li
                  key={service.href}
                  className="grid content-start gap-8 border-input/40 py-24 max-sm:not-first:border-t sm:not-first:border-l sm:not-first:pl-24 sm:not-last:pr-24"
                >
                  <h3 className="text-ink-brand">{service.title}</h3>
                  <p className="text-body text-ink-secondary">{service.text}</p>
                  <ArrowLink href={service.href} className="justify-self-start">
                    {service.link}
                  </ArrowLink>
                </li>
              ))}
            </ul>
            <div className="mt-24 grid gap-4 rounded-control bg-surface-cool px-16 py-12">
              <p className="text-ui text-ink-brand">{c.aiStrip.title}</p>
              <p className="text-body text-ink-secondary">{c.aiStrip.text}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        ground="paper"
        id={ids.consulting}
        aria-labelledby={`${ids.consulting}-title`}
        spacing="none"
        className={`${divider} ${sectionSpace}`}
      >
        <Container className={rail}>
          <div className="max-w-measure">
            <h2 id={`${ids.consulting}-title`} className={sectionTitle}>
              {c.consultingTitle}
            </h2>
            <p className="mt-12 text-ink-secondary">{c.consultingIntro}</p>
          </div>
          <div className="grid gap-24 sm:grid-cols-2">
            {c.consultingGroups.map((g) => (
              <div key={g.title} className="border-t border-input/40 pt-16">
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

      <Section
        id={ids.how}
        aria-labelledby={`${ids.how}-title`}
        spacing="none"
        className={`${divider} ${sectionSpace}`}
      >
        <Container>
          <div className="max-w-measure">
            <h2 id={`${ids.how}-title`} className={sectionTitle}>
              {c.howTitle}
            </h2>
            <p className="mt-12 text-ink-secondary">{c.howIntro}</p>
          </div>
          <ol className="mt-32 grid gap-24 md:grid-cols-3">
            {c.howSteps.map((s, i) => (
              <li key={s.title} className="border-t border-action-secondary pt-16">
                <span
                  aria-hidden="true"
                  className="font-display text-h2 text-ink-brand tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-ink">{s.title}</h3>
                <p className="mt-8 text-ink-secondary">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-24 grid gap-8 rounded-control bg-surface-cool px-16 py-12 sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-16">
            <h3 className="text-ui text-ink-brand">{c.leadBlock.title}</h3>
            <p className="text-body text-ink-secondary">{c.leadBlock.text}</p>
          </div>
        </Container>
      </Section>

      <Section
        ground="birch"
        aria-labelledby="home-references-title"
        spacing="none"
        className={sectionSpace}
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-24 gap-y-8">
            <div className="max-w-measure">
              <h2 id="home-references-title" className={sectionTitle}>
                {c.referencesTitle}
              </h2>
              <p className="mt-12 text-ink-secondary">{c.referencesIntro}</p>
            </div>
            <ArrowLink href={pages.references[locale]}>{c.allReferences}</ArrowLink>
          </div>
          <ul className="mt-32 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {homeStories.map((story) => {
              const post = story.relatedPost ? postById(story.relatedPost) : undefined;
              return (
                <li key={story.id} className="row-span-2 grid grid-rows-subgrid gap-y-12">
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
        </Container>
      </Section>

      <Section aria-labelledby="home-insights-title" spacing="none" className={sectionSpace}>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-24 gap-y-8">
            <h2 id="home-insights-title" className={sectionTitle}>
              {c.insightsTitle}
            </h2>
            <ArrowLink href={pages.insights[locale]}>
              {locale === "fi" ? "Kaikki artikkelit" : "All insights"}
            </ArrowLink>
          </div>
          <ul className="mt-32 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.id}>
                <ArticleCard post={post} locale={locale} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Team-builder band: the page's one Spruce band (6.4.1) */}
      <Section ground="spruce" id={ids.build} aria-labelledby={`${ids.build}-title`}>
        <Container>
          <div className="mx-auto mb-32 max-w-measure text-center">
            <h2 id={`${ids.build}-title`} tabIndex={-1} className="text-ink-on-deep">
              {tb.title}
            </h2>
            <p className="mt-12 text-ink-secondary-on-deep">{tb.intro}</p>
          </div>
          <TeamBuilder locale={locale} />
        </Container>
      </Section>

      <Section aria-labelledby="home-faq-title" spacing="none" className={sectionSpace}>
        <Container className={rail}>
          <h2 id="home-faq-title" className={sectionTitle}>
            {c.faqTitle}
          </h2>
          <div className="border-t border-input/40">
            {c.faq.map((item) => (
              <details key={item.q} className="group border-b border-input/40 open:bg-surface-cool">
                <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-16 rounded-control px-12 py-16 font-display text-h3 text-ink-brand transition-colors duration-(--motion-duration-fast) hover:bg-surface-cool [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{item.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="size-24 shrink-0 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-open:rotate-45"
                    style={{ strokeWidth: "var(--icon-stroke)" }}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p className="max-w-measure px-12 pb-16 text-body text-ink-secondary">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      <Section
        aria-labelledby="home-closing-title"
        spacing="none"
        className={`${divider} ${sectionSpace}`}
      >
        <Container>
          <div className="flex flex-col gap-24 md:flex-row md:items-center md:justify-between">
            <div className="max-w-measure">
              <h2 id="home-closing-title" className={sectionTitle}>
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
