import type { ReactNode } from "react";
import { Container, TextLink } from "@/components/ui";
import { english, frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo, SunMark } from "./logo";

/*
 * Footer (PRD 6.5, wireframe 7.5), all on Navy.
 *   1. "Part of Helios Group" block: sun mark, H2, Nordic line, the four
 *      sister brands with a description written for a Nordic Helios
 *      reader. Links name the site and open in the same tab.
 *   2. Main footer: brand, Explore, Contact [Demo], Legal.
 *   3. Bottom row: EN | FI and the copyright line.
 * Columns: 1 below sm, 2 from sm, 4 from lg (6.5.3). Plain lists, nothing
 * collapsed. Social links are left out until the accounts are confirmed
 * (6.5.2 [Verify]).
 */

function ColumnHeading({ children, lang }: { children: ReactNode; lang?: string }) {
  return (
    <h2 lang={lang} className="mb-12 font-sans text-ui tracking-normal text-ink-on-deep">
      {children}
    </h2>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  // Strings outside the PRD 8.5 tables stay English on Finnish pages.
  const en = locale === "fi" ? "en" : undefined;
  const linkList = "grid gap-4";
  const link = "inline-flex min-h-control items-center";

  return (
    <footer data-ground="navy" className="bg-surface-deep text-ink-on-deep">
      <Container>
        <section aria-labelledby="group-block-title" className="py-64">
          <div className="flex items-center gap-12">
            <SunMark className="size-32" />
            <h2 id="group-block-title" className="text-h2">
              {copy.groupTitle}
            </h2>
          </div>
          <p className="mt-12 max-w-measure text-body text-ink-secondary-on-deep">
            {copy.groupLine}
          </p>
          <ul className="mt-32 grid gap-24 sm:grid-cols-2 lg:grid-cols-4">
            {english.sisterBrands.map((brand) => (
              <li key={brand.name} className="grid content-start gap-4">
                <h3 className="text-h3 text-ink-on-deep">{brand.name}</h3>
                <p lang={en} className="text-body text-ink-secondary-on-deep">
                  {brand.description}
                </p>
                <p>
                  <TextLink href={brand.href} tone="dark" className={`${link} wrap-anywhere`}>
                    {brand.domain}
                  </TextLink>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-32 border-t border-ink-secondary-on-deep py-48 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid content-start gap-12">
            <Logo locale={locale} tone="dark" />
            <p lang={en} className="text-ui font-regular text-ink-secondary-on-deep">
              {english.endorsement}
            </p>
            <p lang={en} className="text-body text-ink-secondary-on-deep">
              {english.brandSentence}
            </p>
          </div>

          <nav aria-label={english.footerNavLabel} lang={en}>
            <ColumnHeading>{english.explore}</ColumnHeading>
            <ul className={linkList} lang={locale}>
              {copy.nav.map((item) => (
                <li key={item.href}>
                  <TextLink href={item.href} tone="dark" className={link}>
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>

          <div lang={en}>
            <ColumnHeading>{english.contact}</ColumnHeading>
            <address className="grid gap-4 text-body text-ink-secondary-on-deep not-italic">
              <span className="text-ui font-regular">{english.office.marker}</span>
              {english.office.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <span>{english.office.phone}</span>
              <span>
                <TextLink href={`mailto:${english.office.email}`} tone="dark" className={link}>
                  {english.office.email}
                </TextLink>
              </span>
              <span>{english.office.businessId}</span>
            </address>
          </div>

          <div lang={en}>
            <ColumnHeading>{english.legal}</ColumnHeading>
            <ul className={linkList}>
              {english.legalLinks.map((item) => (
                <li key={item.page}>
                  <TextLink href={pages[item.page][locale]} tone="dark" className={link}>
                    {item.label}
                  </TextLink>
                </li>
              ))}
              <li lang={locale}>
                {/* PRD 6.5.4: a button. It reopens the consent banner once that
                    exists; no action in step 4. */}
                <button
                  type="button"
                  data-surface="dark"
                  className={`${link} rounded-control text-left text-body text-link-on-deep underline decoration-1 underline-offset-[0.15em] hover:decoration-2`}
                >
                  {copy.cookieSettings}
                </button>
              </li>
              <li className={`${link} text-body text-ink-secondary-on-deep`}>
                {english.whistleblowing}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-16 border-t border-ink-secondary-on-deep py-24">
          <LanguageSwitcher locale={locale} tone="dark" className="-mx-8" />
          <p lang={en} className="text-ui font-regular text-ink-secondary-on-deep">
            {english.copyright}
          </p>
        </div>
      </Container>
    </footer>
  );
}
