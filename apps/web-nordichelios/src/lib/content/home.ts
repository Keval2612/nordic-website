import type { ProofItem } from "@/components/blocks/proof-strip";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Home page copy (docs/content/nordic-prototype-copy.md, section 2).
 * Prototype copy, replaced by the Nordic SEO/GEO content file (PRD 8.6).
 * Every figure uses the PRD 2.4 placeholder form [Demo]. The direct answer
 * ends at "Helios Group." because the office is not confirmed (copy file
 * 2.2). Finnish strings are drafts [FI review]; copy-file strings with no
 * Finnish version stay English and are marked lang="en".
 */

type Card = { title: string; text: string; link: string };

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  answer: string;
  /** Set when the answer is English on a Finnish page. */
  answerLang?: "en";
  primary: string;
  secondary: string;
  proofTitle: string;
  proof: ProofItem[];
  intentsTitle: string;
  teamCard: Card;
  consultingCard: Card;
  aiStrip: { title: string; text: string };
  consultingTitle: string;
  consultingIntro: string;
  consultingGroups: { title: string; items: string[] }[];
  howTitle: string;
  howIntro: string;
  howSteps: { title: string; text: string }[];
  leadBlock: { title: string; text: string };
  referencesTitle: string;
  referencesIntro: string;
  allReferences: string;
  insightsTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  closingText: string;
  closingButton: string;
};

const enProof: ProofItem[] = [
  { figure: "XX+", label: "developers [Demo]", highlight: true },
  { figure: "X weeks", label: "to start [Demo]" },
  { figure: "XX", label: "countries served [Demo]" },
  {
    figure: "XX %",
    label: "outcome [Demo],",
    link: { href: pages.references.en, label: "read the story" },
  },
];

