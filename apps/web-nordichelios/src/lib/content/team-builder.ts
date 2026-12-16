import type { Intent } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";

/*
 * Team-builder strings (PRD 8.5, copy file section 3.2). Finnish strings are
 * drafts [FI review]. Consulting topics follow the copy file (Proposed,
 * PRD 11.1 P-S17); the country list is a short demo list (P-S18).
 */

export type StepKey = "need" | "team" | "consulting" | "timing" | "about" | "send";

type Opt = { value: string; label: string };

export type TeamBuilderStrings = {
  title: string;
  intro: string;
  step: (n: number, total: number) => string;
  stepNames: Record<StepKey, string>;
  needLegend: string;
  intents: Record<Intent, string>;
  teamSize: string;
  sizes: Opt[];
  roles: string;
  roleOptions: Opt[];
  topic: string;
  topics: Opt[];
  start: string;
  starts: Opt[];
  aboutLegend: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  countryPlaceholder: string;
  countries: Opt[];
  defaultCountry: string;
  message: string;
  messageCount: (n: number) => string;
  privacyBefore: string;
  privacyLink: string;
  marketing: string;
  summary: string;
  next: string;
  back: string;
  send: string;
  sending: string;
  change: string;
  liveSending: string;
  errSummary: (n: number) => string;
  err: {
    required: string;
    name: string;
    email: string;
    company: string;
    phone: string;
    country: string;
    message: string;
    privacy: string;
  };
  successTitle: string;
  successText: string;
  successNote: string;
  successLink: string;
  startAgain: string;
  notGiven: string;
};

