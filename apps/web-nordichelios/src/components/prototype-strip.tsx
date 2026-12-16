import { strings, type Locale } from "@/lib/i18n";

/**
 * Visible prototype marker (PRD 2.4, rule 3): a thin strip at the very top of
 * every page. Part of the page, not a pop-up.
 * Step 1 is unstyled; `color.text.meta` on Birch is applied with the tokens.
 */
export function PrototypeStrip({ locale }: { locale: Locale }) {
  return (
    <div role="note" className="border-b px-4 py-1 text-center text-sm">
      {strings[locale].prototypeStrip}
    </div>
  );
}
