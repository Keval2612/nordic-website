import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/cta-band";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { Container, Section } from "@/components/ui";
import { postById, postHref } from "@/lib/content/insights";
import { stories } from "@/lib/content/references";
import type { Locale } from "@/lib/i18n";
import { anchors, pages } from "@/lib/routes";

/*
 * Reference list page (PRD 6.3.2, wireframe 7.3). H1, a two-sentence
 * intro, five anonymised demo cards (6.3.5, 6.3.6) and a Spruce CTA band.
 * No filters with five cards. Cards link to the heliossolutions.co home
 * page in the prototype (2.4 rule 5).
 */

const copy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    h1: string;
    intro: string;
    ctaTitle: string;
    ctaText: string;
    cta: string;
  }
> = {
  en: {
    metaTitle: "References | Nordic Helios",
    description:
      "Work delivered by Helios teams for companies in health, manufacturing, data and logistics. Full stories live on heliossolutions.co.",
    h1: "References",
    intro:
      "Each story is told in full once, on heliossolutions.co. Here you see a short Nordic Helios summary, and clients stay unnamed until they agree.",
    ctaTitle: "Ready to build your team?",
    ctaText: "Tell us which roles you need and when you want to start.",
    cta: "Build your team",
  },
  fi: {
    metaTitle: "Referenssit | Nordic Helios",
    description:
      "Helios-tiimien toteuttamia töitä terveydenhuollossa, teollisuudessa, datassa ja logistiikassa. Koko tarinat ovat sivustolla heliossolutions.co.",
    h1: "Referenssit",
    intro:
      "Jokainen tarina kerrotaan kokonaisuudessaan kerran, sivustolla heliossolutions.co. Täällä näet lyhyen Nordic Helios -yhteenvedon, eikä asiakkaita nimetä ilman lupaa.",
    ctaTitle: "Valmis kokoamaan tiimisi?",
    ctaText: "Kerro, mitä rooleja tarvitset ja milloin haluat aloittaa.",
    cta: "Kokoa tiimisi",
  },
};

export function referencesMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${locale === "fi" ? "prototyyppi" : "prototype"})` },
    description: c.description,
    alternates: { languages: { en: pages.references.en, fi: pages.references.fi } },
  };
}

export function ReferencesPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <>
      <Section ground="paper" className="pb-48 lg:pb-64">
        <Container>
          <h1 className="text-ink-brand">{c.h1}</h1>
          <p className="mt-16 max-w-measure text-body text-ink-secondary">{c.intro}</p>
        </Container>
      </Section>
      <Section ground="birch" aria-label={c.h1}>
        <Container>
          <ul className="grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => {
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
                    headingLevel="h2"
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
      <CtaBand
        id="references-cta"
        title={c.ctaTitle}
        text={c.ctaText}
        action={{ label: c.cta, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}
