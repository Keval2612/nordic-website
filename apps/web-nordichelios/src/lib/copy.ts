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
   * Footer "Our partners" map (Proposed, owner request 17 Dec 2026; replaces
   * the PRD 6.5.1 sister-brand list and the office blocks; layout after the
   * locations map on https://netcompany.com/, checked 17 Dec 2026).
   *
   * Every fact below was read on the company's own site on 17 Dec 2026.
   * Logos are the files each site serves in its header (public/partners/).
   * Marker positions are the published office cities (lat, lon).
   * Links go to each home page (PRD 2.4 rule 5) and open in the same tab.
   */
  partnersTitle: "Our partners",
  partnersMapLabel: "Partners on the map",
  closePartnerDetails: "Close company details",
  partners: [
    {
      id: "helios-benelux",
      name: "Helios Benelux",
      // Legal name from the footer of heliosbenelux.nl.
      fullName: "Helios Benelux B.V.",
      location: "Netherlands",
      /*
       * [Verify] Two sources disagree, so no street address is shown:
       * heliosbenelux.nl/channel-partner/hs-techbuddy (footer, 2023):
       * Edisonbaan 14a, 3439 MN Nieuwegein. Creditsafe register entry
       * (KvK 81940335): Luxemburgstraat 29, 2552 's-Gravenhage.
       */
      address: null,
      href: "https://heliosbenelux.nl/",
      domain: "heliosbenelux.nl",
      logo: { src: "/partners/helios-benelux.png", width: 295, height: 56 },
      // Nieuwegein, the city on the company's own site.
      lat: 52.03,
      lon: 5.08,
      markerPlacement: "west",
    },
    {
      id: "swiss-helios",
      name: "Swiss Helios",
      // Legal name from heliossolutions.co ("SwissHelios LLC").
      fullName: "SwissHelios LLC",
      location: "Epalinges (Lausanne), Switzerland",
      // swisshelios.com and heliossolutions.co/connect-with-us/.
      address: ["Route du Village 4", "1066 Epalinges", "Switzerland"],
      href: "https://www.swisshelios.com/",
      domain: "swisshelios.com",
      logo: { src: "/partners/swisshelios.png", width: 871, height: 191 },
      lat: 46.55,
      lon: 6.67,
      markerPlacement: "south",
      mapLocation: "Epalinges, Switzerland",
    },
    {
      id: "marici",
      name: "Marici",
      // Full name from heliossolutions.co ("Marici Technology Solutions").
      fullName: "Marici Technology Solutions",
      location: "Seattle, United States",
      // marici.io footer.
      address: ["1420 Terry Ave #502", "Seattle, WA 98101", "United States"],
      href: "https://marici.io/",
      domain: "marici.io",
      logo: { src: "/partners/marici.png", width: 250, height: 67 },
      lat: 47.61,
      lon: -122.33,
      markerPlacement: "center",
    },
    {
      id: "helios-solutions",
      name: "Helios Solutions",
      fullName: "Helios Solutions",
      location: "Vadodara, India",
      // heliossolutions.co/connect-with-us/.
      address: ["802 Iscon Atria 2, Gotri Road", "Vadodara 390021, Gujarat", "India"],
      href: "https://www.heliossolutions.co/",
      domain: "heliossolutions.co",
      logo: { src: "/partners/helios-solutions.png", width: 266, height: 47 },
      lat: 22.31,
      lon: 73.14,
      markerPlacement: "center",
    },
  ],
  stubBody: "Content arrives in step 6",
} as const;

// Nordic Helios is shown on the map alongside the four partner records.
export const nordicHeliosMapLocation = {
  id: "nordic-helios",
  name: "Nordic Helios",
  fullName: "Nordic Helios",
  location: "Tampere, Finland",
  address: null,
  href: "https://nordichelios.com/",
  domain: "nordichelios.com",
  logo: { src: "/brand/nordic-helios-logo-white.png", width: 206, height: 54 },
  lat: 61.5,
  lon: 23.76,
  markerPlacement: "northEast",
} as const;
