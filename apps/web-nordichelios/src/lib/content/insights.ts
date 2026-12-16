import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * [Demo] Insights posts (PRD 6.7.1): three Nordic adaptations of live
 * Helios articles. Titles are the PRD demo titles; Finnish titles,
 * standfirsts and takeaways are drafts [FI review]. Dates are placeholders
 * (rule 5). Bodies are in insights-bodies.ts.
 */

type L = Record<Locale, string>;

export type PostId = "privacy-first-ai" | "ai-native-development" | "data-quality-first";

export type PostMeta = {
  id: PostId;
  slug: L;
  topic: L;
  title: L;
  standfirst: L;
  readingTime: L;
  takeaways: Record<Locale, string[]>;
  source: { title: string; date: string; href: string };
  /** Related reference story (PRD 6.3.3 two-way linking). */
  relatedStory?: 1 | 4;
};

/** Newest first. */
export const posts: PostMeta[] = [
  {
    id: "privacy-first-ai",
    slug: {
      en: "privacy-first-ai-nordic-health-public-services",
      fi: "yksityisyys-edella-tekoaly-terveys-ja-julkiset-palvelut",
    },
    topic: { en: "Privacy and AI", fi: "Yksityisyys ja tekoäly" },
    title: {
      en: "Privacy-first AI for Nordic health and public services",
      fi: "Yksityisyys edellä: tekoäly pohjoismaisissa terveys- ja julkisissa palveluissa",
    },
    standfirst: {
      en: "In health and public services, AI only earns its place if people can trust what happens to their data. Here is how to design for that from the first sprint.",
      fi: "Terveys- ja julkisissa palveluissa tekoäly ansaitsee paikkansa vain, jos ihmiset voivat luottaa siihen, mitä heidän tiedoilleen tapahtuu. Näin se suunnitellaan ensimmäisestä sprintistä alkaen.",
    },
    readingTime: { en: "X min read", fi: "Lukuaika X min" },
    takeaways: {
      en: [
        "Build privacy into the architecture from the start, instead of adding it when a regulator asks.",
        "Give every AI use case a named owner, watch for bias and keep decisions traceable.",
        "Keep sensitive data where it lives: federated learning and local processing reduce exposure.",
        "Make remote-team access to sensitive data explicit, logged and reviewed [Verify: delivery practice].",
      ],
      fi: [
        "Rakenna yksityisyys arkkitehtuuriin alusta asti, älä vasta viranomaisen kysyessä.",
        "Anna jokaiselle tekoälyn käyttötapaukselle nimetty omistaja, seuraa vinoumia ja pidä päätökset jäljitettävinä.",
        "Pidä arkaluonteinen data paikallaan: hajautettu oppiminen ja paikallinen käsittely vähentävät altistusta.",
        "Tee etätiimin pääsyoikeuksista selkeät, lokitetut ja tarkastetut [Verify: toimitustapa].",
      ],
    },
    source: {
      title: "Privacy-First AI: The Competitive Edge For Regulated Industries",
      date: "2 March 2026",
      href: "https://www.heliossolutions.co/blog/privacy-first-ai-the-competitive-edge-for-regulated-industries/",
    },
    relatedStory: 1,
  },
  {
    id: "ai-native-development",
    slug: {
      en: "ai-native-development-nordic-lead-remote-team",
      fi: "tekoalynatiivi-ohjelmistokehitys-pohjoismainen-vetaja-ja-etatiimi",
    },
    topic: { en: "Delivery model", fi: "Toimitusmalli" },
    title: {
      en: "AI-native development with a Nordic lead and a remote team",
      fi: "Tekoälynatiivi ohjelmistokehitys: pohjoismainen vetäjä ja etätiimi",
    },
    standfirst: {
      en: "AI tools change how code gets written. They do not change who is accountable for it. What that means when your lead sits in the Nordics and your team in India.",
      fi: "Tekoälytyökalut muuttavat tapaa, jolla koodia kirjoitetaan, mutta eivät sitä, kuka siitä vastaa. Mitä tämä tarkoittaa, kun vetäjä on Pohjoismaissa ja tiimi Intiassa.",
    },
    readingTime: { en: "X min read", fi: "Lukuaika X min" },
    takeaways: {
      en: [
        "AI-native means AI is part of every stage of the work, not a plug-in for writing code faster.",
        "The Nordic lead owns the intent: what to build, why, and what good looks like.",
        "Review, testing and security checks matter more, not less, when code is generated.",
        "Start with one team, one workflow and a clear measure before you scale.",
      ],
      fi: [
        "Tekoälynatiivi tarkoittaa, että tekoäly on mukana työn jokaisessa vaiheessa, ei vain koodin kirjoittamisen nopeuttajana.",
        "Pohjoismainen vetäjä omistaa tavoitteen: mitä rakennetaan, miksi ja miltä hyvä lopputulos näyttää.",
        "Katselmointi, testaus ja tietoturvatarkistukset korostuvat, kun koodia generoidaan.",
        "Aloita yhdellä tiimillä, yhdellä työnkululla ja selkeällä mittarilla ennen laajentamista.",
      ],
    },
    source: {
      title: "AI-Native Development: The Next Evolution of Software Engineering",
      date: "2 February 2026",
      href: "https://www.heliossolutions.co/blog/ai-native-development-the-next-evolution-of-software-engineering/",
    },
  },
  {
    id: "data-quality-first",
    slug: {
      en: "data-quality-first-finnish-industrial-data-ai",
      fi: "datan-laatu-ensin-teollisuuden-data-tekoalya-varten",
    },
    topic: { en: "Data and AI", fi: "Data ja tekoäly" },
    title: {
      en: "Data quality first: getting Finnish industrial data ready for AI",
      fi: "Datan laatu ensin: teollisuuden data valmiiksi tekoälyä varten",
    },
    standfirst: {
      en: "Most industrial AI projects stall on the data, not the model. A practical order of work for machine data, ownership and quality checks.",
      fi: "Useimmat teollisuuden tekoälyhankkeet pysähtyvät dataan, eivät malliin. Käytännöllinen työjärjestys konedatalle, omistajuudelle ja laaduntarkistuksille.",
    },
    readingTime: { en: "X min read", fi: "Lukuaika X min" },
    takeaways: {
      en: [
        "A model is only as reliable as the data it learns from.",
        "Check accuracy, completeness, consistency, timeliness and uniqueness before training.",
        "Agree who owns each machine data source [Verify: Nordic angle, not in the source].",
        "Keep people in the loop: human review catches what automated checks miss.",
      ],
      fi: [
        "Malli on vain niin luotettava kuin data, josta se oppii.",
        "Tarkista tarkkuus, kattavuus, johdonmukaisuus, ajantasaisuus ja ainutkertaisuus ennen opettamista.",
        "Sovi jokaisen konedatalähteen omistaja [Verify: pohjoismainen näkökulma, ei lähteessä].",
        "Pidä ihmiset mukana: ihmisen tarkastus löytää sen, minkä automaatio ohittaa.",
      ],
    },
    source: {
      title: "The Data Foundation: Why Data Quality is Crucial for AI/ML Success",
      date: "13 March 2025",
      href: "https://www.heliossolutions.co/blog/the-data-foundation-why-data-quality-is-crucial-for-ai-ml-success/",
    },
    relatedStory: 4,
  },
];