export const teamBuilderStrings: Record<Locale, TeamBuilderStrings> = {
  en: {
    title: "Build your dedicated team",
    intro: "Tell us what you need in a few short steps. We will get back to you.",
    step: (n, total) => `Step ${n} of ${total}`,
    stepNames: {
      need: "Need",
      team: "Team",
      consulting: "Consulting",
      timing: "Timing",
      about: "About you",
      send: "Send",
    },
    needLegend: "What do you need?",
    intents: { team: "A dedicated team", consulting: "Tech consulting", general: "Something else" },
    teamSize: "How many people do you need?",
    sizes: [
      { value: "1-2", label: "1 to 2 people" },
      { value: "3-5", label: "3 to 5 people" },
      { value: "6-10", label: "6 to 10 people" },
      { value: "10+", label: "More than 10 people" },
    ],
    roles: "Which roles do you need? (optional)",
    roleOptions: [
      { value: "business-analyst", label: "Business analyst" },
      { value: "ux-designer", label: "UI/UX designer" },
      { value: "architect", label: "Technical architect" },
      { value: "backend", label: "Backend developer" },
      { value: "frontend", label: "Frontend developer" },
      { value: "fullstack", label: "Full-stack developer" },
      { value: "mobile", label: "Mobile developer" },
      { value: "tester", label: "Tester" },
      { value: "devops", label: "DevOps engineer" },
    ],
    topic: "What would you like help with?",
    topics: [
      { value: "choosing", label: "Choosing technologies" },
      { value: "faster", label: "Reaching the market faster" },
      { value: "costs", label: "Lowering IT costs" },
      { value: "other", label: "Something else" },
    ],
    start: "When would you like to start?",
    starts: [
      { value: "soon", label: "Within X weeks [Demo]" },
      { value: "months", label: "In 1 to 3 months" },
      { value: "later", label: "Later" },
      { value: "unsure", label: "Not sure yet" },
    ],
    aboutLegend: "About you",
    name: "Full name",
    email: "Work email",
    company: "Company",
    phone: "Phone (optional)",
    country: "Country",
    countryPlaceholder: "Choose a country",
    countries: [
      { value: "FI", label: "Finland" },
      { value: "SE", label: "Sweden" },
      { value: "NO", label: "Norway" },
      { value: "DK", label: "Denmark" },
      { value: "IS", label: "Iceland" },
      { value: "EE", label: "Estonia" },
      { value: "DE", label: "Germany" },
      { value: "NL", label: "Netherlands" },
      { value: "GB", label: "United Kingdom" },
      { value: "other", label: "Other country" },
    ],
    defaultCountry: "",
    message: "Message (optional)",
    messageCount: (n) => `${n.toLocaleString("en-GB")} of 2,000 characters`,
    privacyBefore: "I have read the ",
    privacyLink: "privacy notice",
    marketing: "Send me news and event invitations from Nordic Helios (optional)",
    summary: "Check your answers",
    next: "Next",
    back: "Back",
    send: "Send",
    sending: "Sending…",
    change: "Change",
    liveSending: "Sending your request",
    errSummary: (n) => (n === 1 ? "There is 1 problem" : `There are ${n} problems`),
    err: {
      required: "Choose one option",
      name: "Enter your full name",
      email: "Enter a work email, like name@company.fi",
      company: "Enter your company name",
      phone: "Enter a phone number with digits only, a leading + is allowed",
      country: "Choose a country",
      message: "Shorten your message to 2,000 characters or fewer",
      privacy: "Tick the box to confirm you have read the privacy notice",
    },
    successTitle: "Thank you. We have your request.",
    successText: "We will get back to you [Verify: response time].",
    successNote: "Prototype: nothing was sent or stored.",
    successLink: "See references while you wait",
    startAgain: "Start again",
    notGiven: "Not given",
  },
  fi: {
    title: "Kokoa oma kehitystiimisi",
    intro: "Kerro tarpeistasi muutamassa lyhyessä vaiheessa. Palaamme asiaan pian.",
    step: (n, total) => `Vaihe ${n}/${total}`,
    stepNames: {
      need: "Tarve",
      team: "Tiimi",
      consulting: "Konsultointi",
      timing: "Aikataulu",
      about: "Tietoa sinusta",
      send: "Lähetä",
    },
    needLegend: "Mitä tarvitset?",
    intents: {
      team: "Oma kehitystiimi",
      consulting: "Teknologiakonsultointi",
      general: "Jotain muuta",
    },
    teamSize: "Montako henkeä tarvitset?",
    sizes: [
      { value: "1-2", label: "1-2 henkeä" },
      { value: "3-5", label: "3-5 henkeä" },
      { value: "6-10", label: "6-10 henkeä" },
      { value: "10+", label: "Yli 10 henkeä" },
    ],
    roles: "Mitä rooleja tarvitset? (vapaaehtoinen)",
    roleOptions: [
      { value: "business-analyst", label: "Liiketoiminta-analyytikko" },
      { value: "ux-designer", label: "UI/UX-suunnittelija" },
      { value: "architect", label: "Tekninen arkkitehti" },
      { value: "backend", label: "Backend-kehittäjä" },
      { value: "frontend", label: "Frontend-kehittäjä" },
      { value: "fullstack", label: "Full-stack-kehittäjä" },
      { value: "mobile", label: "Mobiilikehittäjä" },
      { value: "tester", label: "Testaaja" },
      { value: "devops", label: "DevOps-insinööri" },
    ],
    topic: "Missä tarvitset apua?",
    topics: [
      { value: "choosing", label: "Teknologiavalinnat" },
      { value: "faster", label: "Nopeammin markkinoille" },
      { value: "costs", label: "IT-kustannusten pienentäminen" },
      { value: "other", label: "Jotain muuta" },
    ],
    start: "Milloin haluaisit aloittaa?",
    starts: [
      { value: "soon", label: "X viikon sisällä [Demo]" },
      { value: "months", label: "1-3 kuukauden kuluttua" },
      { value: "later", label: "Myöhemmin" },
      { value: "unsure", label: "En ole vielä varma" },
    ],
    aboutLegend: "Tietoa sinusta",
    name: "Koko nimi",
    email: "Työsähköposti",
    company: "Yritys",
    phone: "Puhelin (vapaaehtoinen)",
    country: "Maa",
    countryPlaceholder: "Valitse maa",
    countries: [
      { value: "FI", label: "Suomi" },
      { value: "SE", label: "Ruotsi" },
      { value: "NO", label: "Norja" },
      { value: "DK", label: "Tanska" },
      { value: "IS", label: "Islanti" },
      { value: "EE", label: "Viro" },
      { value: "DE", label: "Saksa" },
      { value: "NL", label: "Alankomaat" },
      { value: "GB", label: "Iso-Britannia" },
      { value: "other", label: "Muu maa" },
    ],
    defaultCountry: "FI",
    message: "Viesti (vapaaehtoinen)",
    messageCount: (n) => `${n}/2 000 merkkiä`,
    privacyBefore: "Olen lukenut ",
    privacyLink: "tietosuojaselosteen",
    marketing: "Haluan saada tietoa Nordic Helios -uutisista ja -tapahtumista (vapaaehtoinen)",
    summary: "Tarkista vastauksesi",
    next: "Seuraava",
    back: "Takaisin",
    send: "Lähetä",
    sending: "Lähetetään…",
    change: "Muuta",
    liveSending: "Pyyntöäsi lähetetään",
    errSummary: (n) => (n === 1 ? "Lomakkeessa on 1 virhe" : `Lomakkeessa on ${n} virhettä`),
    err: {
      required: "Valitse yksi vaihtoehto",
      name: "Anna koko nimesi",
      email: "Anna työsähköposti, esimerkiksi nimi@yritys.fi",
      company: "Anna yrityksesi nimi",
      phone: "Anna puhelinnumero numeroina, alussa saa olla +",
      country: "Valitse maa",
      message: "Lyhennä viesti enintään 2 000 merkkiin",
      privacy: "Vahvista rastilla, että olet lukenut tietosuojaselosteen",
    },
    successTitle: "Kiitos. Saimme pyyntösi.",
    successText: "Olemme sinuun yhteydessä [Verify: vastausaika].",
    successNote: "Prototyyppi: mitään ei lähetetty eikä tallennettu.",
    successLink: "Katso referenssit odotellessasi",
    startAgain: "Aloita alusta",
    notGiven: "Ei annettu",
  },
};
