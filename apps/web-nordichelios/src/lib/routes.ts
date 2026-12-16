import type { Locale } from "./i18n";
import { posts } from "./content/insights";

/*
 * Page routes per language (PRD 5.1). English and Finnish slugs are
 * Proposed (D16); Finnish slugs need native review. The Insights section
 * slug is open decision D21.
 */
export const pages = {
  home: { en: "/", fi: "/fi/" },
  contact: { en: "/contact-us/", fi: "/fi/ota-yhteytta/" },
  references: { en: "/references/", fi: "/fi/referenssit/" },
  insights: { en: "/insights/", fi: "/fi/artikkelit/" },
  privacy: { en: "/privacy/", fi: "/fi/tietosuoja/" },
  cookies: { en: "/cookies/", fi: "/fi/evasteet/" },
  terms: { en: "/terms/", fi: "/fi/kayttoehdot/" },
  accessibility: { en: "/accessibility/", fi: "/fi/saavutettavuus/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pages;

/** Home page anchors (PRD 5.2). The sections arrive in step 5. */
export const anchors = {
  teams: { en: "/#teams", fi: "/fi/#tiimit" },
  consulting: { en: "/#consulting", fi: "/fi/#konsultointi" },
  howWeWork: { en: "/#how-we-work", fi: "/fi/#nain-tyoskentelemme" },
  buildTeam: { en: "/#build-your-team", fi: "/fi/#kokoa-tiimisi" },
} as const satisfies Record<string, Record<Locale, string>>;

function normalise(path: string): string {
  const clean = path.split(/[?#]/)[0] || "/";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

/** The page key for a pathname, or undefined if it is not in the map. */
export function pageKeyFor(pathname: string): PageKey | undefined {
  const path = normalise(pathname);
  return (Object.keys(pages) as PageKey[]).find(
    (key) => pages[key].en === path || pages[key].fi === path,
  );
}

/**
 * Language switcher target (PRD 6.6.1): the same page in the other
 * language. With no equivalent, the nearest parent that exists: for an
 * Insights post, the other language's listing; otherwise that language's
 * home page.
 */
export function alternateHref(pathname: string, target: Locale): string {
  const key = pageKeyFor(pathname);
  if (key) return pages[key][target];
  const path = normalise(pathname);
  for (const locale of ["en", "fi"] as const) {
    if (path.startsWith(pages.insights[locale])) {
      // An article with a version in the target language maps to it.
      const slug = path.slice(pages.insights[locale].length).replace(/\/$/, "");
      const post = posts.find((p) => p.slug[locale] === slug);
      if (post) return `${pages.insights[target]}${post.slug[target]}/`;
      return pages.insights[target];
    }
  }
  return pages.home[target];
}

/**
 * Prototype-only routes (PRD 5.1, Proposed): the 404 and 410 templates and
 * the styleguide. They are not in `pages`, so the language switcher sends
 * them to the home page.
 */
export const demoPages = {
  notFound: { en: "/404-demo/", fi: "/fi/404-demo/" },
  gone: { en: "/410-demo/", fi: "/fi/410-demo/" },
} as const satisfies Record<string, Record<Locale, string>>;

const styleguidePath = "/styleguide/";

/** True when the pathname is a route this app serves (used by src/proxy.ts). */
export function isKnownPath(pathname: string): boolean {
  const path = normalise(pathname);
  if (path === styleguidePath) return true;
  for (const group of [pages, demoPages]) {
    for (const entry of Object.values(group)) {
      if (entry.en === path || entry.fi === path) return true;
    }
  }
  return posts.some((p) =>
    (["en", "fi"] as const).some((l) => `${pages.insights[l]}${p.slug[l]}/` === path),
  );
}

/** True when the pathname is the given page (for aria-current). */
export function isCurrent(pathname: string, href: string): boolean {
  return !href.includes("#") && normalise(pathname) === normalise(href);
}

/** The id of a home page section, from its anchor (for example "tiimit"). */
export function anchorId(key: keyof typeof anchors, locale: Locale): string {
  return anchors[key][locale].split("#")[1];
}
