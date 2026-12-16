import type { ReactNode } from "react";
import { MotionToggle } from "@/components/motion/motion-toggle";
import { Container, TextLink } from "@/components/ui";
import { english, frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo, SunMark } from "./logo";

/*
 * Footer (PRD 6.5, wireframe 7.5), all on Navy, with step 5 patterns
 * (Proposed):
 *   0. An Aurora line drawn across the top edge once it is in view.
 *   1. "Part of Helios Group" block (PRD 6.5.1; Futurice "part of the
 *      family" footer).
 *   2. Offices: one block per office with business ID [Demo] (Columbia
 *      Road, Nitor). Departs from PRD 6.5.2 (one contact column).
 *   3. Main footer: brand, Explore, Legal. "Reduce motion" sits next to
 *      the accessibility statement (Nitor).
 *   4. Bottom row: EN | FI and the copyright line.
 *   5. An oversized "Nordic Helios" wordmark that rises into view
 *      (decorative, aria-hidden; the name is already in the logo).
 * Columns: 1 below sm, 2 from sm, 3 or 4 from lg (6.5.3). Plain lists.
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
    <footer
      data-ground="navy"
      className="relative overflow-hidden bg-surface-deep text-ink-on-deep"
    >
      <div
        aria-hidden="true"
        data-reveal=""
        data-reveal-variant="line"
        className="absolute inset-x-0 top-0 h-4 bg-decor-aurora"
      />
      <Container>
        <section aria-labelledby="group-block-title" className="py-64" data-reveal="">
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

        <section
          aria-labelledby="offices-title"
          className="border-t border-ink-secondary-on-deep py-48"
          data-reveal=""
        >
          <h2 id="offices-title" className="mb-24 text-h3">
            {copy.officesTitle}
          </h2>
          <ul className="grid gap-32 sm:grid-cols-2 lg:grid-cols-4" lang={en}>
            {english.offices.map((office) => (
              <li key={office.name}>
                <h3 className="mb-4 font-sans text-ui tracking-normal text-ink-on-deep">
                  {office.name}
                </h3>
                <address className="grid gap-4 text-body text-ink-secondary-on-deep not-italic">
                  <span className="text-ui font-regular">{office.note}</span>
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <span>{office.phone}</span>
                  <span>
                    <TextLink
                      href={`mailto:${office.email}`}
                      tone="dark"
                      className={`${link} wrap-anywhere`}
                    >
                      {office.email}
                    </TextLink>
                  </span>
                  <span>{office.businessId}</span>
                </address>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-32 border-t border-ink-secondary-on-deep py-48 sm:grid-cols-2 lg:grid-cols-3">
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
                <MotionToggle label={copy.reduceMotion} />
              </li>
              <li lang={locale}>
                {/* PRD 6.5.4: a button. It reopens the consent banner once that
                    exists; no action yet. */}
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

        {/* Decorative wordmark. Sized to fit 320px on one line. */}
        <div aria-hidden="true" data-reveal="" data-reveal-variant="wordmark" className="-mb-8">
          <span className="font-display text-[clamp(var(--space-32),10vw,calc(var(--space-96)*1.5))] leading-[1] font-semibold tracking-tight whitespace-nowrap text-ink-on-deep/15">
            Nordic Helios
          </span>
        </div>
      </Container>
    </footer>
  );
}
