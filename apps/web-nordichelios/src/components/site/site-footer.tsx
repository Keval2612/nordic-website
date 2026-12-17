import type { ReactNode } from "react";
import { Container, TextLink } from "@/components/ui";
import { english, frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";
import { Logo } from "./logo";
import { PartnerMap } from "./partner-map";

const link = "inline-flex min-h-32 items-center py-4";

function ColumnHeading({ children }: { children: ReactNode }) {
  return <h2 className="mb-8 font-sans text-ui tracking-normal">{children}</h2>;
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  // Strings outside the PRD 8.5 tables stay English on Finnish pages.
  const en = locale === "fi" ? "en" : undefined;

  return (
    <footer data-ground="navy" className="bg-surface-deep text-ink-on-deep">
      <section aria-labelledby="partners-title" className="py-24">
        <Container className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:items-center md:gap-32">
          <div>
            <h2 id="partners-title" lang={en} className="text-h2">
              {english.partnersTitle}
            </h2>
            <p className="max-w-60 mt-8 text-ui font-regular text-ink-secondary-on-deep">
              {copy.groupLine}
            </p>
          </div>
          <PartnerMap
            partners={english.partners}
            mapLabel={english.partnersMapLabel}
            closeLabel={english.closePartnerDetails}
            lang={en}
          />
        </Container>
      </section>

      <section
        aria-label={english.footerNavLabel}
        className="border-t border-ink-secondary-on-deep/30"
      >
        <Container className="grid grid-cols-2 gap-x-16 gap-y-16 py-24 sm:grid-cols-[1.1fr_1.35fr_1fr] sm:gap-x-24 lg:gap-x-32">
          <div className="col-span-2 grid content-start gap-8 sm:col-span-1">
            <Logo locale={locale} tone="dark" className="justify-self-start" />
            <p lang={en} className="max-w-72 text-body text-ink-secondary-on-deep">
              {english.brandSentence}
            </p>
            <p lang={en} className="text-ui font-regular text-ink-secondary-on-deep">
              {english.copyright}
            </p>
          </div>

          <nav aria-label={english.explore} lang={en}>
            <ColumnHeading>{english.explore}</ColumnHeading>
            <ul
              lang={locale}
              className="lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3 lg:gap-x-12"
            >
              {copy.nav.map((item) => (
                <li key={item.href}>
                  <TextLink href={item.href} tone="dark" className={link}>
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={english.legal} lang={en}>
            <ColumnHeading>{english.legal}</ColumnHeading>
            <ul>
              {english.legalLinks.map((item) => (
                <li key={item.page}>
                  <TextLink href={pages[item.page][locale]} tone="dark" className={link}>
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
    </footer>
  );
}