const fiProof: ProofItem[] = [
  { figure: "XX+", label: "kehittäjää [Demo]", highlight: true },
  { figure: "X viikkoa", label: "aloitukseen [Demo]" },
  { figure: "XX", label: "maata [Demo]" },
  {
    figure: "XX %",
    label: "tulos [Demo],",
    link: { href: pages.references.fi, label: "lue tarina" },
  },
];

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    metaTitle: "Software teams for Nordic companies | Nordic Helios",
    metaDescription:
      "Dedicated software teams and tech consulting for Nordic companies: a Nordic architect and project manager, plus a remote team in India.",
    eyebrow: "Nordic lead, remote team in India",
    h1: "Software teams for Nordic companies, led by a Nordic architect",
    answer:
      "Nordic Helios is a Finnish-Indian software company. We build dedicated software teams and give tech consulting to Nordic companies. Each team pairs a Nordic technical architect and project manager with a remote team in India that you choose. Nordic Helios is part of Helios Group.",
    primary: "Build your team",
    secondary: "Book a call",
    proofTitle: "Nordic Helios in numbers",
    proof: enProof,
    intentsTitle: "What do you need?",
    teamCard: {
      title: "A dedicated software team",
      text: "Choose the roles you need. We put together a remote team in India, led by a Nordic technical architect and project manager.",
      link: "Build your team",
    },
    consultingCard: {
      title: "Tech consulting",
      text: "We help you choose technologies that fit your needs, whether you want to reach the market faster or lower your IT costs.",
      link: "See consulting topics",
    },
    aiStrip: {
      title: "AI-assisted engineering and data",
      text: "How our teams use AI-assisted engineering and data work. Text to follow from the Nordic content file. [Copy]",
    },
    consultingTitle: "Tech consulting: choosing the right technology",
    consultingIntro: "We help you choose technologies that suit your needs.",
    consultingGroups: [
      {
        title: "Reach the market faster",
        items: [
          "Backend-as-a-service",
          "Low-code and no-code development",
          "Integration with third-party tools and platforms",
        ],
      },
      {
        title: "Lower your IT costs",
        items: [
          "Migration from a monolith to serverless or microservices",
          "DevOps services",
          "CI/CD for your platform or product",
        ],
      },
    ],
    howTitle: "How the hybrid model works",
    howIntro:
      "The hybrid model is how we close the cultural, communication and quality gaps that often come with remote development.",
    howSteps: [
      {
        title: "A Nordic technical architect and project manager",
        text: "Your Nordic lead plans the work with you and leads the remote team.",
      },
      {
        title: "A remote team in India that you choose",
        text: "You pick the people for your team. They work with your Nordic lead from day one.",
      },
      {
        title: "A start in as little as X weeks",
        text: "A team can be ready to start in as little as X weeks [Demo].",
      },
    ],
    leadBlock: {
      title: "Your Nordic lead",
      text: "A named Nordic lead with photo, role and languages goes here once a person agrees to be shown. [Verify]",
    },
    referencesTitle: "References",
    referencesIntro:
      "Work delivered by Helios teams. Full stories live on heliossolutions.co; clients are not named until they agree.",
    allReferences: "See all references",
    insightsTitle: "Insights",
    faqTitle: "Questions buyers ask",
    faq: [
      {
        q: "What is the hybrid model?",
        a: "A Nordic technical architect and project manager leads a remote team in India that you choose. The model is how Nordic Helios closes the cultural, communication and quality gaps of remote development.",
      },
      { q: "How quickly can a team start?", a: "In as little as X weeks. [Demo]" },
      {
        q: "Which roles can I add to my team?",
        a: "Business analysts, UI/UX designers, technical architects, backend, frontend, full-stack and mobile developers, testers and DevOps engineers.",
      },
      {
        q: "What does your tech consulting cover?",
        a: "Choosing technologies that fit your needs. For a faster go-to-market: backend-as-a-service, low-code and no-code development, and third-party integrations. For lower IT costs: moving from a monolith to serverless or microservices, DevOps services and CI/CD.",
      },
    ],
    closingTitle: "Let's meet and talk about your IT needs",
    closingText: "Tell us what you need. We will get back to you to arrange a call or a meeting.",
    closingButton: "Book a call",
  },
  fi: {
    metaTitle: "Ohjelmistotiimit pohjoismaisille yrityksille | Nordic Helios",
    metaDescription:
      "Omat ohjelmistotiimit ja teknologiakonsultointi pohjoismaisille yrityksille: pohjoismainen arkkitehti ja projektipäällikkö sekä etätiimi Intiassa.",
    eyebrow: "Pohjoismainen vetäjä, etätiimi Intiassa",
    h1: "Ohjelmistotiimit pohjoismaisille yrityksille, pohjoismaisen arkkitehdin johdolla",
    // The copy file has no Finnish direct answer: it stays English (PRD 8.5).
    answer:
      "Nordic Helios is a Finnish-Indian software company. We build dedicated software teams and give tech consulting to Nordic companies. Each team pairs a Nordic technical architect and project manager with a remote team in India that you choose. Nordic Helios is part of Helios Group.",
    answerLang: "en",
    primary: "Kokoa tiimisi",
    secondary: "Varaa puhelu",
    proofTitle: "Nordic Helios lukuina",
    proof: fiProof,
    intentsTitle: "Mitä tarvitset?",
    teamCard: {
      title: "Oma ohjelmistotiimi",
      text: "Valitse tarvitsemasi roolit. Kokoamme etätiimin Intiaan, ja sitä johtavat pohjoismainen tekninen arkkitehti ja projektipäällikkö.",
      link: "Kokoa tiimisi",
    },
    consultingCard: {
      title: "Teknologiakonsultointi",
      text: "Autamme valitsemaan tarpeisiisi sopivat teknologiat, halusitpa nopeammin markkinoille tai pienemmät IT-kustannukset.",
      link: "Katso konsultoinnin aiheet",
    },
    aiStrip: {
      title: "Tekoälyavusteinen ohjelmistokehitys ja data",
      text: "Miten tiimimme käyttävät tekoälyavusteista kehitystä ja dataa. Teksti tulee pohjoismaisesta sisältötiedostosta. [Copy]",
    },
    consultingTitle: "Teknologiakonsultointi: oikeat teknologiat tarpeeseesi",
    consultingIntro: "Autamme valitsemaan tarpeisiisi sopivat teknologiat.",
    consultingGroups: [
      {
        title: "Nopeammin markkinoille",
        items: [
          "Backend palveluna (BaaS)",
          "Low-code- ja no-code-kehitys",
          "Integraatiot kolmansien osapuolten työkaluihin ja alustoihin",
        ],
      },
      {
        title: "Pienemmät IT-kustannukset",
        items: [
          "Siirtymä monoliitista serverless- tai mikropalveluarkkitehtuuriin",
          "DevOps-palvelut",
          "CI/CD alustallesi tai tuotteellesi",
        ],
      },
    ],
    howTitle: "Näin hybridimalli toimii",
    howIntro:
      "Hybridimallilla kurotamme umpeen kulttuuriin, viestintään ja laatuun liittyvät kuilut, jotka usein seuraavat etäkehitystä.",
    howSteps: [
      {
        title: "Pohjoismainen tekninen arkkitehti ja projektipäällikkö",
        text: "Pohjoismainen vetäjäsi suunnittelee työn kanssasi ja johtaa etätiimiä.",
      },
      {
        title: "Valitsemasi etätiimi Intiassa",
        text: "Sinä valitset tiimisi jäsenet. He työskentelevät vetäjäsi kanssa ensimmäisestä päivästä alkaen.",
      },
      {
        title: "Aloitus jopa X viikossa",
        text: "Tiimi voi olla valmis aloittamaan jopa X viikossa [Demo].",
      },
    ],
    leadBlock: {
      title: "Pohjoismainen vetäjäsi",
      text: "Tähän tulee nimetty pohjoismainen vetäjä kuvan, roolin ja kielten kanssa, kun henkilö on antanut luvan. [Verify]",
    },
    referencesTitle: "Referenssit",
    referencesIntro:
      "Helios-tiimien toteuttamia töitä. Koko tarinat ovat sivustolla heliossolutions.co; asiakkaita ei nimetä ilman lupaa.",
    allReferences: "Kaikki referenssit",
    insightsTitle: "Artikkelit",
    faqTitle: "Usein kysyttyä",
    faq: [
      {
        q: "Mikä on hybridimalli?",
        a: "Pohjoismainen tekninen arkkitehti ja projektipäällikkö johtaa valitsemaasi etätiimiä Intiassa. Mallilla Nordic Helios kuroo umpeen etäkehityksen kulttuuriin, viestintään ja laatuun liittyvät kuilut.",
      },
      { q: "Kuinka nopeasti tiimi voi aloittaa?", a: "Jopa X viikossa. [Demo]" },
      {
        q: "Mitä rooleja voin lisätä tiimiini?",
        a: "Liiketoiminta-analyytikoita, UI/UX-suunnittelijoita, teknisiä arkkitehtejä, backend-, frontend-, full-stack- ja mobiilikehittäjiä, testaajia ja DevOps-insinöörejä.",
      },
      {
        q: "Mitä teknologiakonsultointi kattaa?",
        a: "Tarpeisiisi sopivien teknologioiden valinnan. Nopeammin markkinoille: backend palveluna, low-code- ja no-code-kehitys sekä integraatiot. Pienemmät IT-kustannukset: siirtymä monoliitista serverless- tai mikropalveluihin, DevOps-palvelut ja CI/CD.",
      },
    ],
    closingTitle: "Tavataan ja keskustellaan IT-tarpeistasi",
    closingText:
      "Kerro, mitä tarvitset. Otamme yhteyttä ja sovimme puhelun tai tapaamisen. [FI review]",
    closingButton: "Varaa puhelu",
  },
};
