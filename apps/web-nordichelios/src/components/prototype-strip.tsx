import { strings, type Locale } from "@/lib/i18n";

/**
 * Visible prototype marker (PRD 2.4, rule 3): a thin strip at the very top of
 * every page. Part of the page, not a pop-up.
 * `color.text.meta` on Birch (`strip.prototype.bg`), 7.54:1.
 */
export function PrototypeStrip({ locale }: { locale: Locale }) {
  return (
    <div
      role="note"
      data-surface="light"
      className="bg-strip-prototype px-gutter py-4 text-center text-ui font-regular text-ink-meta"
    >
      {strings[locale].prototypeStrip}
    </div>
  );
}