export function postHref(post: PostMeta, locale: Locale): string {
  return `${pages.insights[locale]}${post.slug[locale]}/`;
}

export function postById(id: PostId): PostMeta {
  return posts.find((p) => p.id === id)!;
}

export function postBySlug(slug: string, locale: Locale): PostMeta | undefined {
  return posts.find((p) => p.slug[locale] === slug);
}

/** Shared Insights UI strings (PRD 8.5 where listed). */
export const insightsUi: Record<
  Locale,
  {
    title: string;
    intro: string;
    allInsights: string;
    date: string;
    byline: string;
    author: string;
    authorNote: string;
    adaptedFrom: string;
    inEnglish: string;
    opensSite: string;
    toc: string;
    inBrief: string;
    sources: string;
    sourcePublisher: string;
    relatedReference: string;
    fiNote: string;
    breadcrumb: string;
    home: string;
  }
> = {
  en: {
    title: "Insights",
    intro:
      "How we think about software teams, data and AI, written for Nordic companies. Each post is adapted from a Helios Solutions article.",
    allInsights: "All insights",
    date: "DD Month YYYY",
    byline: "Reviewed by the Nordic Helios editorial team",
    author: "Nordic Helios editorial team",
    authorNote:
      "Posts are adapted from Helios Solutions articles for Nordic readers and reviewed by our editorial team before publishing. [Demo]",
    adaptedFrom: "Adapted from Helios Solutions:",
    inEnglish: "",
    opensSite: "(opens heliossolutions.co)",
    toc: "On this page",
    inBrief: "In brief",
    sources: "Sources",
    sourcePublisher: "Helios Solutions",
    relatedReference: "Related reference",
    fiNote: "",
    breadcrumb: "Breadcrumb",
    home: "Home",
  },
  fi: {
    title: "Artikkelit",
    intro:
      "Ajatuksiamme ohjelmistotiimeistä, datasta ja tekoälystä pohjoismaisille yrityksille. Jokainen artikkeli on muokattu Helios Solutionsin artikkelista.",
    allInsights: "Kaikki artikkelit",
    date: "PP.KK.VVVV",
    byline: "Tarkastanut Nordic Heliosin toimitus",
    author: "Nordic Heliosin toimitus",
    authorNote:
      "Artikkelit on muokattu Helios Solutionsin artikkeleista pohjoismaisille lukijoille, ja toimituksemme tarkastaa ne ennen julkaisua. [Demo]",
    adaptedFrom: "Muokattu Helios Solutionsin artikkelista:",
    inEnglish: "(englanniksi)",
    opensSite: "(avaa sivuston heliossolutions.co)",
    toc: "Tällä sivulla",
    inBrief: "Lyhyesti",
    sources: "Lähteet",
    sourcePublisher: "Helios Solutions",
    relatedReference: "Aiheeseen liittyvä referenssi",
    fiNote: "Suomenkielinen teksti tulossa. Alla artikkeli englanniksi.",
    breadcrumb: "Murupolku",
    home: "Etusivu",
  },
};
