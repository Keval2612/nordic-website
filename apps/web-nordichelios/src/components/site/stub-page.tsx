import type { Metadata } from "next";
import { Container, Section } from "@/components/ui";
import { english } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages, type PageKey } from "@/lib/routes";

/*
 * Placeholder for a page that arrives in step 6, so no nav or footer link
 * is a 404. `titleLang` marks an English title on a Finnish page (PRD 8.5:
 * copy outside its tables stays English, marked lang="en").
 */

export function stubMetadata(page: PageKey, locale: Locale, title: string): Metadata {
  return {
    title: `${title} · Nordic Helios (${locale === "fi" ? "prototyyppi" : "prototype"})`,
    alternates: {
      languages: { en: pages[page].en, fi: pages[page].fi },
    },
  };
}

export function StubPage({
  locale,
  title,
  titleLang,
}: {
  locale: Locale;
  title: string;
  titleLang?: "en";
}) {
  return (
    <Section ground="paper">
      <Container>
        <h1 lang={titleLang}>{title}</h1>
        <p lang={locale === "fi" ? "en" : undefined} className="mt-16 text-ink-secondary">
          {english.stubBody}
        </p>
      </Container>
    </Section>
  );
}
