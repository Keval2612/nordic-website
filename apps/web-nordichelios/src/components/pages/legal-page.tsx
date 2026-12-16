import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { Container, Section, TextLink } from "@/components/ui";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Legal pages: privacy, cookies, terms (PRD 5.1). In the prototype each
 * shows the page template with short demo text [Demo]. The real text is
 * the group baseline plus a Nordic Helios addendum, from legal (delivery
 * plan S2). Nothing here is legal advice or a statement of fact.
 *
 * Finnish pages: the H1 and breadcrumb are Finnish drafts [FI review]
 * (PRD 8.5 has no legal-page strings). The demo body stays English and is
 * marked lang="en" (PRD 8.5: copy outside its tables stays English).
 */

export type LegalKind = "privacy" | "cookies" | "terms";

type Block = { h2: string; text: string };

const titles: Record<LegalKind, Record<Locale, string>> = {
  privacy: { en: "Privacy policy", fi: "Tietosuojaseloste" },
  cookies: { en: "Cookie policy", fi: "Evästekäytäntö" },
  terms: { en: "Terms of use", fi: "Käyttöehdot" },
};

const ui: Record<Locale, { home: string; breadcrumb: string; updated: string; note: string }> = {
  en: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    updated: "Last updated: [Demo]",
    note: "Demo text. The final text comes from the group legal baseline with a Nordic Helios addendum.",
  },
  fi: {
    home: "Etusivu",
    breadcrumb: "Murupolku",
    updated: "Last updated: [Demo]",
    note: "Demo text in English. The Finnish text needs legal and native review.",
  },
};

const body: Record<LegalKind, Block[]> = {
  privacy: [
    {
      h2: "Who we are",
      text: "This site is run by [legal entity, Verify], part of Helios Group. Contact details for privacy questions: [Verify].",
    },
    {
      h2: "What we collect",
      text: "When you send the contact form or the team-builder, we receive your name, work email, company, country and, if you add them, your phone number and message. In this prototype nothing is sent or stored.",
    },
    {
      h2: "Why we use it",
      text: "To answer your request and arrange a call or a meeting. If you tick the news box, we also send news and event invitations. You can unsubscribe at any time.",
    },
    {
      h2: "How long we keep it",
      text: "Retention periods: [Verify with legal].",
    },
    {
      h2: "Your rights",
      text: "Under the GDPR you can ask to see, correct or delete your data, and you can complain to your national data protection authority. In Finland that is the Data Protection Ombudsman [Verify].",
    },
  ],
  cookies: [
    {
      h2: "What this prototype stores",
      text: "No cookies. If you turn on Reduce motion in the footer, the choice is kept in your browser's local storage under nh-motion. It is not sent anywhere [Verify with legal].",
    },
    {
      h2: "At launch",
      text: "Analytics cookies load only after you agree in the consent banner. Strictly necessary cookies, if any, are listed here [Verify].",
    },
    {
      h2: "Change your choice",
      text: "Use Cookie settings in the footer to change or withdraw consent at any time.",
    },
  ],
  terms: [
    {
      h2: "Using this site",
      text: "This site gives information about Nordic Helios services. Content may change without notice.",
    },
    {
      h2: "Content and trademarks",
      text: "Text, images and logos belong to Helios Group or their owners. Do not reuse them without permission.",
    },
    {
      h2: "Links to other sites",
      text: "Links to other Helios Group sites and third parties open their own terms and privacy policies.",
    },
    {
      h2: "Governing law",
      text: "[Verify with legal].",
    },
  ],
};

export function legalMetadata(kind: LegalKind, locale: Locale): Metadata {
  return {
    title: {
      absolute: `${titles[kind][locale]} | Nordic Helios (${locale === "fi" ? "prototyyppi" : "prototype"})`,
    },
    alternates: { languages: { en: pages[kind].en, fi: pages[kind].fi } },
  };
}

export function LegalPage({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const t = ui[locale];
  const en = locale === "fi" ? "en" : undefined;
  return (
    <Section ground="paper">
      <Container>
        <Breadcrumbs
          label={t.breadcrumb}
          items={[{ label: t.home, href: pages.home[locale] }, { label: titles[kind][locale] }]}
        />
        <h1 className="text-ink-brand">{titles[kind][locale]}</h1>
        <div lang={en} className="max-w-measure">
          <p className="mt-16 text-ui font-regular text-ink-meta">{t.updated}</p>
          <p className="mt-24 rounded-control border border-dashed border-input p-16 text-ui text-ink">
            {t.note}
          </p>
          {body[kind].map((block) => (
            <section key={block.h2}>
              <h2 className="mt-48 text-h3 text-ink-brand">{block.h2}</h2>
              <p className="mt-12 text-body">{block.text}</p>
            </section>
          ))}
          {kind === "privacy" && (
            <p className="mt-48 text-body">
              <TextLink href={pages.cookies[locale]}>{titles.cookies.en}</TextLink>
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}
