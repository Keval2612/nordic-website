export const locales = ["en", "fi"] as const;
export type Locale = (typeof locales)[number];

/** Base path per locale (PRD 5.1): English at "/", Finnish at "/fi/". */
export const localeBasePath: Record<Locale, string> = {
  en: "/",
  fi: "/fi/",
};

/** Prototype strip and home placeholder. Finnish strings are pending native review [FI review]. */
export const strings: Record<Locale, { prototypeStrip: string; placeholder: string }> = {
  en: {
    prototypeStrip: "Prototype with demo content",
    placeholder: "Nordic Helios prototype, home page arrives in step 5",
  },
  fi: {
    prototypeStrip: "Prototyyppi, esimerkkisisältöä",
    placeholder: "Nordic Helios -prototyyppi, etusivu tulee vaiheessa 5",
  },
};
