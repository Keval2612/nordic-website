import type { ReactNode } from "react";
import type { Metadata } from "next";
import { manrope } from "@/lib/fonts";
import { frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { PrototypeStrip } from "@/components/prototype-strip";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { motionInitScript } from "@/components/motion/motion";

/**
 * Prototype pages are never indexable (PRD 2.4, rule 7). The same rule is
 * also enforced by the X-Robots-Tag header (next.config.ts) and robots.txt.
 */
export const noindexMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

/**
 * Shared <html> shell and page frame for both locale root layouts:
 * skip link, demo strip, sticky header, main, footer (PRD 2.4, 6.1, 6.5).
 * Each locale gets the correct `lang` attribute from the server render.
 * Pages render their content only; <main> is here.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      className={`${manrope.variable} antialiased`}
      // The motion script may add data-motion before hydration.
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router root layout: an inline head script is supported here. */}
      <head>
        {/* Applies a stored "Reduce motion" choice before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: motionInitScript }} />
      </head>
      {/* suppressHydrationWarning covers this element's own attributes only:
          browser extensions (for example ColorZilla's cz-shortcut-listen)
          add attributes to <body> before React hydrates. Children are
          still checked. */}
      <body
        suppressHydrationWarning
        className="flex min-h-dvh flex-col bg-surface-page font-sans text-body text-ink"
      >
        {/* First focusable element on every page (PRD 6.1, 9.1). */}
        <a
          href="#main-content"
          data-surface="light"
          className="sr-only rounded-control bg-surface px-16 py-12 text-ui text-ink underline focus:not-sr-only focus:absolute focus:top-8 focus:left-8 focus:z-30"
        >
          {frameCopy[locale].skipToMain}
        </a>
        <PrototypeStrip locale={locale} />
        <SiteHeader locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <MotionProvider />
      </body>
    </html>
  );
}
