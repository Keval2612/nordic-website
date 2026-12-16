import type { Locale } from "./i18n";
import { anchors, pages } from "./routes";

/*
 * Site frame copy: header, drawer and footer.
 *
 * Sources: PRD 8.5 (UI strings), PRD 6.5.1 (group block heading),
 * docs/content/nordic-prototype-copy.md section 5 (shared copy).
 * Every Finnish string is a draft [FI review].
 *
 * PRD 8.5: copy outside its tables stays English on Finnish pages, marked
 * lang="en". Those strings are in `english` below and are rendered with
 * lang="en" on Finnish pages.
 *
 * nav.teams: PRD 8.5 shows "Omistautuneet tiimit" until the native
 * reviewer chooses it or "Omat tiimit" (the copy file's draft).
 */

export type NavItem = { label: string; href: string };

type FrameCopy = {
  skipToMain: string;
  navLabel: string;
  menu: string;
  close: string;
  cta: string;
  cookieSettings: string;
  /** Accessible name suffix for the logo link (PRD 4.5). */
  logoHome: string;
  groupTitle: string;
  groupLine: string;
  nav: NavItem[];
  /** Header "How can we help?" panel (Proposed, step 5; Reaktor, L&T). */
  helpTitle: string;
  helpChips: { label: string; intent?: Intent; href?: string }[];
  reduceMotion: string;
  officesTitle: string;
};

/** Team-builder intents (PRD 6.4.2). */
export type Intent = "team" | "consulting" | "general";

function nav(locale: Locale, labels: [string, string, string, string, string, string]): NavItem[] {
  const hrefs = [
    anchors.teams[locale],
    anchors.consulting[locale],
    anchors.howWeWork[locale],
    pages.references[locale],
    pages.insights[locale],
    pages.contact[locale],
  ];
  return labels.map((label, i) => ({ label, href: hrefs[i] }));
}

export const frameCopy: Record<Locale, FrameCopy> = {
  en: {
    skipToMain: "Skip to main content",
    navLabel: "Main",
    menu: "Menu",
    close: "Close",
    cta: "Build your team",
    cookieSettings: "Cookie settings",
    logoHome: "home",
    groupTitle: "Part of Helios Group",
    groupLine: "Nordic Helios is part of Helios Group.",
    helpTitle: "How can we help?",
    helpChips: [
      { label: "A dedicated team", intent: "team" },
      { label: "Tech consulting", intent: "consulting" },
      { label: "Something else", intent: "general" },
      { label: "See references", href: pages.references.en },
    ],
    reduceMotion: "Reduce motion",
    officesTitle: "Offices",
    nav: nav("en", [
      "Dedicated teams",
      "Tech consulting",
      "How we work",
      "References",
      "Insights",
      "Contact",
    ]),
  },
  fi: {
    skipToMain: "Siirry pääsisältöön",
    navLabel: "Päävalikko",
    menu: "Valikko",
    close: "Sulje",
    cta: "Kokoa tiimisi",
    cookieSettings: "Evästeasetukset",
    logoHome: "etusivu",
    groupTitle: "Osa Helios Groupia",
    groupLine: "Nordic Helios on osa Helios Groupia.",
    // "Miten voimme auttaa?" is the copy file's contact-form label (section 4.2).
    helpTitle: "Miten voimme auttaa?",
    helpChips: [
      { label: "Oma kehitystiimi", intent: "team" },
      { label: "Teknologiakonsultointi", intent: "consulting" },
      { label: "Jotain muuta", intent: "general" },
      { label: "Katso referenssit", href: pages.references.fi },
    ],
    // Not in PRD 8.5: draft [FI review].
    reduceMotion: "Vähennä liikettä",
    officesTitle: "Toimistot",
    nav: nav("fi", [
      "Omistautuneet tiimit",
      "Teknologiakonsultointi",
      "Näin työskentelemme",
      "Referenssit",
      "Artikkelit",
      "Yhteystiedot",
    ]),
  },
};

/** Language switcher (PRD 6.6.1, 8.5). Each string is in its own language. */
export const languageCopy: Record<Locale, { code: string; name: string; hidden: string }> = {
  en: { code: "EN", name: "English", hidden: "English, switch to English" },
  fi: { code: "FI", name: "Suomi", hidden: "Suomi, vaihda kieli suomeksi" },
};

/*
 * English-only strings (not in the PRD 8.5 tables). On Finnish pages they
 * are rendered with lang="en".
 */
export const english = {
  /** Endorsement line (PRD 4.5). Kept in English as a brand line. */
  endorsement: "a Helios company",
  /** Footer brand sentence. [Copy] Placeholder in the brand voice. */
  brandSentence: "Dedicated software teams and tech consulting for Nordic companies.",
  footerNavLabel: "Footer",
  explore: "Explore",
  contact: "Contact",
  legal: "Legal",
  legalLinks: [
    { label: "Privacy policy", page: "privacy" },
    { label: "Cookie policy", page: "cookies" },
    { label: "Terms of use", page: "terms" },
    { label: "Accessibility statement", page: "accessibility" },
  ] as const,
  /** No route yet: PRD 6.5.2 marks it [Verify: does a group channel exist]. */
  whistleblowing: "Whistleblowing channel [Verify]",
  /**
   * [Demo] Per-office contact blocks (Proposed, step 5; Columbia Road,
   * Nitor). No office is confirmed (D4, CLAUDE.md conflict 4): every line
   * is a placeholder, and the group details are the default.
   */
  offices: [
    {
      name: "Nordic office [Demo]",
      note: "City [Verify] (PRD names Tampere, unconfirmed)",
      lines: ["Street address [Verify]", "Postcode and city [Verify]"],
      phone: "+XXX XX XXX XXXX",
      email: "hello@example.com",
      businessId: "Business ID (Y-tunnus): XXXXXXX-X",
    },
    {
      name: "Group contact [Demo]",
      note: "Default until the Nordic office is confirmed (D4)",
      lines: ["Street address [Verify]", "Postcode and city [Verify]"],
      phone: "+XXX XX XXX XXXX",
      email: "group@example.com",
      businessId: "Company ID: [Verify]",
    },
  ],
  /** [Verify: entity name, from the legal baseline, delivery plan S2] */
  copyright: "© 2026 [legal entity, Verify]",
  /**
   * Sister brands (PRD 6.5.1). Descriptions follow the PRD's "description
   * direction" column [Copy]. Links go to each home page (PRD 2.4 rule 5)
   * and open in the same tab.
   */
  sisterBrands: [
    {
      name: "Helios",
      description: "Group services and full case studies",
      href: "https://heliossolutions.co/",
      domain: "heliossolutions.co",
    },
    {
      name: "Helios Benelux",
      description: "The group's Dutch market team",
      href: "https://heliosbenelux.nl/",
      domain: "heliosbenelux.nl",
    },
    {
      name: "Marici",
      description: "Remote development and product studio",
      href: "https://marici.io/",
      domain: "marici.io",
    },
    {
      name: "SOL BI",
      description: "The group's generative-AI business intelligence product",
      href: "https://solbi.ai/",
      domain: "solbi.ai",
    },
  ],
  stubBody: "Content arrives in step 6",
} as const;
