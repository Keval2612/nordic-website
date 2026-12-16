import type { Metadata } from "next";
import { SunMark } from "@/components/site/logo";
import { ArrowLink, Container, Section } from "@/components/ui";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * 404 and 410 templates (PRD 5.3, 6.6.3). Sun mark, one H1, links to
 * Home, References and Contact. The language switcher is in the page
 * frame (header and footer). Language follows the path prefix: the
 * Finnish template renders under /fi/.
 *
 * English H1s are the PRD's [Copy] working text. Finnish strings are
 * drafts (not in PRD 8.5) [FI review].
 */

export type ErrorKind = "404" | "410";

const copy: Record<
  Locale,
  Record<ErrorKind, { h1: string; text: string }> & {
    links: string;
    home: string;
    references: string;
    contact: string;
  }
> = {
  en: {
    "404": {
      h1: "This page does not exist",
      text: "The address may be mistyped, or the page may have moved. These pages can help.",
    },
    "410": {
      h1: "This page has been removed",
      text: "We took this page down on purpose. These pages can help.",
    },
    links: "Helpful pages",
    home: "Home",
    references: "References",
    contact: "Contact",
  },
  fi: {
    "404": {
      h1: "Tätä sivua ei ole olemassa",
      text: "Osoitteessa voi olla kirjoitusvirhe, tai sivu on siirretty. Näistä sivuista voi olla apua.",
    },
    "410": {
      h1: "Tämä sivu on poistettu",
      text: "Poistimme tämän sivun tarkoituksella. Näistä sivuista voi olla apua.",
    },
    links: "Hyödyllisiä sivuja",
    home: "Etusivu",
    references: "Referenssit",
    contact: "Yhteystiedot",
  },
};

export function errorMetadata(kind: ErrorKind, locale: Locale): Metadata {
  return {
    title: {
      absolute: `${copy[locale][kind].h1} | Nordic Helios (${locale === "fi" ? "prototyyppi" : "prototype"})`,
    },
  };
}

export function ErrorPage({ kind, locale }: { kind: ErrorKind; locale: Locale }) {
  const c = copy[locale];
  const links = [
    { label: c.home, href: pages.home[locale] },
    { label: c.references, href: pages.references[locale] },
    { label: c.contact, href: pages.contact[locale] },
  ];
  return (
    <Section ground="frost">
      <Container>
        <div className="max-w-measure">
          <SunMark className="size-64 text-ink-brand" />
          <p className="mt-24 text-ui font-regular text-ink-meta">{kind}</p>
          <h1 className="mt-8 text-ink-brand">{c[kind].h1}</h1>
          <p className="mt-16 text-body text-ink-secondary">{c[kind].text}</p>
          <nav aria-label={c.links} className="mt-32">
            <ul className="grid gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <ArrowLink href={link.href}>{link.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </Section>
  );
}
