# Nordic Helios frontend revamp

This folder is the working space for the Nordic Helios (nordichelios.com) frontend revamp. The first deliverable is a PRD. Code comes later, inside the group Next.js monorepo as `apps/web-nordichelios`.

## Source documents in `docs/reference/` (read before any PRD or design work)

| File | What it holds | Authority |
|---|---|---|
| `docs/reference/Helios websites website-wise phase delivery plan*.md` | Phases, target site map, launch scope for Nordic Helios (Website 1) | Highest for scope and pages |
| `docs/reference/HELIOS_GROUP_WEB_ECOSYSTEM_ARCHITECTURE*.md` | Stack, monorepo, tokens, components, SEO, i18n, NFRs | Highest for tech decisions |
| `docs/reference/Helios brand kit v0.1.html` | Masterbrand palette, type, logo rules, UI tokens, voice, naming | Proposal (v0.1), source of the Helios "secondary" layer |
| `docs/reference/helios-inspiration-board.html` | Audit of current sites, 12 reference sites, six design moves | Direction, not spec |

The four source files are kept locally in `docs/reference/` and are not committed (see `.gitignore`). Research and PRD outputs go in `docs/`. Never edit the four source files.

## What is already decided (do not re-open)

- Stack: Next.js App Router, React Server Components, TypeScript strict, Tailwind CSS v4, DTCG design tokens to CSS variables, Radix or React Aria primitives.
- One shared design system. Each brand gets its own token theme. Header, footer and signature sections are brand-owned; primitives and blocks are shared.
- Languages: English and Finnish. Finnish under `/fi/`. Correct `hreflang`. Old `?lang=fi` and `/ota-yhteytta/` 301 to the new Finnish pages.
- Launch scope (P1): Home (EN, FI), Contact (EN, FI), case-study references, privacy/cookies/terms, 404/410. AI & data services page is P2, after launch.
- Redirects: `/test-home/` to home, `/contact-us-copy/` to contact, `/ota-yhteytta/` to Finnish contact.
- Main conversion: the team-builder flow (engagement type, team size, start timing, contact details, consent) into the shared lead service. Intents: team, consulting, general.
- Case studies: each story lives once on heliossolutions.co. Nordic Helios shows a reference card that links to the canonical, or later a Finnish derivative with its own canonical. Never a straight copy. Pick 3 to 5 stories that fit Nordic buyers. The patient-records story with Nordic e-ID login is a named candidate.
- **Blog (added 16 Dec 2026 by the project owner, in the current Nordic build).** The delivery plan puts Nordic articles in Phase 6, but the owner has added a blog page to this build. How it works: an AI agent takes a Helios article and adapts it into a Nordic-style version for the Nordic blog. The same model will later serve other brands (Swiss Helios with a DACH touch, Marici with a US touch). In the architecture's terms, each adapted post is a **derivative** (section 14.6): owned by Nordic Helios, own canonical URL, materially reframed for Nordic readers, attributed to the source, never a verbatim copy (section 15.3). Human approval before publishing (Mode A), native Finnish review for FI versions. Use the shared ArticleLayout, TOC, AuthorCard, KeyTakeaways and SourceList blocks (section 10.4).
- Common "Part of Helios Group" footer component, with Nordic-specific wording (not an identical footer).
- Quality bars: WCAG 2.2 AA, LCP at most 2.5 s, CLS at most 0.1, INP at most 200 ms on mobile. Consent before any analytics.
- Facts: use only facts from the group facts sheet. Anything else is marked `[Verify]`. Known conflicts: 200+ vs 150+ developers, company age (12 / 14+ / founded 2006).

## The design brief for this project

- **Updated 16 Dec 2026 by the project owner:** the base theme is the Helios theme from the brand kit. A Finnish / Nordic touch is added on top. See `docs/research/finnish-touch-colour-brief.md` for the proposed touch tokens and rules. If the PRD's brand section does not carry the Nordic touch clearly, add it from that file.
- **Nordic touch.** Spacing, restraint, imagery and a few nature-based tokens (Frost, Birch, Pine, Aurora) make the site read as a Nordic B2B technology company. Base every choice on `docs/research/`, not on assumptions.
- **Base: Helios.** The site is visibly part of the group. Use brand kit v0.1:
  - Helios Navy `#00334C`, Helios Red `#C8372A` (white text 5.2:1), Sun Amber `#F5A623` (highlight only, never text on white), Ink `#0B1F2A`, Slate `#5A6B74`, Mist `#F4F7F8`, Signal Teal `#0E6E8C`.
  - Montserrat (display) and Inter (body/UI) are the group pair.
  - Sun mark, 8px control radius, 3px amber focus ring, line icons at 1.75px stroke.
  - Endorsement line and the "Part of Helios Group" footer.
- **Do not** make it a translated clone of Helios Benelux. The architecture and the delivery plan both list this as a risk.
- Six moves from the inspiration board apply: one promise per page, big sentence-case type with space, the sun as light not clip art, proof as numbers with links, real people and offices, a conversational way in.

## Known conflicts (raise them in every PRD, never resolve silently)

1. **Brand name.** Delivery plan, architecture and the live domain say "Nordic Helios". Brand kit v0.1 proposes "Helios Nordic". Use "Nordic Helios" in drafts and list the choice as an open decision.
2. **How Nordic the palette is.** Brand kit v0.1 makes regional sites a locale of Helios (same logo, Helios colours). The brief keeps the Helios base and adds a Finnish touch. The PRD must list each added token as Proposed and say which brand kit rule it extends.
3. **Positioning vs Helios Benelux.** Both sell the hybrid model, the 3-week start and the team-builder today. The PRD proposes what is Nordic-specific (Finnish-Indian delivery, Nordic architect plus remote team, Nordic industries and language) and what is shared.
4. **Office details.** Not confirmed. Default to group contact details and mark `[Verify]`.

## Current site, for reference (from the December 2026 audit)

- Two real pages, plus a test homepage and a copied contact page that are indexable.
- Primary `#202123`, accent `#FF2920`, Roboto, white wordmark with a red/yellow swirl, 5px buttons.
- Same theme folder and much of the same copy as Helios Benelux.
- No case studies, no named clients, no AI or data offer.

## Writing rules for every document in this folder

- No em dashes. Use commas, colons or full stops.
- Short, direct sentences. No filler, no buzzwords ("cutting-edge", "one-stop shop", "synergy", "best-in-class").
- UK spelling, sentence case headings.
- Every claim about a third-party site carries its URL and the date it was checked.
- Never invent hex values, font names, metrics or client names. If a value cannot be confirmed, write `[Verify]`.
- Stay faithful to the source documents. If you propose something new, label it **Proposed** and say which source it extends or departs from.

## Workflow

1. `/nordic-research` collects Nordic B2B design research into `docs/research/`.
2. `/nordic-prd` writes the PRD into `docs/prd/` from the sources and the research.
3. `/prd-review` checks the PRD against the sources and lists gaps and conflicts.
4. Only after the PRD is approved: design tokens, then components, then pages.

Use Plan mode for anything that changes more than one file.
