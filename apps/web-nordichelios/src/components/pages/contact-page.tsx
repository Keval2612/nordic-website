import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/cta-band";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Container, Section, TextLink } from "@/components/ui";
import { english } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { anchors, pages } from "@/lib/routes";

/*
 * Contact page (PRD 5.1, 6.4.5, 6.4.6; copy file section 4).
 *
 * - H1 and the direct answer (copy file 4.2).
 * - "Send us a message": the team-builder's contact variant. Intent is
 *   preset to general, so only "About you" and "Send" show (6.4.2a). The
 *   success state is inline with focus on its heading (Proposed, P-S16).
 * - "Contact details": the footer's [Demo] office blocks, group details as
 *   the default (D4, CLAUDE.md conflict 4), and a map link, not an
 *   embedded map (6.4.5: no third-party content before consent).
 * - "Prefer to build a team first?": the page's one Spruce band.
 *
 * Finnish strings are drafts from the copy file [FI review]. The office
 * blocks are English-only (copy.ts) and carry lang="en" on Finnish pages.
 */

const copy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    h1: string;
    answer: string;
    formTitle: string;
    formIntro: string;
    message: string;
    detailsTitle: string;
    maps: string;
    teamTitle: string;
    teamText: string;
    teamCta: string;
  }
> = {
  en: {
    metaTitle: "Contact Nordic Helios: talk about your software team",
    description:
      "Talk to Nordic Helios about a dedicated software team or tech consulting. Send the form or book a call, and we will get back to you.",
    h1: "Contact Nordic Helios",
    answer:
      "Contact Nordic Helios to talk about a dedicated software team or tech consulting for your company. Send the form or book a call, and we will get back to you. Nordic Helios is part of Helios Group. Until the Nordic office details are confirmed, the details below are the group's [Verify].",
    formTitle: "Send us a message",
    formIntro: "Share a few details and we will get back to you to arrange a call or a meeting.",
    message: "How can we help? (optional)",
    detailsTitle: "Contact details",
    maps: "Open in maps [Demo]",
    teamTitle: "Prefer to build a team first?",
    teamText: "Use the team-builder to tell us which roles you need and when you want to start.",
    teamCta: "Build your team",
  },
  fi: {
    metaTitle: "Ota yhteyttä Nordic Heliosiin | Ohjelmistotiimit",
    description:
      "Kerro meille ohjelmistotiimi- tai konsultointitarpeestasi. Lähetä lomake tai varaa puhelu, niin palaamme asiaan pian.",
    h1: "Ota yhteyttä Nordic Heliosiin",
    // Not in the copy file (it gives the EN direct answer only): draft [FI review].
    answer:
      "Ota yhteyttä Nordic Heliosiin, kun haluat keskustella omasta ohjelmistotiimistä tai teknologiakonsultoinnista. Lähetä lomake tai varaa puhelu, niin palaamme asiaan. Nordic Helios on osa Helios Groupia. Alla ovat konsernin yhteystiedot, kunnes Nordic-toimiston tiedot on vahvistettu [Verify].",
    formTitle: "Lähetä viesti",
    formIntro: "Kerro muutama tieto, niin sovimme kanssasi puhelun tai tapaamisen.",
    message: "Miten voimme auttaa? (vapaaehtoinen)",
    detailsTitle: "Yhteystiedot",
    maps: "Avaa kartalla [Demo]",
    teamTitle: "Haluatko koota tiimin ensin?",
    teamText: "Kerro tiiminrakentajalla, mitä rooleja tarvitset ja milloin haluat aloittaa.",
    teamCta: "Kokoa tiimisi",
  },
};

/*
 * [Demo] Map link. The Nordic office is unconfirmed (PRD names Tampere,
 * [Verify]), so this is a plain link to a city search. A link loads no
 * third-party content on this page.
 */
const MAP_HREF = "https://www.openstreetmap.org/search?query=Tampere";

export function contactMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${locale === "fi" ? "prototyyppi" : "prototype"})` },
    description: c.description,
    alternates: { languages: { en: pages.contact.en, fi: pages.contact.fi } },
  };
}

export function ContactPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const en = locale === "fi" ? "en" : undefined;
  return (
    <>
      <Section ground="paper" className="pb-48 lg:pb-64">
        <Container>
          <h1 className="text-ink-brand">{c.h1}</h1>
          <p className="mt-16 max-w-measure text-body text-ink-secondary">{c.answer}</p>
        </Container>
      </Section>

      <Section ground="frost">
        <Container className="grid gap-48 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-64">
          <section aria-labelledby="contact-form-title" className="min-w-0">
            <h2 id="contact-form-title" className="text-ink-brand">
              {c.formTitle}
            </h2>
            <p className="mt-12 mb-32 max-w-measure text-ink-secondary">{c.formIntro}</p>
            <TeamBuilder locale={locale} variant="contact" messageLabel={c.message} />
          </section>

          <section aria-labelledby="contact-details-title" className="min-w-0">
            <h2 id="contact-details-title" className="text-ink-brand">
              {c.detailsTitle}
            </h2>
            <ul className="mt-24 grid gap-32 sm:grid-cols-2 lg:grid-cols-1" lang={en}>
              {english.offices.map((office) => (
                <li key={office.name} className="border-t border-input/40 pt-16">
                  <h3 className="mb-4 font-sans text-ui tracking-normal text-ink">{office.name}</h3>
                  <address className="grid gap-4 text-body text-ink-secondary not-italic">
                    <span className="text-ui font-regular text-ink-meta">{office.note}</span>
                    {office.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                    <span>{office.phone}</span>
                    <span>
                      <TextLink
                        href={`mailto:${office.email}`}
                        className="inline-flex min-h-control items-center rounded-control wrap-anywhere"
                      >
                        {office.email}
                      </TextLink>
                    </span>
                    <span>{office.businessId}</span>
                  </address>
                </li>
              ))}
            </ul>
            <p className="mt-24">
              <ArrowLink href={MAP_HREF}>{c.maps}</ArrowLink>
            </p>
          </section>
        </Container>
      </Section>

      <CtaBand
        id="contact-team-cta"
        title={c.teamTitle}
        text={c.teamText}
        action={{ label: c.teamCta, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}
