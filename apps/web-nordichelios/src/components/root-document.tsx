import type { ReactNode } from "react";
import type { Metadata } from "next";
import { inter, montserrat } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { PrototypeStrip } from "@/components/prototype-strip";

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
 * Shared <html> shell for both locale root layouts, so each locale gets the
 * correct `lang` attribute from the server render.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${montserrat.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-surface-page font-sans text-body text-ink">
        <PrototypeStrip locale={locale} />
        {children}
      </body>
    </html>
  );
}
