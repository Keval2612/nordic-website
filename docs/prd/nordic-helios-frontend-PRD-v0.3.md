# Nordic Helios frontend PRD

| Field | Value |
|---|---|
| Version | v0.3 |
| Status | Draft |
| Date | 16 December 2026 |
| Previous versions | v0.1 and v0.2, kept unchanged in `docs/prd/` for comparison |
| Scope of this version | A front-end prototype of the revamp, for senior approval. No deployment, no live backend, demo content only (section 1). |
| Owner | Nordic Helios owner `[Verify: name]` |
| Reviewers | Nordic Helios owner, group brand lead, frontend lead, SEO, accessibility |
| Sources | Delivery plan (Website 1), architecture blueprint v0.9, brand kit v0.1, inspiration board, `docs/research/nordic-b2b-design-research.md`, `docs/research/finnish-touch-colour-brief.md`, raw research files Run A and Run B |
| Approved direction for this draft | Palette Direction A plus the Finnish touch (approved by the project owner in chat, 16 December 2026). The defaults in section 11 apply until each decision is taken. |

Conventions used in this document:

- **Proposed** marks anything new. It names the source it extends or departs from.
- `[Verify]` marks a fact that is not on the group facts sheet or not yet confirmed.
- `[Copy]` marks text the content owner must write for the production build.
- `[Demo]` marks dummy or demo content used only in the prototype.
- `[FI review]` marks a draft Finnish string that a native reviewer must check.
- "Nordic Helios" is used as the brand name in this draft. The name is open decision D1.
- All contrast ratios were calculated with the WCAG 2.x relative luminance formula and truncated to two decimals. None are estimated.

Changes from v0.2:

| # | Change | Where | Reason |
|---|---|---|---|
| V4 | Scope reframed as a front-end prototype for senior approval. Backend and integration details moved to a new Appendix C "Developer handoff notes". | 1, 2, 5, 6, 9, 10, 11, Appendix C | Project owner instruction, 16 December 2026 |
| V5 | Prototype content rules: all data is demo, forms show their success state without sending data, Finnish strings for the header, buttons and form labels | 2.4, 6.4.4, 8.5 | Project owner instruction |
| V6 | Blog in the prototype: 3 demo posts adapted from real Helios articles with a Nordic angle, Finnish draft titles for native review. D20 changed. | 6.7.1, 11 | Project owner instruction |
| V7 | Open item added: the Nordic SEO/GEO content file will replace placeholder copy | 8.6, D26 | Project owner instruction |
| V8 | Review of v0.2: items 1 to 11 fixed; items 12 to 47 fixed where they affect visual or front-end sections; backend-only items listed in C.9 | See Appendix B | Internal review of v0.2 |
| V9 | Review of v0.3, items 1 to 6 fixed in place: cross-brand count for the SourceList, "X weeks" start option, full 8.5 form strings, private review environment, shared-packages assumption, 8px card radius. Appendix B statuses corrected. | 2.4, 6.3.3, 6.4.2, 6.7.1 to 6.7.3, 8.5, 10, C.7.1, C.8.4, Appendix B | Internal review of v0.3; project owner instruction, 16 December 2026 |
| V10 | Team-builder roles changed to the nine roles on the current site; "Omistautuneet tiimit" vs "Omat tiimit" logged as an open item for the native Finnish reviewer | 5.2, 6.4.2, 8.5 | Project owner instruction, 16 December 2026, after `docs/content/nordic-prototype-copy.md` |

---

## 1. Summary

**What:** a clickable front-end prototype of the new nordichelios.com, built as a Next.js app (`apps/web-nordichelios`) in the group monorepo, in English and Finnish. Its job is to win senior approval for the revamp: the look, the page structure, the components and the main flows.

**What the prototype is not:** it is not deployed to production and has no live backend. It sends no data, stores no leads, sets no analytics and runs no redirects. All content is demo content. The production build follows after approval. The backend and integration details it will need are kept in Appendix C so that nothing decided so far is lost.

**Where seniors see it:** in a private review environment, never on a public URL (2.4 rule 7).

**For whom:** Nordic, mainly Finnish, companies that need a dedicated software team or tech consulting, delivered through a Finnish-Indian model.

**One-line promise:** `[Copy]`. Working direction for copywriters: a Nordic lead, a Helios engineering team, a start within weeks. The "3-week start" claim must come from the group facts sheet `[Verify]`. The prototype uses a demo line `[Demo]`.

**What the prototype shows:**

- The P1 pages in EN and FI: Home, Contact, case-study references, an Insights blog, legal page templates, 404 and 410 templates.
- The Helios base theme with the Nordic touch, the header, hero, proof strip, reference cards, team-builder, footer and group block.
- The team-builder and contact flows, with validation and every state. Submitting shows the success state. No data leaves the browser.
- Three demo blog posts, adapted from real Helios articles with a Nordic angle (6.7.1).
- Finnish strings for the header, buttons and form labels (8.5), so reviewers can judge Finnish text length.

## 2. Goals and non-goals

### 2.1 Goals

| # | Goal | Target | Measured by |
|---|---|---|---|
| G1 | Senior approval | The Nordic Helios owner and senior stakeholders approve the prototype as the basis for the build | Sign-off meeting `[Verify: names]` |
| G2 | Shows it can be fast | Lab LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1 on a mobile profile for each template. Field targets (INP, p75) apply to the build (C.8). | Lighthouse on the prototype |
| G3 | Accessible front end | WCAG 2.2 AA in the front end; axe reports zero serious or critical issues on every template | axe, manual keyboard and screen-reader test |
| G4 | Real Finnish where it matters | Header, buttons and form labels in draft Finnish; every component passes the Finnish text-length test (4.4.3) | Storybook test; native review of the 8.5 strings |
| G5 | Visibly Nordic and visibly Helios | Brand owner and group brand lead both sign off the design | Design review |
| G6 | Ready to hand over | Appendix C lists every backend and integration decision and open point the build needs | Frontend lead and backend lead review Appendix C |

Build goals from v0.2 (no SEO loss, leads arrive, lead volume, platform pilot) are kept in C.8.

### 2.2 Non-goals

- **Deployment, hosting and a live backend.** No production deploy (a private review preview is allowed, 2.4 rule 7), no lead service, CRM, consent logging, analytics, redirects or CI link checks in the prototype (Appendix C).
- **Real content.** All copy, figures, stories and posts are demo content until the Nordic SEO/GEO content file arrives (8.6) and facts are confirmed (8.2).
- **The AI & data services page.** It is P2, built after launch (delivery plan, Website 1 site map).
- **Swedish (`/sv/`).** Out of scope (D14).
- **Full case-study pages on nordichelios.com.** References link out. Finnish derivatives come later (6.3.8).
- **A blog publishing pipeline.** The prototype holds three static demo posts. The production path is in C.7.
- **Topic hubs, tag archives and blog search.** Topic filters come later (6.7.2).
- **A chat widget or pop-up.** The inspiration board lists these as clutter on the current group sites.

### 2.3 Scope departures from the delivery plan

| # | Departure | Delivery plan says | This PRD says | Authority |
|---|---|---|---|---|
| S-D1 | Blog / Insights | Nordic articles and the AI content engine onboarding are Phase 6, after launch (Website 1, Phase 6) | An Insights section is in the current build. The prototype shows 3 demo posts (6.7.1). Real posts are decided at build (D20). | Project owner decision, 16 December 2026, recorded in CLAUDE.md |
| S-D2 | Prototype first | Website 1 goes from design (Phase 2) straight to build (Phase 3) and launch | A front-end prototype with demo content comes first, for senior approval. Build and launch follow. | Project owner instruction, 16 December 2026 |

Effects of S-D1 on the plan:

- **Templates:** the article template is already on the shared template list (delivery plan S3), so no new shared template is needed. Nordic Helios needs its own article listing and article page layouts.
- **Production path:** the AI content engine and the content hub are not ready at Nordic Helios launch (architecture 31.6; delivery plan S7). The production path and its gates are in C.7 and D22.
- **Finnish review:** real Finnish posts add to the native reviewer's load before launch (8.3).
- **Reuse:** the owner plans the same model for other brands later (for example a DACH touch for a Swiss site and a US touch for Marici). The layouts in 6.7 use only shared blocks so that other brands can reuse them.

### 2.4 Prototype content rules

1. **Demo data only.** Every figure, client descriptor, story, person, address and post in the prototype is demo content and is tagged `[Demo]` in the content files.
2. **No invented facts shown as real.** Demo figures use an obviously placeholder form, such as "XX+" developers or "X weeks" to start, never a plausible number. Demo people have no real names or photos. Demo stories use the anonymised descriptors in 6.3.6.
3. **A visible prototype marker (Proposed).** A thin strip at the very top of every page reads "Prototype with demo content" / "Prototyyppi, esimerkkisisältöä" `[FI review]`. It is part of the page, not a pop-up, and uses `color.text.meta` on Birch (7.54:1).
4. **Forms send nothing.** The team-builder and contact form validate in the browser and then show the success state. No network request carries form data (AC-T4).
5. **Links out.** Reference-card links go to the heliossolutions.co home page `[Demo]`, because the canonical story URLs are not final (C.6.2). The "Adapted from Helios Solutions" links on the demo posts go to the real source articles, which are live (6.7.1). Group block links go to each sister site's home page.
6. **Copy.** Placeholder copy is written in the brand voice so that reviewers can judge tone. It is replaced by the Nordic SEO/GEO content file (8.6).
7. **Review environment (Proposed).** Seniors review the prototype in one of two places `[Verify with frontend lead]`:
   - run locally by the frontend team during the review meeting; or
   - a preview URL behind Cloudflare Access, open only to named reviewers. This is the default. It follows the build rule that staging is `noindex` and behind Cloudflare Access (C.2).

   Either way the prototype is never on a public, indexable URL. Every response carries `X-Robots-Tag: noindex, nofollow`, every page has `<meta name="robots" content="noindex, nofollow">`, and `robots.txt` disallows all crawling. This avoids repeating the audit's indexable `/test-home/` problem with demo content under the real brand. A preview URL is not a production deployment (2.2). AC-L5 tests it.
8. **Shared packages (Proposed assumption).** The shared packages the build uses (`packages/ui`, `content-blocks`, `forms`, `consent`, `i18n`, including `ArticleLayout` and the group brand strip) are built in delivery plan S3 and S4, and every brand owner approves them at the S3 exit gate. The prototype neither waits for them nor creates them:
   - every prototype component lives in `apps/web-nordichelios`, written to the shared component split named in section 6 so it can move later;
   - a component moves into a shared package only through the S3 process and its approvals;
   - no Nordic token (Paper, Birch, Frost, Spruce, Aurora, `slate.700`, `slate.200`) enters a shared package. These stay in the Nordic Helios theme (4.3).

## 3. Audience and positioning

### 3.1 Buyer profiles (Proposed, to confirm with sales `[Verify]`)

| Profile | Need | What they look for on the site |
|---|---|---|
| CTO or VP Engineering at a Finnish or Nordic product company or scale-up | More engineering capacity without a long hiring cycle | Team sizes, start time, how the Nordic lead and remote team work together, tech stack, references |
| IT or digital manager at a Nordic enterprise or industrial company | A partner for a defined project or a modernisation | Consulting offer, relevant industries, security and GDPR, named office |
| Procurement or vendor manager | A safe supplier | Legal entity, business ID, office address, certifications `[Verify]`, privacy terms |

Research shows Finnish buyers value honesty, punctuality and direct speech, and dislike hype (finnish-touch brief, section 4). The site shows facts, named people, an office and delivery times.

### 3.2 Nordic-specific versus shared with Helios Benelux (conflict 3)

Both sites sell the hybrid model, the 3-week start and the team-builder today (delivery plan, Website 1 Phase 1). The architecture lists "a translated clone of Helios Benelux" as the risk to avoid (architecture 11.4; risk R3 in architecture 33). Proposed split, to confirm in the positioning workshop:

| Theme | Nordic Helios (own) | Shared across the group |
|---|---|---|
| Delivery model | Finnish-Indian delivery: a Nordic lead or architect in Finland with a Helios team in India `[Verify: Nordic lead role and location]` | The hybrid model idea; Helios engineering teams |
| Language | Finnish and English service; Finnish site | None |
| Markets and industries | Nordic industries shown through the chosen references: health, industrial manufacturing, data `[Verify with sales]` | The case-study library itself |
| Proof | Nordic-relevant references (patient records with Nordic e-ID login, health telemonitoring) | Group facts (headcount, years) from the facts sheet |
| Office | A Nordic office (Tampere `[Verify]`) replaces the group details once confirmed | Group contact details, the default until then (D4) |
| Start promise | Same claim if the facts sheet confirms it | "3-week start" `[Verify]` |
| Conversion | Team-builder with Nordic intents (team, consulting, general) | Lead service, consent mechanics, form components |
| Look | Nordic layer: paper ground, birch, frost, spruce, aurora, Finnish light in photography | Helios masterbrand tokens, sun mark, type pair, group footer |
| Voice | Plain, direct, no exclamation marks; Finnish native copy, not translated Benelux copy | Brand kit voice rules |

Rule: no sentence on nordichelios.com may be a copy of a heliosbenelux.nl sentence. The content review checks this (8.4).

## 4. Brand direction

### 4.1 Nordic touch (from research)

The Helios theme in 4.2 is the base. The Nordic touch is a small layer on top of it. The research covered 18 Nordic B2B technology sites, checked on 16 December 2026. The Nordic touch uses the patterns that recur across them:

1. **A tinted ground, not pure white.** Warm off-white grounds or sections are common: Bouvet `#fcf8f3`, Knowit `#FEFBE6`, Visma `#faf6f1` (on some sections; its base is white) and Vincit `#fbfbf6` (header and footer; page ground `[Verify]`).
2. **Ink or deep navy for text and depth.** The deep navy family includes Columbia Road `#002A3A`, Eficode `#003e51` and Gofore `#0f3d51`. Helios Navy `#00334C` already sits in this family.
3. **One accent at a time, used sparingly.** No peer uses more than one saturated accent in its core UI.
4. **Light grotesque headings in sentence case, with tight tracking.** Most peers set headings at 300 to 500, for example Reaktor, Nitor, Columbia Road and Gofore. Netlight's hero and Solita's display face (700 and 800) are the exceptions.
5. **Short heroes.** The median is 6 words, with one CTA.
6. **Calm imagery.** Documentary photography or quiet abstract art.
7. **Practical footers.** Real offices, business IDs and legal links. Group or family footers are common locally (Futurice, Columbia Road, Reaktor).

The Finnish touch adds Finnish public design habits (finnish-touch brief, sections 2 and 3). Colours are used flat and at full strength, with lots of empty space. Neutrals come from nature: birch, frost and spruce.

### 4.2 Helios base theme (from brand kit v0.1)

The Helios theme is the base. The Nordic touch (4.1) sits on top of it. Every Helios element below is taken from brand kit v0.1. Where the PRD changes one, the departure is listed in 4.7.

| Helios element | Where it appears on nordichelios.com | Source |
|---|---|---|
| Sun mark | Header logo lockup; favicon (24px minimum); the hero "sun as light" glow (4.6.2); the 404 page | Brand kit, logo rules; inspiration board, move 3 |
| Endorsement line "a Helios company" in Slate | Footer brand column and the mobile menu, under the lockup | Brand kit, logo rules |
| "Part of Helios Group" block | Navy band at the top of the footer, with sister brands and Nordic wording | CLAUDE.md; delivery plan S3; architecture 4.5 |
| Focus ring | Every interactive element. Sun Amber outer ring (two-part ring, 4.3.3) | Brand kit UI tokens, adjusted (P4) |
| Helios Red | The only action colour: one primary button per screen, the team-builder submit, the active step in the progress bar. The header CTA is a secondary outline button so that it never adds a second red primary to the screen (6.1). | Brand kit colour and UI tokens ("Primary button … One per screen") |
| Sun Amber accent | Exactly one highlight use per page on a dark ground: the key figure in the hero proof strip on Navy. Also the focus ring. Never text on light grounds. The sun-mark artwork in the logo and the CSS sun glow are brand artwork, not highlights, and are exempt from this count and from the never-use table. | Brand kit colour and logo rules |
| Helios Navy | Hero band and footer | Brand kit colour |
| Type pair | Montserrat for display, Inter for body and UI | Brand kit typography |
| Shape and icons | 8px control radius; line icons at a 1.75px stroke | Brand kit UI tokens |

### 4.3 Token table

Token names follow the three-tier model in architecture 11.2. Components use only Tier 2 and Tier 3 tokens.

#### 4.3.1 Tier 1 reference tokens

| Tier 1 token | Hex | Origin |
|---|---|---|
| `color.ref.navy.900` | `#00334C` | Brand kit, Helios Navy |
| `color.ref.red.600` | `#C8372A` | Brand kit, Helios Red |
| `color.ref.amber.400` | `#F5A623` | Brand kit, Sun Amber |
| `color.ref.ink.950` | `#0B1F2A` | Brand kit, Ink |
| `color.ref.slate.600` | `#5A6B74` | Brand kit, Slate |
| `color.ref.slate.700` | `#3E4F58` | **Proposed**, darker Slate for small text (research) |
| `color.ref.slate.200` | `#A9BCC6` | **Proposed**, light Slate for secondary text on dark grounds (research) |
| `color.ref.mist.50` | `#F4F7F8` | Brand kit, Mist |
| `color.ref.teal.700` | `#0E6E8C` | Brand kit, Signal Teal |
| `color.ref.white` | `#FFFFFF` | Brand kit |
| `color.ref.nordic.paper` | `#FAF8F4` | **Proposed**, Finnish touch (warm off-white family) |
| `color.ref.nordic.birch` | `#F3F1EA` | **Proposed**, Finnish touch |
| `color.ref.nordic.frost` | `#EAF1F5` | **Proposed**, Finnish touch |
| `color.ref.nordic.spruce` | `#16332E` | **Proposed**, Finnish touch (deep green family) |
| `color.ref.nordic.aurora` | `#3FB59B` | **Proposed**, Finnish touch, decoration only |

#### 4.3.2 Tier 2 semantic tokens

| Tier 2 token | Maps to | Hex | Use | Contrast (calculated) |
|---|---|---|---|---|
| `color.bg.page` | `nordic.paper` | `#FAF8F4` | Default page ground | Ink 15.91:1; Slate 5.22:1 |
| `color.bg.surface` | `white` | `#FFFFFF` | Cards, form panels | Ink 16.88:1; Slate 5.54:1 |
| `color.bg.section.warm` | `nordic.birch` | `#F3F1EA` | Alternate sections: people, offices, references | Ink 14.94:1; Slate 4.90:1 |
| `color.bg.section.cool` | `nordic.frost` | `#EAF1F5` | Alternate sections: process, how we work | Ink 14.79:1; Slate 4.85:1 |
| `color.bg.subtle` | `mist.50` | `#F4F7F8` | Input fills, table stripes | Ink 15.68:1; Slate 5.14:1 |
| `color.bg.deep` | `navy.900` | `#00334C` | Hero band, footer, group block | White 13.30:1 |
| `color.bg.band.accent` | `nordic.spruce` | `#16332E` | At most one band per page: the team-builder band on Home | White 13.57:1 |
| `color.text.primary` | `ink.950` | `#0B1F2A` | Body and headings on light grounds | 14.79 to 16.88:1 on all light grounds |
| `color.text.heading.brand` | `navy.900` | `#00334C` | Optional heading colour on light grounds | Paper 12.54:1; Birch 11.77:1; Frost 11.66:1 |
| `color.text.secondary` | `slate.600` | `#5A6B74` | Secondary text at 16px or larger | Paper 5.22:1; White 5.54:1; Birch 4.90:1; Frost 4.85:1 |
| `color.text.meta` | `slate.700` | `#3E4F58` | Text below 16px: captions, labels, legal | Paper 8.03:1; White 8.52:1; Birch 7.54:1; Frost 7.46:1 |
| `color.text.onDeep` | `nordic.paper` | `#FAF8F4` | Text on Navy or Spruce | Navy 12.54:1; Spruce 12.79:1 |
| `color.text.secondaryOnDeep` | `slate.200` | `#A9BCC6` | Secondary text on dark grounds | Navy 6.77:1; Spruce 6.91:1 |
| `color.text.highlightOnDeep` | `amber.400` | `#F5A623` | One key figure per page, on dark grounds only | Navy 6.56:1; Spruce 6.69:1; Ink 8.33:1 |
| `color.link` | `teal.700` | `#0E6E8C` | Inline links on light grounds, always underlined | Paper 5.45:1; White 5.78:1; Birch 5.12:1; Frost 5.07:1; Mist 5.37:1 |
| `color.link.onDeep` | `nordic.paper` | `#FAF8F4` | Links on dark grounds, underlined | Navy 12.54:1 |
| `color.action.primary.bg` | `red.600` | `#C8372A` | Primary button fill | White label 5.20:1; edge on Paper 4.90:1 |
| `color.action.primary.fg` | `white` | `#FFFFFF` | Primary button label | 5.20:1 on Red |
| `color.action.primary.borderOnDeep` | `nordic.paper` | `#FAF8F4` | 1px border on the red button over Navy or Spruce (P5) | Border on Navy 12.54:1; on Spruce 12.79:1 |
| `color.action.secondary.border` | `navy.900` | `#00334C` | 2px outline button on light grounds | Paper 12.54:1 |
| `color.action.secondary.borderOnDeep` | `nordic.paper` | `#FAF8F4` | 2px outline button on dark grounds | Navy 12.54:1 |
| `color.border.input` | `slate.600` | `#5A6B74` | Input and checkbox borders (3:1 non-text) | White 5.54:1; Mist 5.14:1 |
| `color.focus.inner` | `ink.950` on light, `nordic.paper` on dark | `#0B1F2A` / `#FAF8F4` | Inner ring, 2px (P4) | Ink on Paper 15.91:1; Paper on Navy 12.54:1 |
| `color.focus.outer` | `amber.400` | `#F5A623` | Outer ring, 3px (P4) | On Navy 6.56:1; on Spruce 6.69:1. On light grounds amber is decorative only: 1.91:1 on Paper, 2.02:1 on White, so the inner ring carries the contrast. |
| `color.feedback.error` | `red.600` | `#C8372A` | Error text and icons, always with an icon and text | Paper 4.90:1; White 5.20:1 |
| `color.feedback.success` | `nordic.spruce` | `#16332E` | Success text and icons, with an icon and text | Paper 12.79:1; Frost 11.89:1 |
| `color.decor.aurora` | `nordic.aurora` | `#3FB59B` | Decoration only: thin rules, the edge of the sun glow on dark grounds | Spruce 5.36:1; Navy 5.25:1. **Fails on light:** 2.38:1 on Paper. Never text, never on light grounds. |
| `color.border.accent` (**Proposed**, v0.3) | `nordic.spruce` | `#16332E` | 3px left rule on KeyTakeaways and pull quotes | Paper 12.79:1; White 13.57:1 |

Tier 3 component tokens (**Proposed**, v0.3; architecture 11.2 allows component tokens). Panels are surfaces, not section grounds (4.3.5 item 4):

| Tier 3 token | Maps to | Hex | Use | Contrast (calculated) |
|---|---|---|---|---|
| `panel.form.bg` | `color.bg.surface` | `#FFFFFF` | The team-builder panel inside the Spruce band (6.4.1) | Ink 16.88:1; `slate.700` 8.52:1; Slate border 5.54:1; Red 5.20:1 |
| `panel.attribution.bg` | `nordic.frost` | `#EAF1F5` | The "Adapted from Helios Solutions" panel on articles (6.7.3) | Ink 14.79:1; Teal link 5.07:1 |
| `panel.takeaways.bg` | `color.bg.surface` | `#FFFFFF` | The KeyTakeaways panel (6.7.3) | Ink 16.88:1 |
| `strip.prototype.bg` | `nordic.birch` | `#F3F1EA` | The "Prototype with demo content" strip (2.4) | `slate.700` 7.54:1 |

Pairs that must never be used. The sun-mark artwork and the CSS sun glow are exempt (4.2):

| Pair | Ratio | Rule |
|---|---|---|
| Sun Amber `#F5A623` on Paper `#FAF8F4` | 1.91:1 | Never text or a meaningful graphic on light grounds |
| Sun Amber `#F5A623` on White `#FFFFFF` | 2.02:1 | Same |
| Aurora `#3FB59B` on Paper `#FAF8F4` | 2.38:1 | Decoration on dark grounds only |
| White `#FFFFFF` on Aurora `#3FB59B` | 2.53:1 | Aurora is never a fill behind text |
| Helios Red `#C8372A` on Navy `#00334C` | 2.55:1 | Never red text on Navy; red buttons need the paper border |
| Helios Red `#C8372A` on Spruce `#16332E` | 2.60:1 | Same |
| Ink `#0B1F2A` on Navy `#00334C` | 1.26:1 | This is why the inner focus ring switches to Paper on dark grounds |

#### 4.3.3 Focus ring (Proposed, P4)

- **Spec:** a 2px inner ring in `color.focus.inner`, plus a 3px outer ring in `color.focus.outer` (Sun Amber), with a 2px gap between the element and the inner ring.
- **Implementation (v0.3):** two outlines, not `box-shadow`. The element carries `outline: 2px solid <inner>` with `outline-offset: 2px`. A `::after` pseudo-element, inset by -4px, carries `outline: 3px solid <amber>` with no offset, so the amber ring sits outside the inner ring. The 2px gap shows the surface colour behind the element. In Windows forced-colours mode, outlines survive and the pseudo-element outline falls back to `CanvasText`. Components that cannot hold a pseudo-element use a wrapper.
- **The surface rule (v0.3 fix):** the ring colours follow the **nearest surface behind the control**, not the section ground. A control on a White panel inside the Spruce band uses the light-surface ring.
- **Light surfaces** (Paper, White, Birch, Frost, Mist, and any White panel): Ink inner ring (15.91:1 on Paper, 16.88:1 on White) and Amber outer ring.
- **Dark surfaces** (Navy, Spruce, with no panel between): Paper inner ring (12.54:1 on Navy, 12.79:1 on Spruce) and Amber outer ring (6.56:1 on Navy, 6.69:1 on Spruce).
- **Never:** a Paper inner ring on a light surface (Paper on White is 1.06:1).
- **Why:** the brand kit's `3px solid #F5A623` ring reaches only 2.02:1 on white and 1.91:1 on Paper, below the 3:1 non-text minimum (WCAG 1.4.11). Amber stays visible as the Helios signature.
- **Scope:** shown on `:focus-visible` on every interactive element, including skip link, nav items, language switcher, cards, form controls and footer links.

#### 4.3.4 Red button on dark fields (Proposed, P5)

- **The problem:** on Navy and Spruce, the Helios Red primary button's edge reaches only 2.55:1 and 2.60:1. The label is fine (white on red is 5.20:1).
- **The rule:** when the nearest surface behind the button is Navy or Spruce, the primary button gets a 1px border in `color.action.primary.borderOnDeep` (Paper). Paper on Navy is 12.54:1 and Paper on Spruce is 12.79:1. On a light surface, including a White panel inside a dark band, no border is needed: Red on Paper is 4.90:1 and on White 5.20:1.
- **Hover:** the red darkens `[Verify: hover token, must keep white label at ≥ 4.5:1]`.
- **Pressed:** the inset style is `[Verify]`.
- **Disabled:** not used. The team-builder validates on submit instead of disabling the button.

#### 4.3.5 Ground rules (from the finnish-touch brief)

1. Helios Red is the only action colour. Nordic tokens never become buttons.
2. Use one Nordic accent per section: Spruce or Aurora, not both.
3. No new gradients. The only gradient is the Helios sun light, and Aurora may tint its edge on dark grounds.
4. **Grounds per page (Proposed, v0.2, departs from brief rule 4 under D2):** Paper, plus one light alternate (Birch or Frost, not both), a Navy frame (hero and footer), and at most one Spruce band. Brief rule 4 caps a page at three grounds and counts Navy. This reading allows four, because Navy only frames the page and Spruce appears once. Panels inside a section, such as the Frost attribution panel (6.7.3) or White cards, are surfaces and do not count as grounds.
5. Amber appears as a highlight once per page, plus the focus ring. The logo's sun mark and the CSS sun glow are artwork and do not count.
6. **Marking grounds (v0.3):** every section element carries `data-ground="paper | birch | frost | navy | spruce"`. Panels and cards do not. The AC-B8 check reads these attributes.

#### 4.3.6 Non-colour tokens

| Tier 2 token | Value | Source |
|---|---|---|
| `radius.tag` / `radius.control` / `radius.panel` | 4px / 8px / 16px | Brand kit UI tokens |
| `space.*` | 4, 8, 12, 16, 24, 32, 48, 64, 96 | Brand kit UI tokens |
| `layout.container` | 1200px, gutter `max(5vw, 16px)` | Brand kit UI tokens |
| `control.minHeight` | 44px | Brand kit (primary button). Also satisfies WCAG 2.5.8. |
| `icon.stroke` | 1.75px, rounded caps | Brand kit |
| `motion.duration.enter` | `[Verify]`. Every motion token resolves to 0 under `prefers-reduced-motion: reduce` | Architecture 11.1 |
| `breakpoints` | sm 640, md 768, lg 1024, xl 1280, 2xl 1536 | Architecture 11.1 |
| `nav.gap` / `nav.itemPaddingX` (**Proposed**, v0.3) | `space.24` / `space.8` | Brand kit spacing scale. Widths of the six items measured in the prototype and recorded against AC-H2 `[Verify by measurement]`. |

### 4.4 Typography

#### 4.4.1 Families and weights

| Role | Family | Weight | Size / line height | Tracking | Case |
|---|---|---|---|---|---|
| Display (H1) | Montserrat | **600** (P6) | 48 / 1.05 desktop, 34 mobile | -0.02em | Sentence case |
| Heading (H2) | Montserrat | 600 | 30 / 1.1 | -0.02em | Sentence case |
| Heading (H3) | Montserrat | 500 or 600 | 20 / 1.2 | -0.01em | Sentence case |
| Body | Inter | 400 | 17 / 1.6, max 70 characters | 0 | Sentence case |
| UI, labels, buttons | Inter | 600 | 14 / 1.4 (buttons 16) | 0 | Sentence case |
| Proof figures | Montserrat | 600 | 40 / 1.0 | -0.02em | n/a |

- **Weight (P6):** Montserrat is used only at 500 to 600. The 800 weight stays inside the logo artwork and is not loaded as a web font.
  - **Why:** most Nordic peers set headings at 300 to 500. Netlight's hero and Solita's display face are the exceptions (4.1). The inspiration board itself advises getting calm "from Montserrat at lighter weights with more space".
  - **Departs from:** the brand kit's H1 spec ("Montserrat 800") and the inspiration board's move 2 ("Montserrat 800 at around 56px").
- **Uppercase:** none, apart from the "FI" and "EN" language codes.

#### 4.4.2 Loading

- **Self-hosting:** both families are self-hosted as WOFF2, subset to Latin and Latin Extended. They cover ä, ö and å.
- **Files:** Inter as a variable font, and Montserrat at 500 to 600 (a variable axis if available) `[Verify: file sizes against the budget in 9.2]`.
- **Preload:** only the Montserrat file used by the H1.
- **Swap:** `font-display: swap`, with metric-matched fallbacks (`size-adjust`) to keep CLS ≤ 0.1.

#### 4.4.3 Finnish text-length allowance and testing

Finnish builds long compound words. Short UI strings can grow 200 to 300 % from English, and long text about 130 % (W3C, cited in the finnish-touch brief).

| Element | Allowance | Rule |
|---|---|---|
| Nav items, buttons, tabs, chips, form labels | Up to 300 % of the English length | No fixed widths. Buttons grow in height and wrap to two lines before they truncate. Never truncate with an ellipsis. |
| Headings | 130 % of the English length, plus single words up to 25 characters | `hyphens: auto` with `lang="fi"`, plus `overflow-wrap: anywhere` as a last resort; `text-wrap: balance` |
| Body text | 130 % | `hyphens: auto` with `lang="fi"` |
| Card titles and metric labels | 150 % | Card heights adapt. Grid rows align to the tallest card. |

How the testing works:

1. **Pseudo-localisation:** every component has a Storybook story in a pseudo-locale that expands strings by 200 %, plus a 25-character compound-word case.
2. **Real Finnish strings:** every component has a story with the native-reviewed Finnish strings once they exist.
3. **Visual regression:** both stories are checked at 375px and 1280px. A component passes when nothing overlaps, clips, truncates or scrolls sideways.
4. **Sign-off:** the Finnish reviewer checks hyphenation of the real pages before sign-off (8.3): in the review environment for the prototype (2.4 rule 7), on staging for the build.

### 4.5 Logo lockup and endorsement line

- **Lockup:** the Helios sun mark plus the wordmark. Final art depends on decision D1 (name).
  - Brand kit rule for regional sites: "same logo plus a 'Nordic' descriptor in Inter 600".
  - **Proposed** interim lockup until D1 is decided: "Nordic Helios", with "Nordic" set in Inter 600 before the Helios wordmark. This order is a new arrangement compared with the kit's "same logo plus a descriptor" `[Verify: artwork from group brand lead]`.
- **Versions:**
  - SVG only.
  - Full colour on light grounds; white on Navy; one-colour Navy.
  - The current white-only PNG is retired (brand kit "Don't" list).
- **Clear space and minimum sizes:** clear space equals the sun's diameter. Minimum width is 120px for the lockup and 24px for the sun alone (favicon).
- **Endorsement line:** "a Helios company" in Slate (on light) or `slate.200` (on dark). The brand kit defines this line for endorsed sister brands. It fits only if the name stays "Nordic Helios" (D1). It sits in the footer brand column and under the lockup in the mobile menu. It does not appear in the desktop header, to keep the header quiet.
- **Accessible name:** `alt="Nordic Helios, home"` in English, `alt="Nordic Helios, etusivu"` in Finnish `[Copy: FI review]`.

### 4.6 Imagery and iconography

#### 4.6.1 Photography

- **Subjects:** real people and places. A Nordic office once confirmed (Tampere `[Verify]`, D4), the Helios team in India, Nordic project leads, and Finnish light (winter daylight, summer evening, lake, wood interiors).
- **Not allowed:** stock handshakes, 3D renders, flags, reindeer or other clichés, and AI-generated people. Sources: finnish-touch brief rule 5; brand kit imagery row.
- **Overlay:** photos placed behind text get a Navy overlay, at whatever opacity keeps text contrast ≥ 4.5:1 `[Verify per image]`.
- **Placeholder:** until photography exists, use a flat Birch block with no stock imagery. The prototype uses these blocks, labelled "Photo" `[Demo]`.

#### 4.6.2 The sun as light

- **What it is:** a soft radial glow in the hero, rising from the lower right of the Navy band (inspiration board, move 3). It goes from Helios Red at low opacity, through Sun Amber, to transparent. Aurora may tint the outer edge (finnish-touch rule 3).
- **How it is built:** a CSS gradient, not an image, so it costs nothing in LCP.
- **What it is not:** it is never clip art or an icon, and it never sits behind body text where it would lower contrast.
- **Contrast check:** every text pair over the glow must still meet 4.5:1 at the glow's brightest point `[Verify in design]`.
- **Motion:** none by default. An optional slow rise is allowed only under `prefers-reduced-motion: no-preference`, and must run under 5 seconds or have a pause control.

#### 4.6.3 Icons

One line-icon set at a 1.75px stroke with rounded caps. No mixed sets. Icons used next to text are decorative (`aria-hidden="true"`). Icon-only controls carry an accessible name.

### 4.7 Departures from brand kit v0.1

| # | Departure | Brand kit says | This PRD says | Why |
|---|---|---|---|---|
| P1 | Page ground | White and Mist grounds | Paper `#FAF8F4` by default | The Nordic tinted-ground pattern (research). Ink on Paper is 15.91:1. |
| P2 | Nordic tokens | Regional sites are a "locale of Helios" with Helios colours | Adds Paper, Birch, Frost, Spruce and Aurora as **Proposed** tokens, under the ground rules in 4.3.5 | Project brief: Helios base plus a Nordic touch (finnish-touch brief). This is conflict 2. It is kept small: Helios Red stays the only action colour and Navy stays the main dark field. |
| P3 | Extra Slate steps | Slate `#5A6B74` only | Adds `slate.700` `#3E4F58` and `slate.200` `#A9BCC6` | Slate still passes AA on Birch and Frost (4.85 to 4.90:1), but with little margin, so small text gets a darker step for margin. Slate on dark grounds fails (2.44:1 on Spruce), so dark grounds need a light step. |
| P4 | Focus ring | `3px solid #F5A623`, 2px offset | Two-part ring: 2px Ink or Paper inner, 3px Amber outer, 2px offset | Amber alone is 2.02:1 on white, below the 3:1 in WCAG 1.4.11 |
| P5 | Red button on dark grounds | Helios Red primary button, no border | 1px Paper border on Navy and Spruce | The red edge is 2.55:1 on Navy |
| P6 | Display weight | H1 at Montserrat 800 | Montserrat 500 to 600, with -0.02em tracking | The Nordic light-heading pattern; the inspiration board's own advice |
| P7 | Brand name in drafts | "Helios Nordic" | "Nordic Helios" until D1 | Delivery plan, architecture and live domain (conflict 1) |
| P8 | Header CTA label | Listed CTAs: "Book a call", "See our work", "Get a proposal" | "Build your team" `[Copy]` opens the team-builder | The team-builder is the main conversion (delivery plan). Decision D8. |
| P9 | Accessibility statement page | Not mentioned | Add one in EN and FI | Nitor precedent (research). Supports goal G3. Legal check `[Verify]`. |
| P10 | Header CTA style (v0.3) | Primary button, one per screen | The header CTA is a secondary outline button (2px Navy), so the page's one red primary is never doubled by the sticky header | Brand kit "One per screen"; inspiration board "one red action per screen" |
| P11 | Type sizes outside the kit scale (v0.3) | H3 600 to 800; UI text 14/1.4; the kit's type scale | H3 at 500 or 600; buttons 16px; proof figures 40px; hero sub-line 19px; card metrics 32px; article H1 40px | Nordic light-heading pattern (P6); legibility of buttons and proof figures `[Verify with group brand lead]` |
| P12 | CTA labels and outline button on dark (v0.3) | CTA list includes "See our work"; outline button is 2px Navy | "See references" `[Copy]`; a Paper outline variant on dark grounds | The references page is the proof page (6.3.2). Navy outline is invisible on Navy (1:1). |
| P13 | Aurora tint on the sun glow (v0.3) | Inspiration board: keep the glow in Helios red and sun amber only | Aurora may tint the outer edge on dark grounds | finnish-touch brief rule 3. Optional; the glow works without it. |

Departures from the inspiration board's six moves (v0.3, **Proposed**):

| # | Move | Board says | This PRD says | Why |
|---|---|---|---|---|
| M5 | Real people and offices | Named leads and real locations | Not at launch. Named people and the Nordic office need consent and confirmation (D4, D24). Prototype uses Birch photo blocks `[Demo]`. A "Your Nordic lead" block is reserved under "How we work" `[Verify]`. | Office details unconfirmed (conflict 4); no consent for named people yet |
| M6 | A conversational way in | A "How can we help?" box | The team-builder is the conversational way in: one question per step in plain words. No free-text box at launch (D8). | Keeps one conversion flow; avoids a chat-style widget (2.2) |

Considered and not chosen (research, Implications section):

- **Direction B, Paper and ink:** ink primary buttons, with red only for the team-builder.
- **Direction C, Spruce and sun:** Spruce replaces Navy as the main dark field.

Both go further from the brand kit than the project owner asked. They stay on record in case the brand workshop wants more distance from Helios Benelux.

---

## 5. Information architecture

### 5.1 Page list

| Page | EN URL | FI URL | Priority | Source page | Action |
|---|---|---|---|---|---|
| Home | `/` | `/fi/` | P1 | `/` | Rewrite |
| Contact | `/contact-us/` | `/fi/ota-yhteytta/` | P1 | `/contact-us/` | Update. Group contact details by default; Nordic office details once confirmed (D4) |
| References (case-study list) | `/references/` | `/fi/referenssit/` | P1 | Shared library on heliossolutions.co | New |
| Insights (article listing) | `/insights/` | `/fi/artikkelit/` `[Verify: D21]` | P1 (S-D1) | New | New |
| Insights article | `/insights/<slug>/` | `/fi/artikkelit/<slug>/` `[Verify: D21]` | P1 (S-D1) | Nordic derivative of a Helios article (C.7.1) | New |
| Privacy policy | `/privacy/` | `/fi/tietosuoja/` | P1 | Group baseline + Nordic Helios addendum | New |
| Cookie policy | `/cookies/` | `/fi/evasteet/` | P1 | Group baseline + addendum | New |
| Terms of use | `/terms/` | `/fi/kayttoehdot/` | P1 | Group baseline + addendum | New |
| Accessibility statement (P9) | `/accessibility/` | `/fi/saavutettavuus/` | P1, **Proposed** | New | New |
| Thank you (noindex) | `/thank-you/` | `/fi/kiitos/` | P1 | Shared template list (delivery plan S3) | New |
| 404 | Any unknown path | Any unknown `/fi/` path | P1 | New | Template |
| 410 | Any withdrawn path | Same | P1 | New | Template |
| AI & data services | `/ai-data-services/` `[Verify]` | `/fi/tekoaly-ja-data/` `[Verify]` | **P2** | Audit suggestion | After launch |
| Finnish case-study derivatives | n/a | `/fi/asiakastarinat/<slug>/` | Later (Phase 6) | Shared library | Derivative (6.3.8) |

URL notes:

- **In the prototype:** every P1 route above exists with demo content. Legal pages show the page template with demo text `[Demo]`. The 404 and 410 templates can be opened at `/404-demo/` and `/410-demo/` **(Proposed, prototype only)**.
- **Proposed:** the English contact URL stays at `/contact-us/`. This keeps the existing URL and avoids a redirect (architecture FR-03).
- **New slugs are Proposed (v0.3):** the English slugs for new pages (`/references/`, `/insights/`, `/privacy/`, `/cookies/`, `/terms/`, `/accessibility/`, `/thank-you/`) and all Finnish slugs are drafts. Finnish slugs need native review. Both are covered by D16.
- **Two Finnish case-study paths:** the list lives at `/fi/referenssit/` (a reference list, the word Finnish B2B buyers use) and later derivatives at `/fi/asiakastarinat/<slug>/` (architecture 14.4's worked example). Breadcrumbs on a derivative read Etusivu > Referenssit > story title, so the split does not show to readers. Aligning the two is part of D16.
- **Slug convention:** lowercase, hyphenated and ASCII only. No ä or ö in slugs: "kayttoehdot", not "käyttöehdot".
- **Trailing slashes:** used on every URL, with case and slash normalisation at the edge (architecture 31.3).
- **Derivative path:** `/fi/asiakastarinat/` follows the worked example in architecture 14.4.
- **Insights paths (Proposed):** "insights" is a working label `[Copy]`. The Finnish section slug is open decision D21. "artikkelit" is the default; "blogi" and "nakemyksia" are the alternatives. Article slugs are written per language and are not translated word for word.
- **Pagination (Proposed):** none until the listing passes 12 posts. After that, `/insights/page/2/` and `/fi/artikkelit/sivu/2/` `[Verify: D21]`, each self-canonical.

### 5.2 Navigation

| Nav item | EN target | FI label `[Copy]` | FI target |
|---|---|---|---|
| Dedicated teams | `/#teams` | Omistautuneet tiimit or Omat tiimit (open item, 8.5) | `/fi/#tiimit` |
| Tech consulting | `/#consulting` | Teknologiakonsultointi | `/fi/#konsultointi` |
| How we work | `/#how-we-work` | Näin työskentelemme | `/fi/#nain-tyoskentelemme` |
| References | `/references/` | Referenssit | `/fi/referenssit/` |
| Insights `[Copy]` | `/insights/` | Artikkelit `[Copy]` | `/fi/artikkelit/` `[Verify: D21]` |
| Contact | `/contact-us/` | Yhteystiedot | `/fi/ota-yhteytta/` |
| CTA: Build your team `[Copy]` | Opens the team-builder (6.4) | Kokoa tiimisi `[Copy]` | Same |
| Language switcher | EN / FI (6.6.1) | | |

There are six items. The research observed between 3 and 8 nav items, with a median of 6. The Finnish labels are drafts for the native reviewer (8.5). In the build, the Insights item appears only once at least one post is published in that language (6.7.5). In the prototype it is always shown, because the three demo posts exist in both languages.

### 5.3 404 and 410

| | 404 | 410 |
|---|---|---|
| When | A path that never existed or is not mapped | A path deliberately withdrawn. For example, a Finnish derivative withdrawn for a legal reason (architecture 14.4, step 9). |
| Content | Sun mark, H1 "This page does not exist" `[Copy]`, links to Home, References and Contact, and the language switcher | H1 "This page has been removed" `[Copy]`, plus the same links |
| Language | Follows the path prefix: `/fi/...` shows Finnish | Same |
| In the prototype | Any unknown path shows this template | Shown at `/410-demo/` |

Status codes, `noindex`, edge rules and error events are build concerns (C.5, C.3).

---

## 6. Component specifications

Each component lists whether it is shared (a `packages/ui` or `content-blocks` primitive) or brand-owned. Brand-owned components live in `apps/web-nordichelios`. The rule is: "primitives and blocks are shared; layouts and signature sections are brand-owned" (architecture 11.2, 10.4). In the prototype every component lives in the app; "shared" marks where it moves at build, through delivery plan S3 (2.4 rule 8).

### 6.1 Header

**Purpose:** identify the brand, reach the six destinations, switch language and start the team-builder from any page.

**Ownership:** the layout is brand-owned. It is built from the shared `NavMenu`, `MobileDrawer` and `LanguageSwitcher` primitives (architecture 10.4).

**Anatomy, desktop (≥ 1024px):**

1. Skip link, "Skip to main content" / "Siirry pääsisältöön" `[Copy]`. It is the first focusable element and is visible on focus.
2. Logo lockup on the left. It links to the home page in the current language.
3. Six nav items, inline.
4. Language switcher: "EN | FI".
5. CTA button "Build your team" / "Kokoa tiimisi" `[Copy]` `[FI review]`, on the right. It is a **secondary outline button** (2px Navy outline, Navy label, 44px high), not a red primary (P10). The sticky header is always on screen, so a red CTA there would put a second red primary next to the hero, team-builder or closing CTA. Navy on Paper is 12.54:1.

**Anatomy, mobile (< 1024px):**

1. Skip link.
2. Logo lockup.
3. A "Menu" button (icon plus visible text "Menu" / "Valikko").
4. A drawer that opens from the right and contains:
   - the six nav items;
   - the language switcher, with full names "English" and "Suomi";
   - the CTA button, full width;
   - the endorsement line "a Helios company".

**Visual:**

- Paper ground with Ink text, and a 1px bottom divider (decorative).
- On the home page, the header sits on Paper above the Navy hero. It is not transparent over the hero, which keeps contrast simple.

**Sticky behaviour:**

- The header is sticky at the top. Height is 64px on desktop and 56px on mobile.
- It always stays visible: no hide-on-scroll, which means no motion to manage.
- `scroll-padding-top` equals the header height. Focused elements and anchor targets are never hidden under it (WCAG 2.4.11).

**States:**

| Element | Default | Hover | Focus | Active / current |
|---|---|---|---|---|
| Nav item | Ink text | Underline, 2px Navy | Two-part ring | `aria-current="page"` with a permanent 2px Navy underline. On Home, anchors are not marked current. |
| CTA | 2px Navy outline, Navy label, transparent fill | Navy fill, Paper label (12.54:1) | Two-part ring | Pressed style `[Verify]` |
| Menu button | Icon plus label | Underline | Two-part ring | `aria-expanded="true"` |
| Drawer | Hidden (`inert`) | n/a | Focus moves to the first link on open | Open |

**Keyboard behaviour:**

- Tab order: skip link, logo, nav items, language switcher, CTA.
- In the drawer, focus is trapped. Esc closes the drawer and returns focus to the Menu button. Clicking outside also closes it.
- The page behind the drawer is `inert` and does not scroll.
- Anchor links move focus to the target section heading.

**Screen-reader behaviour:**

- The header is a `<header>` landmark containing a `<nav aria-label="Main">` (FI: "Päävalikko").
- The Menu button is a `<button>` with `aria-expanded` and `aria-controls`.
- The drawer is a dialog with `aria-modal="true"` and a label.
- The CTA is a `<button>` if it opens the team-builder inline, or a link if it goes to `/#build-your-team`. It is a link with the anchor (6.4.1) to keep it simple.

**Responsive behaviour:**

- At ≥ 1024px the nav is inline. Below 1024px it moves to the drawer.
- With six items, test the English and Finnish labels at 1024 to 1279px. If they do not fit inline, the nav collapses to the drawer at that width too. The breakpoint is a token, so this needs no code fork.

### 6.2 Hero and proof strip

**Purpose:** one promise and one main action, with proof directly underneath (inspiration board, moves 1, 3 and 4).

**Ownership:** the Hero is a brand-owned signature section composed of shared primitives. The proof strip uses the shared `OutcomeMetrics` block.

#### 6.2.1 Hero anatomy

| Element | Spec | Copy |
|---|---|---|
| Ground | Navy band, full width, with the sun glow (4.6.2) | n/a |
| Eyebrow (optional) | Inter 600, 14px, `slate.200` | `[Copy]`, for example the delivery model in 3 to 5 words |
| H1, the promise | Montserrat 600, 48/34px, Paper, max 2 lines on desktop | `[Copy]`, about 6 words (research median), max 10 in English |
| Sub-line | Inter 400, 19px, `slate.200`, max 2 lines, max 60 characters per line | `[Copy]`: Nordic lead plus Helios team plus start time `[Verify: 3-week start]` |
| Primary CTA | Red button with Paper border (P5): "Build your team" `[Copy]`, goes to the team-builder | |
| Secondary CTA | Outline button, 2px Paper: "See references" `[Copy]`, goes to `/references/` | |
| Image (optional) | A real team or office photo on the right at ≥ 1024px, cropped to 4:5. Hidden on mobile to protect LCP. `[Verify: photography exists]` | |

Rules:

- One H1 per page.
- No carousel and no rotating words. The research shows rotating heroes are rare and they conflict with move 1.

#### 6.2.2 Proof strip anatomy

- **Position:** directly under the hero, on Navy, separated by a 1px `slate.200` rule at 30 % opacity (decorative).
- **Content:** 3 or 4 items. Each has:
  - a figure (Montserrat 600, 40px, Paper);
  - a label (Inter 400, 15px, `slate.200`);
  - an optional link "Read the story" to a reference card.
- **Amber:** one figure, the most important, uses `color.text.highlightOnDeep` (Amber, 6.56:1). This is the page's single amber highlight.
- **Proposed items, all facts-sheet dependent:**
  1. The developer headcount. The facts sheet must settle the 200+ versus 150+ conflict `[Verify]`.
  2. Years in business. The facts sheet must settle 12, 14+ or founded 2006 `[Verify]`.
  3. Start time "3 weeks" `[Verify]`.
  4. One outcome metric from an approved reference `[Verify: client consent, see 6.3.6]`.
- **In the prototype:** the four items show demo figures in an obviously placeholder form: "XX+" developers, "XX" years, "X weeks" to start, "XX %" outcome `[Demo]` (2.4).
- **Rule for the build:** an item with no approved fact is removed. No placeholder or conflicting number goes live. With fewer than 3 approved items, the strip is hidden.

#### 6.2.3 States and behaviour

- **Loading:** none. The section is SSG with no client-side data.
- **Motion:** no count-up animation on figures. It adds INP and motion risk for no information gain.
- **Responsive:**
  - At ≥ 1024px: hero text left, image right, strip in 4 columns.
  - At 640 to 1023px: hero stacked, strip in 2 columns.
  - Below 640px: hero stacked with no image, strip in a single column with figure and label side by side.
- **LCP:**
  - On mobile, the H1 text is the LCP element. There is no hero image, so the LCP should be fast.
  - On desktop, if a photo is used: AVIF/WebP, `fetchpriority="high"`, explicit width and height, ≤ 120 KB at 1x `[Proposed budget]`.

#### 6.2.4 Finnish allowance

- **H1:** must fit 3 lines in Finnish at 34px on a 375px screen. The H1 container has no fixed height.
- **Buttons:** wrap under each other at < 480px, full width.
- **Proof labels:** allow 150 %.

#### 6.2.5 Accessibility and analytics

- **Contrast:** H1 Paper on Navy is 12.54:1. Sub-line `slate.200` on Navy is 6.77:1.
- **Hidden figures:** none. Each figure and its label are one text unit (no figure-only content). Linked items have link text that includes the label, for example "[figure] [label], read the story" `[Copy]`.
- **Glow:** the sun glow is a CSS background, so it needs no alt text.

### 6.3 Case-study section and reference list page (new)

**Purpose:** show proof that fits Nordic buyers, without copying stories. Each story lives once on heliossolutions.co. Nordic Helios shows a reference card that links to the canonical page (CLAUDE.md; delivery plan S6; architecture 14.6).

**Ownership:**
- Shared: `CaseStudyCard`, `ContentGrid` and the attribution banner (architecture 10.4).
- Nordic Helios's own: the card variant (the "reference" mode), section order and copy.

#### 6.3.1 Home-page section

- **Placement:** after "How we work" and before the team-builder band. This follows the research pattern of proof high on the page, after the offer.
- **Ground:** Birch.
- **Anatomy:**
  - H2 "References" / "Referenssit" `[Copy]`;
  - a one-line intro `[Copy]`;
  - 3 cards;
  - a link "See all references" to `/references/`.
- **Layout:** at ≥ 1024px, a 3-column grid. At 640 to 1023px, 2 columns, with the third card wrapping. Below 640px, a single column. No carousel. Every card is visible without interaction.

#### 6.3.2 Reference list page

- **Anatomy:**
  - H1 "References" `[Copy]`;
  - an intro of up to 2 sentences explaining that full stories live on heliossolutions.co `[Copy]`;
  - 3 to 5 cards;
  - a closing CTA band "Build your team" linking to the team-builder.
- **Filters:** none at launch. With 5 or fewer cards, filters add noise. **Proposed:** add an industry filter when the list passes 8 cards (research: industry is the common Nordic filter).
- **Indexing:** the page is indexed. The cards hold only a Nordic Helios summary, never the story body (architecture 14.6).

#### 6.3.3 Card anatomy

| Element | Spec | Rule |
|---|---|---|
| Industry tag | Inter 600, 13px, `slate.700` on White, 4px radius | One tag only. FI label from the shared taxonomy `[Copy]` |
| Client line | Inter 600, 15px, Ink | Shows the client name only if consent is confirmed (6.3.6). Otherwise an anonymised descriptor, for example "Nordic healthcare provider" `[Copy]` |
| Title | Montserrat 600, 20px, Ink, max 3 lines (FI 4) | A Nordic Helios-written summary title (`custom_summary`), not the origin title copied verbatim (architecture 15.3) |
| Challenge | Inter 400, 16px, `slate.600`, 1 to 2 sentences | `[Copy]` per story |
| Outcome metric | Montserrat 600, 32px, Navy, plus an Inter label | Build: only an approved metric. If none is approved, the metric row is omitted and the card shows "Outcome" text instead. Prototype: one demo card shows "XX %" `[Demo]` and one shows the "Outcome" text, so reviewers see both. |
| Tech | Up to 4 text badges (Inter 13px, `slate.700`, 1px `slate.600` border) | Current stack names only. Obsolete names are dropped (delivery plan S6). |
| Disclosure label | Inter 13px, `slate.700`: "Client name withheld" or "Published with client permission" `[Copy]` | Always present (6.3.6) |
| Attribution | "Delivered by Helios" `[Copy]` | Architecture 14.4, step 8 |
| Link | "Read the full story on heliossolutions.co" with an external-site icon and visually hidden text "(opens heliossolutions.co)". FI cards add "(in English)" / "(englanniksi)". | Build: points at the canonical URL (C.6.2). Prototype: points at the heliossolutions.co home page `[Demo]`. Same tab. No `nofollow`: it is a group link. |
| Related article (optional, new in v0.2) | A text link under the card surface: "Related article: <post title>" `[Copy]`, Inter 15px, `color.link`, underlined | Shown only if an editor has linked a published Insights post in the same language to this story (`related_post`). At most one per card. Links to the post on nordichelios.com. |

- **Card surface:** White on Birch, 8px radius (`radius.control`, the brand kit's card radius), no shadow, 1px decorative border. The 16px `radius.panel` is kept for large panels only, such as the team-builder form panel (6.4.1).
- **Click target:** the whole card is clickable through the title link's pseudo-element. The card surface has one focusable element. The related-article link sits below the card surface, outside the clickable area, so it is a separate tab stop and cannot be clicked by mistake.
- **Two-way linking (v0.3 fix):** each Insights post shows at most **1** related reference card at its end (6.7.3). With the attribution link, that makes 2 cross-brand links, the cap in architecture 15.3. The editor sets both directions by hand. In the prototype, demo posts 1 and 3 each link to one demo reference card, and the matching cards link back. **Proposed:** automatic suggestions later, using the within-brand related-articles method in architecture 15.3.
- **Image:** none at launch. Story imagery belongs to the canonical page, which keeps the payload small and avoids consent issues with client photos. **Proposed:** add images later if the canonical stories supply approved ones.

#### 6.3.4 States

| State | Behaviour |
|---|---|
| Normal | 3 to 5 approved references |
| Fewer than 3 approved | The home section shows what exists (1 or 2 cards in a narrower grid). The list page shows them all. |
| Empty (0 approved) | The home section is not rendered. The list page shows "References are on their way. Ask us about relevant projects." `[Copy]` plus a contact link. The nav item stays. No fake or placeholder cards. |
| Loading | None. Cards come from local data files, so there is nothing to fetch. |
| Hover and focus | Hover lifts the card border to 2px Navy, with no movement. Focus shows the two-part ring around the card. |
| Withdrawn or revised story | Build concern (C.6.1) |

- **Reviewing states in the prototype (Proposed):** the list page accepts `?demo=empty` and `?demo=two` so reviewers can see the empty state and the narrow grid without editing data.

#### 6.3.5 Proposed stories (3 to 5, from the shared library)

All candidates are subject to their canonical pages existing on heliossolutions.co before launch (delivery plan S6). Until consent is confirmed, all are shown anonymised.

| # | Story (library working title) | Fit for Nordic buyers | Dependency |
|---|---|---|---|
| 1 | Patient records with Nordic e-ID login | The only library story with a Nordic identity integration, and named in CLAUDE.md and the delivery plan | Its single canonical home must be decided (D10; the default is heliossolutions.co). There are two copies on marici.io today. |
| 2 | IoT health telemonitoring | Nordic health and welfare technology is a strong buyer segment `[Verify with sales]`. Pairs with story 1. | Rebuilt with outcomes (delivery plan S6 flagship list) |
| 3 | Power BI analytics | Data angle. Bridges to SOL BI and to the P2 AI & data page. | Flagship list. SOL BI link added on the canonical page. |
| 4 | IoT and AI for CNC machines | Matches Finnish industrial and manufacturing buyers `[Verify with sales]` | Flagship list |
| 5 | Telematics and fleet partnership (merged story) | Long partnership, multi-country delivery | Only if the 24 versus 26 countries and 14 versus 17 years conflict is resolved. If not, replace it with the 6M-user web email service (also on the flagship list). |

The home section shows stories 1, 2 and 4 by default `[Verify with owner]`.

**In the prototype:** five demo cards built from stories 1 to 5 above, all anonymised (6.3.6), with demo summary titles, challenges and tech badges written as placeholders ("[Tech]") `[Demo]`. No client names, real metrics or real technology claims are shown.


#### 6.3.6 Consent and disclosure rules

1. **Default: anonymised.** Until written client consent is confirmed for a specific story (delivery plan S6 and the decisions table), cards show:
   - no client name;
   - no logo;
   - no client-identifying metric.
2. **Anonymised descriptor:** industry plus region plus size class, for example "Finnish industrial manufacturer". It must not make the client identifiable `[Copy, legal check]`.
3. **Metrics:** shown only when the client consent record covers metrics. Consent to a name does not imply consent to a metric.
4. **Disclosure label:** every card shows its disclosure label (6.3.3). In the prototype every card is `anonymized`. How the disclosure level and consent are stored and withdrawn in the build is in C.6.1.

#### 6.3.7 Accessibility

- **Structure:** cards are `<article>` elements with an H3 title, inside a `<ul>` list (the list conveys the count).
- **Link text:** names the destination site, with "(in English)" on Finnish pages.
- **Contrast:** metric Navy on White is 13.30:1. Tags `slate.700` on White are 8.52:1.

#### 6.3.8 Finnish derivative (later, Phase 6)

- **What it is:** a Finnish derivative is a new content item owned by `nordichelios`, with `derived_from_item_id` pointing at the canonical story (architecture 14.4, step 6).
- **URL and canonical:** it is published at `/fi/asiakastarinat/<slug>/` with its own self-canonical. It is indexed.
- **Content:** a materially reframed, Nordic angle, not a straight translation (architecture 14.6, "use when").
- **hreflang:** none between the derivative and the English canonical on heliossolutions.co, because they belong to different brands and entities (architecture 15.3).
  - If an English Nordic Helios derivative is made later, the two Nordic Helios locale variants link to each other with hreflang.
- **Upstream changes:** when the canonical story changes, the derivative owner gets a "source changed, review" task with a diff. A legal withdrawal unpublishes the derivative, which then returns 410.
- **Card behaviour:** on `/fi/referenssit/`, the card links to the Finnish derivative instead of the English canonical, and drops the "(in English)" note.
- **Before publishing:** a native Finnish review and a fresh consent check for Finnish-language use `[Verify with legal]`.

### 6.4 Team-builder flow

**Purpose:** the main conversion. Engagement type, team size, start timing, contact details, consent (delivery plan, Website 1 Phase 2).

**Ownership:** at build, the shared `packages/forms` schema-driven form. In the prototype, an app-local form written to the same schema-driven split (2.4 rule 8). The Nordic Helios field set and copy are brand-owned (architecture 10.4). Turnstile, the consent record and the lead service are build concerns (C.1).

**In the prototype:** the flow is complete in the front end, with every step, validation message and state, in EN and FI (8.5). Submitting sends nothing and shows the success state (6.4.4).

#### 6.4.1 Placement

- **Home:** a band on Spruce with id `build-your-team` / `kokoa-tiimisi`. This is the page's one Spruce band.
- **Form panel (`panel.form.bg`):** the band's H2 and one-line intro sit on Spruce in Paper (12.79:1) and `slate.200` (6.91:1). The form itself sits in a White `color.bg.surface` panel inside the band (16px radius, max width 840px). Every form colour is a light-ground token: Ink labels (16.88:1), `slate.700` hints (8.52:1), Slate input borders (5.54:1), Red error text and icons (5.20:1), the Red current-step marker (5.20:1) and Spruce success text (13.57:1 on White). The Next and Send buttons sit on White, so they need no Paper border, and every control inside the panel uses the light-surface focus ring: Ink inner, Amber outer (4.3.3, surface rule). No form text, border, marker or focus ring sits directly on Spruce.
- **Header and hero CTAs:** on Home, scroll to the band and move focus to its H2. From other pages, go to `/#build-your-team` or `/fi/#kokoa-tiimisi`.
- **Contact page:** the same component with the intent preset to `general` (6.4.2a, 6.4.5).
- **Island:** the form is a client component island on a static page (architecture 10.2).

#### 6.4.2 Steps and fields

| Step | Field | Type | Required | Options / rule |
|---|---|---|---|---|
| 1. What do you need? | Engagement type | Radio cards | Yes | "A dedicated team" leads to intent `team`. "Tech consulting" leads to intent `consulting`. "Something else" leads to intent `general`. `[Copy]` |
| 2. Team | Team size | Radio | Yes for `team`; skipped for `general` | 1 to 2, 3 to 5, 6 to 10, more than 10 `[Verify bands with sales]` |
| 2. Team | Roles | Checkbox group | No | The nine roles on the current site's team-builder: business analyst, UI/UX designer, technical architect, backend developer, frontend developer, full-stack developer, mobile developer, tester, DevOps engineer (`docs/content/_current-site-raw.md` (local working file, not in the repo); strings in 8.5) |
| 2. Consulting | Topic (Proposed) | Radio | Yes for `consulting` | Architecture, modernisation, data and AI, other `[Verify]` |
| 3. Timing | Start timing | Radio | Yes (except `general`) | Within X weeks `[Demo]` (build: the facts-sheet value, 8.2), in 1 to 3 months, later, not sure yet |
| 4. About you | Full name | Text, `autocomplete="name"` | Yes | 2 to 100 characters |
| 4. About you | Work email | Email, `autocomplete="email"` | Yes | Valid email format |
| 4. About you | Company | Text, `autocomplete="organization"` | Yes | 2 to 120 characters |
| 4. About you | Phone | Tel, `autocomplete="tel"` | No | International format allowed |
| 4. About you | Country | Select | Yes | Defaults to Finland on `/fi/`, no default on EN `[Proposed]` |
| 4. About you | Message | Textarea | No | Max 2,000 characters, with a live count |
| 5. Consent and send | Privacy notice | Checkbox, unticked | Yes | "I have read the privacy notice" with a link `[Copy, legal]`. Lawful basis recorded per lead (architecture NFR-09). |
| 5. Consent and send | Marketing opt-in | Checkbox, unticked | No | Separate from the privacy notice `[Copy, legal]` |
| 5. Consent and send | Summary | Read-only list of answers, each with "Change" | n/a | Lets the user check without re-entering anything (WCAG 3.3.7) |
| Hidden | Build only: Turnstile token, locale, intent, brand, page URL, UTM tags (C.1) | System | n/a | Architecture 23.3 |

#### 6.4.2a Steps shown per intent and variant (v0.3 fix)

| Entry | Intent | Steps shown | Total shown |
|---|---|---|---|
| Home band, header, hero | `team` | 1 Need, 2 Team (size, roles), 3 Timing, 4 About you, 5 Send | 5 |
| Home band, header, hero | `consulting` | 1 Need, 2 Consulting (topic), 3 Timing, 4 About you, 5 Send | 5 |
| Home band, header, hero | `general` | 1 Need, 2 About you, 3 Send | 3 |
| Contact page | `general` (preset) | 1 About you, 2 Send. Step 1 "Need" is not shown. | 2 |

- **Dynamic total:** the step indicator always counts only the steps shown for the chosen intent. If the user changes intent in step 1, the total updates and a polite live region announces it ("Step 1 of 3").
- **Skipped means not shown:** a skipped step is removed, not shown as optional. Start timing is therefore never asked for `general`.

**Progress:** a step indicator "Step 2 of 5". Labels are visible at ≥ 640px, and only "2 / 5" below that. The current step is marked in Helios Red with text, and `aria-current="step"`.

#### 6.4.3 Validation

- **When:** fields are validated on blur and on "Next". No validation on keystroke.
- **Errors:**
  - The message appears under the field, with an error icon in `color.feedback.error` and text, linked with `aria-describedby`. The field gets `aria-invalid="true"`.
  - On "Next" with errors, an error summary appears at the top of the step, listing each error as a link to its field. Focus moves to the summary.
  - Messages are specific, for example "Enter a work email, like name@company.fi" `[Copy]`. Never "Invalid input".
- **Client validation:** the shared Zod schema validates in the browser. In the prototype this is the only validation. Server-side validation is a build concern (C.1).
- **No disabled buttons:** "Next" and "Send" are never disabled. They validate on press instead.

#### 6.4.4 Submit, success and error states

| State | Behaviour in the prototype |
|---|---|
| Submitting | The button label changes to "Sending…" / "Lähetetään…" `[FI review]` with a spinner for about one second. The button gets `aria-disabled="true"`. A polite live region announces "Sending". No network request is made. |
| Success | Go to `/thank-you/` (FI `/fi/kiitos/`). The page shows an H1 confirmation, a demo response-time line `[Demo]`, the next steps and a link to References. Focus moves to the H1. Nothing was sent or stored. |
| Network or server error | Shown only on request, at `?demo=error` **(Proposed, prototype only)**. Answers stay on screen. An alert region shows "We could not send your request. Please try again, or email us at [email]" `[Demo]`, with a "Try again" button. |
| Other build states | Server validation errors, Turnstile failures and lead-service outages are specified in C.1 |

- **Data storage:** answers live in component state only. Nothing goes to `localStorage`, `sessionStorage`, cookies or the network. Leaving the page loses the draft.

#### 6.4.5 Contact page variant

The intent is preset to `general`, so only "About you" and "Send" are shown (6.4.2a). The page shows:

- the contact details block: group contact details by default (D4). A Nordic office (Tampere `[Verify]`), phone, email and business ID replace them once confirmed. The prototype shows a demo address block `[Demo]`;
- a map link, not an embedded map. An embed would load third-party content before consent.

#### 6.4.6 Accessibility

- **Grouping:** each step is a `<fieldset>` with a `<legend>`. Radio cards are real radio inputs with visible labels. The whole card is the label.
- **Focus between steps:** moving between steps sends focus to the step heading. The step change is announced in a polite live region.
- **Target size:** all controls are at least 44px high.

### 6.5 Footer and "Part of Helios Group" block

**Purpose:** practical contact and legal information, plus a visible group link with Nordic-specific wording (CLAUDE.md; architecture 4.5: "not identical footers").

**Ownership:**
- Nordic Helios's own: the footer layout.
- Shared: the `GroupBrandStrip` component, with Nordic Helios's own description text (architecture 10.4).

#### 6.5.1 "Part of Helios Group" block (top of footer)

- **Ground:** Navy.
- **Content:**
  - the sun mark;
  - H2 "Part of Helios Group" / "Osa Helios Groupia" `[Copy, D1 affects wording]`;
  - one Nordic-specific sentence `[Copy]`, for example "Our team in Finland works with Helios engineers in India, with the backing of the whole group" `[Verify every claim]`.
- **Sister brands,** each with a one-line description written for a Nordic Helios reader `[Copy]`:

  | Brand | Link | Description direction |
  |---|---|---|
  | Helios | heliossolutions.co | Group services and full case studies |
  | Helios Benelux | heliosbenelux.nl | The group's Dutch market team |
  | Marici | marici.io | Remote development and product studio |
  | SOL BI | solbi.ai | The group's generative-AI business intelligence product |

- **Naming:** brand names follow brand kit naming rules: "SOL BI", and "Marici" in running text.
- **"Helios Group" (v0.3, raised under D1):** the brand kit's naming rules prefer "Helios" or "Helios Solutions" over "Helios Group". CLAUDE.md, the delivery plan and the architecture all use "Part of Helios Group". This PRD keeps "Part of Helios Group" as CLAUDE.md decides, and lists the conflict in D1.
- **Excluded brands:** RaDelta is not listed. It is out of the delivery plan's scope `[Verify with group]`.
- **Links:** external links open in the same tab, with visible text naming the site.

#### 6.5.2 Main footer (below the block, still on Navy)

| Column | Content |
|---|---|
| Brand | Lockup (white version), endorsement line "a Helios company" in `slate.200`, one sentence `[Copy]` |
| Explore | Dedicated teams, Tech consulting, How we work, References, Insights, Contact |
| Contact | Group contact details by default (D4). A Nordic office address (Tampere `[Verify]`), phone, email and business ID (Y-tunnus) replace them once confirmed. Prototype: demo address block `[Demo]`. |
| Legal | Privacy policy, Cookie policy, Terms of use, Accessibility statement (P9), Cookie settings (reopens the consent banner), Whistleblowing channel `[Verify: does a group channel exist]` |

- **Bottom row:**
  - language switcher (EN | FI);
  - "© 2026 [legal entity]" `[Verify: entity name, from the legal baseline, delivery plan S2]`;
  - social links `[Verify: which accounts exist]`.
- **Contrast:** Paper on Navy is 12.54:1. `slate.200` on Navy is 6.77:1. Links are underlined.

#### 6.5.3 Responsive behaviour

- At ≥ 1024px: the group block uses 4 sister-brand columns, and the main footer uses 4 columns.
- At 640 to 1023px: 2 columns.
- Below 640px: single column. Each column is a plain list, not collapsed into accordions, so nothing is hidden.

#### 6.5.4 Accessibility

- **Landmarks:** `<footer>`, plus a `<nav aria-label="Footer">`. The group block is a `<section>` with its H2. Address details are in an `<address>` element.
- **Cookie settings:** a `<button>`, not a link. In the prototype it reopens the demo consent banner.

### 6.6 Language switcher, consent banner, 404 and 410

#### 6.6.1 Language switcher

- **Placement:** the header (desktop), the drawer (mobile) and the footer.
- **Links (one rule for the whole site, v0.3 fix):** each code links to the equivalent page in the other language. If no equivalent exists, it links to the nearest parent page that does exist in that language: for a post, the other language's Insights listing; if that listing does not exist, that language's home page.
- **Markup (v0.3 fix, WCAG 2.5.3 Label in Name):** the accessible name starts with the visible text. Markup: `<a lang="fi" hreflang="fi">FI<span class="visually-hidden"> Suomi, vaihda kieli suomeksi</span></a>` `[FI review]`, and `EN<span class="visually-hidden"> English, switch to English</span>`. No `aria-label` overrides the visible text. The current language carries `aria-current="true"`.
- **No flags** (finnish-touch brief).
- **No auto-redirect** by browser language. **Proposed.** The research found no precedent, and auto-redirects can block crawlers.

#### 6.6.2 Consent banner

- **In the prototype:** the banner is shown for its look and behaviour only. No scripts are gated, because the prototype loads no analytics or marketing scripts. Choices are not recorded. The shared `consent` package, Consent Mode v2 and server-side records are build concerns (C.3).
- **Layout:** a non-modal banner at the bottom. It does not block reading. It has three buttons of equal size and weight: "Accept all" / "Hyväksy kaikki", "Reject all" / "Hylkää kaikki", "Choose" / "Valitse" `[FI review]`.
- **Categories:** necessary (always on), analytics, marketing.
- **Withdrawal:** "Cookie settings" in the footer reopens the choices.
- **Focus:** focus does not jump into the banner. The banner sits after the skip link in tab order.
- **Language:** banner text follows the page language.

#### 6.6.3 404 and 410

See 5.3. Both use the standard layout with header and footer, plus a small sun mark as light (not the full hero glow).

### 6.7 Insights: blog listing and article page (new in v0.2, S-D1)

**Purpose:** show Nordic buyers how Helios thinks, in their context and language, and lead readers to references and the team-builder. Posts are Nordic adaptations of Helios articles (project owner decision, CLAUDE.md).

**Ownership:**
- Shared: `ArticleLayout`, TOC, `AuthorCard`, `KeyTakeaways`, `SourceList` (architecture 10.4, "Blog/article"), plus `ContentGrid`, `Breadcrumbs`, `CaseStudyCard` and the attribution banner.
- Nordic Helios's own: the typography scale and pull-quote style (the brand-specific part in architecture 10.4), the listing layout, section copy and the Nordic brand-voice rules.

**Research basis (v0.3):** blog layouts were not part of the research. The listing and article layouts below (no hero, sticky left TOC, card anatomy) are **Proposed**, built from the shared blocks in architecture 10.4. Blog patterns are added to the research backlog.

**In the prototype:** three demo posts (6.7.1). The content model, the AI drafting workflow, approvals and publishing are build concerns (C.7).

#### 6.7.1 Demo posts in the prototype (v0.3)

Each demo post is a Nordic adaptation of a real, live Helios article. It is rewritten for Nordic readers with a Nordic angle, not translated, and it carries the "Adapted from Helios Solutions" line with a link to the source. Sources were checked on heliossolutions.co on 16 December 2026.

| # | Helios source article (title as published, date) | Nordic angle | EN demo title `[Demo]` | FI draft title `[FI review]` | Related reference |
|---|---|---|---|---|---|
| 1 | "Privacy-First AI: The Competitive Edge For Regulated Industries", 2 March 2026, https://www.heliossolutions.co/blog/privacy-first-ai-the-competitive-edge-for-regulated-industries/ | Privacy-first AI for Nordic health and public services, framed by GDPR and the EU AI Act, and how a Finnish-Indian team handles access to sensitive data `[Verify: delivery practice]` | Privacy-first AI for Nordic health and public services | Yksityisyys edellä: tekoäly pohjoismaisissa terveys- ja julkisissa palveluissa | Story 1, patient records with Nordic e-ID login (demo card) |
| 2 | "AI-Native Development: The Next Evolution of Software Engineering", 2 February 2026, https://www.heliossolutions.co/blog/ai-native-development-the-next-evolution-of-software-engineering/ | What AI-native development means for a Nordic product team that works with a remote Helios team, and the role of the Nordic lead | AI-native development with a Nordic lead and a remote team | Tekoälynatiivi ohjelmistokehitys: pohjoismainen vetäjä ja etätiimi | None (shows the state with no related reference) |
| 3 | "The Data Foundation: Why Data Quality is Crucial for AI/ML Success", 13 March 2025, https://www.heliossolutions.co/blog/the-data-foundation-why-data-quality-is-crucial-for-ai-ml-success/ | Getting Finnish industrial and manufacturing data ready before AI: machine data, data ownership, quality checks | Data quality first: getting Finnish industrial data ready for AI | Datan laatu ensin: teollisuuden data valmiiksi tekoälyä varten | Story 4, IoT and AI for CNC machines (demo card) |

Rules for the demo posts:

1. **New text.** Each English body is written fresh for the prototype, 600 to 900 words, with 3 or 4 H2s so the TOC shows `[Demo]`. No sentence is copied from the source. Facts are limited to what the source article states, and any Nordic-specific claim is marked `[Verify]` in the content file.
2. **Finnish pages.** The Finnish version of each post shows the Finnish draft title, standfirst and key takeaways `[FI review]`. The body stays in English, marked `lang="en"`, under a visible note "Suomenkielinen teksti tulossa" ("Finnish text to follow") `[FI review]`.
3. **Byline and disclosure.** Author: "Nordic Helios editorial team" (D24). The meta row reads "Reviewed by the Nordic Helios editorial team" `[Demo]`. AI assistance is noted in the post metadata (D23).
4. **Sources.** The SourceList shows the Helios source article first, then the sources that article itself cites `[Demo]`. The source article entry has the same URL as the attribution link, so it counts once with it towards the cross-brand cap (6.7.3). Cited sources on other group sites are left out of the demo posts.
5. **Dates.** Demo dates are shown as "DD Month YYYY" placeholders `[Demo]`.
6. **Audit status.** Whether each source survives the heliossolutions.co URL audit (Keep, Update or Rewrite) is `[Verify]` before any real post is based on it (C.7.1).

#### 6.7.2 Listing page (`/insights/`, `/fi/artikkelit/`)

- **Anatomy:**
  - Breadcrumbs: Home > Insights;
  - H1 "Insights" / "Artikkelit" `[Copy]`;
  - an intro of up to 2 sentences `[Copy]`;
  - a grid of article cards, newest first;
  - a closing CTA band "Build your team" linking to the team-builder (Spruce, the page's one Spruce band).
- **Article card:** topic tag (Inter 600, 13px, `slate.700`), title (Montserrat 600, 20px, Ink, max 3 lines, FI 4), standfirst (Inter 400, 16px, `slate.600`, max 3 lines), published date and reading time (Inter 14px, `slate.700`). No image. White surface, 8px radius (`radius.control`), no shadow, 1px decorative border, as the reference card (6.3.3). The whole card is clickable through the title link. One tab stop per card.
- **Ground and layout:** Paper ground, cards in White. 3 columns at ≥ 1024px, 2 at 640 to 1023px, 1 below 640px.
- **Language:** each listing shows only posts published in its language.
- **Filters:** none at launch. **Proposed:** a topic filter once the listing passes 12 posts (research: industry is the common Nordic filter for case studies; blog filters were not part of the research).

#### 6.7.3 Article page (`/insights/<slug>/`, `/fi/artikkelit/<slug>/`)

| Order | Element | Spec |
|---|---|---|
| 1 | Breadcrumbs | Home > Insights > post title (shared `Breadcrumbs`). Wraps onto more lines when long; never truncates. |
| 2 | Topic tag | As on the card |
| 3 | H1 | Montserrat 600, 40px desktop, 30px mobile, Ink, max 70 % of the container width. Up to 3 lines in English and 4 in Finnish; no truncation. |
| 4 | Standfirst | Inter 400, 20px, `slate.600`, 1 to 2 sentences |
| 5 | Meta row | Byline "Reviewed by the Nordic Helios editorial team" until a named person agrees to be shown (D24), published date, updated date if different, reading time, all in `<time>` elements where they are dates |
| 6 | Attribution banner | "Adapted from Helios Solutions: <source title>" with a link to the source. FI adds "(in English)" / "(englanniksi)". `panel.attribution.bg` (Frost), 8px radius, Inter 15px, Ink text, link in `color.link`. |
| 7 | `KeyTakeaways` | 3 to 5 bullets in a `panel.takeaways.bg` (White) panel, 8px radius (`radius.control`), with a 3px `color.border.accent` left rule. Its heading is an H2 that is not counted for the TOC and not listed in it. |
| 8 | TOC | Built from the **body** H2s only (not KeyTakeaways or Sources). At ≥ 1024px a sticky column to the left of the body, with `top` equal to the header height (64px) plus `space.24`. Below 1024px a collapsed `<details>` block "On this page" / "Tällä sivulla" under the takeaways. Shown only when the body has 3 or more H2s. |
| 9 | Body | Inter 400, 17/1.6, max 70 characters per line. H2 Montserrat 600 28px, H3 Montserrat 600 22px. Inline links in `color.link`, underlined. |
| 10 | Pull quote (brand-specific) | Montserrat 500, 22/1.35, Navy (12.54:1 on Paper), with a 3px `color.border.accent` left rule. Always has a source. |
| 11 | `SourceList` | Numbered list of sources, each with a title, publisher and link. Its heading is not counted for the TOC. |
| 12 | `AuthorCard` full | Organisation author "Nordic Helios editorial team" with no photo, until a named person agrees (D24) |
| 13 | Related reference | 0 or 1 reference card (6.3.3) on a Paper section, never Birch, so the page keeps one light alternate |
| 14 | CTA band | Spruce band "Build your team" with the bordered red button (P5) |

- **AI disclosure (v0.3 fix):** follows the source default: AI assistance is noted in the post metadata, with a byline naming the human reviewer (delivery plan, decisions table; architecture 36, Q14). No separate visible AI line by default (D23).
- **Ground:** Paper. No Navy hero on article pages, which keeps the reading start calm and the LCP small. The only light alternate on an article page is the Frost attribution panel, which is a surface, not a ground (4.3.5).
- **Images:** optional, inside the body only, with alt text. No hero image. **Proposed budget:** ≤ 120 KB AVIF per image, lazy-loaded below the fold.
- **Cross-brand links (v0.3 fix):** at most 2 per post (architecture 15.3): the attribution link plus at most 1 related reference card. A SourceList entry with the same URL as the attribution link is the same link and counts once. Any other SourceList entry pointing at a group site counts towards the 2. Any extra cross-brand link needs a recorded editor override (C.7.1). Demo posts 1 and 3 therefore have 2 cross-brand links (attribution, with its SourceList entry, plus one related reference); demo post 2 has 1.

#### 6.7.4 Home-page teaser

- **Placement:** after References and before the team-builder band (7.6).
- **Content:** H2 "Insights" `[Copy]`, the 3 newest posts in the page language as article cards, and a link "All insights" to the listing.
- **Ground:** Paper.
- **Rule:** if fewer than 2 posts are published in the page language, the teaser is not rendered.

#### 6.7.5 States

| State | Behaviour |
|---|---|
| Normal | Posts listed newest first. The prototype has 3 demo posts in EN and FI. |
| No posts in a language | The listing, nav item, home teaser and footer link for that language are hidden. Prototype: viewable at `/insights/?demo=empty` **(Proposed, prototype only)**. |
| One language only for a post | The switcher follows the site rule in 6.6.1: the other language's listing, or home if that listing does not exist. |
| Loading | None. Pages are static. |
| Source revised or withdrawn, post withdrawn | Build concerns (C.7.2, C.5) |

#### 6.7.6 Finnish allowance

- **Titles and H2s:** 130 % plus single words up to 25 characters, with `hyphens: auto` and `lang="fi"` (4.4.3).
- **Breadcrumbs and TOC entries:** wrap; never truncate.
- **Cards:** titles allowed 4 lines in Finnish. Grid rows align to the tallest card.

#### 6.7.7 Accessibility

- **Structure:** the post is an `<article>`. One H1. The TOC is a `<nav aria-label="On this page">` (FI "Tällä sivulla"). `KeyTakeaways` is a `<section>` with a visible H2. `SourceList` is an `<ol>`.
- **Mixed language:** the attribution link on Finnish pages carries `lang="en"` on the English source title.
- **Links:** the attribution and source links say where they go. External links carry visually hidden "(opens <site>)".
- **Contrast:** all pairs come from 4.3.2. Frost panel: Ink 14.79:1, Teal link 5.07:1.

---

## 7. Wireframes

These are ASCII sketches at 1280px (desktop) and 375px (mobile). They show structure and order, not visual design. `[C]` marks a `[Copy]` slot and `[D]` a demo value. The "Prototype with demo content" strip (2.4) sits above the header on every page and is left out of the sketches.

### 7.1 Header

**Desktop (1280px), paper ground, sticky**

```
+------------------------------------------------------------------------------+
| [Skip to main content]  (visible on focus only)                              |
| (sun) Nordic Helios   Dedicated teams  Tech consulting  How we work          |
|                       References  Insights  Contact EN | FI (Build your team)|
+------------------------------------------------------------------------------+
```

At 1280px all items sit on one line. The sketch wraps for width only. `( )` marks the secondary outline button (P10).

**Mobile (375px), closed**

```
+-------------------------------------+
| (sun) Nordic Helios       [= Menu]  |
+-------------------------------------+
```

**Mobile (375px), drawer open**

```
+-------------------------------------+
| (sun) Nordic Helios       [x Close] |
|-------------------------------------|
|  Dedicated teams                    |
|  Tech consulting                    |
|  How we work                        |
|  References                         |
|  Insights                           |
|  Contact                            |
|-------------------------------------|
|  English  |  Suomi                  |
|  (        Build your team        )  |
|  a Helios company                   |
+-------------------------------------+
```

### 7.2 Hero and proof strip

**Desktop (1280px), Navy band, sun glow lower right**

```
+------------------------------------------------------------------------------+
|  EYEBROW [C]                                        +--------------------+   |
|                                                     |                    |   |
|  One promise in about six words [C]                 |   Real team or     |   |
|  on at most two lines                               |   office photo     |   |
|                                                     |   (4:5, optional)  |   |
|  Sub-line: Nordic lead, Helios team, start time [C] |                    |   |
|                                                     +--------------------+   |
|  [ Build your team ]  ( See references )                     .  glow  .      |
|------------------------------------------------------------------------------|
|  XX+ [D]           |  XX [D]           |  X weeks [D]     |  XX% [D]         |
|  developers        |  in business      |  to start        |  Read the story >|
+------------------------------------------------------------------------------+
```

`[D]` is a demo figure in the prototype (6.2.2). In the build each figure comes from the facts sheet. One figure is in Amber.

**Mobile (375px)**

```
+-------------------------------------+
|  EYEBROW [C]                        |
|  One promise in about               |
|  six words [C]                      |
|  Sub-line [C]                       |
|  [      Build your team      ]      |
|  (      See references       )      |
|-------------------------------------|
|  XX+ [D]    developers              |
|  XX [D]     in business             |
|  X weeks [D] to start               |
+-------------------------------------+
```

The mobile hero has no image, so the H1 text is the LCP element.

### 7.3 Case-study section and reference list

**Desktop (1280px), Birch section on Home**

```
+------------------------------------------------------------------------------+
|  References [C]                                                              |
|  One-line intro [C]                                                          |
|                                                                              |
|  +----------------------+  +----------------------+  +----------------------+|
|  | HEALTHCARE           |  | HEALTHCARE           |  | MANUFACTURING        ||
|  | Nordic healthcare    |  | Nordic care          |  | Finnish industrial   ||
|  | provider (anon.)     |  | organisation (anon.) |  | manufacturer (anon.) ||
|  | Summary title, max   |  | Summary title [C]    |  | Summary title [C]    ||
|  | three lines [C]      |  |                      |  |                      ||
|  | Challenge, 1 to 2    |  | Challenge [C]        |  | Challenge [C]        ||
|  | sentences [C]        |  |                      |  |                      ||
|  | XX% [D] metric label |  | Outcome text         |  | XX% [D] metric label ||
|  | [Tech] [Tech] [Tech] |  | [Tech] [Tech]        |  | [Tech] [Tech] [Tech] ||
|  | Client name withheld |  | Client name withheld |  | Client name withheld ||
|  | Delivered by Helios  |  | Delivered by Helios  |  | Delivered by Helios  ||
|  | Read the full story  |  | Read the full story  |  | Read the full story  ||
|  | on heliossolutions.co|  | on heliossolutions.co|  | on heliossolutions.co||
|  +----------------------+  +----------------------+  +----------------------+|
|                                                   See all references  >      |
+------------------------------------------------------------------------------+
```

A card with no approved metric shows "Outcome text" instead of a number.

**Mobile (375px)**

```
+-------------------------------------+
|  References [C]                     |
|  +-------------------------------+  |
|  | HEALTHCARE                    |  |
|  | Nordic healthcare provider    |  |
|  | Summary title [C]             |  |
|  | Challenge [C]                 |  |
|  | XX% [D] metric label          |  |
|  | [Tech] [Tech]                 |  |
|  | Client name withheld          |  |
|  | Read the full story on        |  |
|  | heliossolutions.co            |  |
|  +-------------------------------+  |
|  (cards 2 and 3 stacked)            |
|  See all references >               |
+-------------------------------------+
```

**Reference list page (desktop)**

```
+------------------------------------------------------------------------------+
| HEADER                                                                       |
| References [C]                                                               |
| Full stories live on heliossolutions.co [C]                                  |
| [card] [card] [card]                                                         |
| [card] [card]                                                                |
| --- Spruce band: Ready to build your team? [C]   [ Build your team ] ---     |
| FOOTER                                                                       |
+------------------------------------------------------------------------------+
```

**Empty state (list page)**

```
| References are on their way. Ask us about relevant projects. [C]             |
| ( Contact us )                                                               |
```

### 7.4 Team-builder

**Desktop (1280px), Spruce band**

```
+------------------------------------------------------------------------------+
|  Build your team [C]   (Paper text on Spruce)                                |
|  One-line intro [C]    (slate.200 on Spruce)                                 |
|  +------------------------------------------------------------------------+  |
|  | White form panel                                       Step 1 of 5     |  |
|  | [1 Need]--[2 Team]--[3 Timing]--[4 About you]--[5 Send]                |  |
|  |                                                                        |  |
|  | What do you need? (legend)                                             |  |
|  | +------------------+ +------------------+ +------------------+         |  |
|  | | (o) A dedicated  | | ( ) Tech         | | ( ) Something    |         |  |
|  | |     team         | |     consulting   | |     else         |         |  |
|  | +------------------+ +------------------+ +------------------+         |  |
|  |                                                       [ Next ]         |  |
|  +------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------+
```

**Mobile (375px), Spruce band, step 4 of 5 (team) with an error**

```
+-------------------------------------+
|  Build your team [C]  (on Spruce)   |
| +---------------------------------+ |
| | White form panel        4 / 5   | |
| | ! There is 1 problem            | |
| |   - Enter a work email (link)   | |
| | Full name                       | |
| | [_____________________________] | |
| | Work email                      | |
| | [_____________________________] | |
| | ! Enter a work email, like      | |
| |   name@company.fi               | |
| | Company                         | |
| | [_____________________________] | |
| | ( Back )        [ Next ]        | |
| +---------------------------------+ |
+-------------------------------------+
```

The step marker, error summary, fields and buttons all sit inside the White panel (AC-T10).

### 7.5 Footer and group block

**Desktop (1280px), Navy**

```
+------------------------------------------------------------------------------+
| (sun)  Part of Helios Group [C]                                              |
| Nordic-specific sentence [C]                                                 |
| Helios            Helios Benelux     Marici              SOL BI              |
| Group services    Dutch market team  Remote development  Generative-AI BI    |
| heliossolutions.co heliosbenelux.nl  marici.io           solbi.ai            |
|------------------------------------------------------------------------------|
| (sun) Nordic Helios | Explore          | Contact [D]       | Legal           |
| a Helios company    | Dedicated teams  | Group details [D] | Privacy policy  |
| One sentence [C]    | Tech consulting  | Street [V]        | Cookie policy   |
|                     | How we work      | Phone [V]         | Terms of use    |
|                     | References       | Email [V]         | Accessibility   |
|                     | Insights         | Business ID [V]   | Cookie settings |
|                     | Contact          |                   | Whistleblowing  |
|------------------------------------------------------------------------------|
| EN | FI                         (c) 2026 [legal entity V]         in  [V]    |
+------------------------------------------------------------------------------+
```

**Mobile (375px)**

```
+-------------------------------------+
| (sun) Part of Helios Group [C]      |
| Nordic sentence [C]                 |
| Helios: group services >            |
| Helios Benelux: Dutch team >        |
| Marici: remote development >        |
| SOL BI: generative-AI BI >          |
|-------------------------------------|
| (sun) Nordic Helios                 |
| a Helios company                    |
| Explore (list)                      |
| Contact (address block) [V]         |
| Legal (list)                        |
| EN | FI                             |
| (c) 2026 [legal entity V]           |
+-------------------------------------+
```

### 7.6 Home page order (for reference)

1. Header.
2. Hero and proof strip (Navy).
3. Two intents: Dedicated teams / Tech consulting (Paper). These are the two homepage intents in the delivery plan. Below them, a one-line **AI-assisted engineering and data** strip `[Copy]` with a short explanation of how the teams use AI-assisted engineering and data work (v0.3; delivery plan Website 1 Phase 4, "AI-assisted engineering and data angle"). Any figure in it depends on the facts sheet `[Verify]`. It is separate from the P2 AI & data page and does not link to it until that page exists.
4. How we work: the hybrid model explainer (Paper), with a reserved "Your Nordic lead" block `[Verify]` (M5 in 4.7).
5. Industries (Paper) `[Verify list with sales]`.
6. References (Birch).
7. Insights teaser: the 3 newest posts (Paper), new in v0.2 (6.7.4).
8. Team-builder band (Spruce).
9. Footer with the group block (Navy).

Grounds on Home: Navy (frame), Paper, Birch (the one light alternate) and Spruce (one band). That is four, which meets rule 4.3.5 item 4. Frost is not used on Home. Sections next to each other on Paper (intents, How we work, Industries) are separated by spacing and a decorative 1px divider. The rule departs from brief rule 4 and needs brand lead sign-off (D2).

### 7.7 Insights listing and article page

**Listing, desktop (1280px), Paper ground**

```
+------------------------------------------------------------------------------+
| HEADER                                                                       |
| Home > Insights                                                              |
| Insights [C]                                                                 |
| Intro, up to two sentences [C]                                               |
|                                                                              |
|  +----------------------+  +----------------------+  +----------------------+|
|  | DATA AND AI          |  | DELIVERY MODEL       |  | PRIVACY AND AI       ||
|  | Post title, max      |  | Post title [C]       |  | Post title [C]       ||
|  | three lines [C]      |  |                      |  |                      ||
|  | Standfirst, max      |  | Standfirst [C]       |  | Standfirst [C]       ||
|  | three lines [C]      |  |                      |  |                      ||
|  | DD Mon YYYY . X min  |  | DD Mon YYYY . X min  |  | DD Mon YYYY . X min  ||
|  +----------------------+  +----------------------+  +----------------------+|
|                                                                              |
| --- Spruce band: Ready to build your team? [C]   [ Build your team ] ---     |
| FOOTER                                                                       |
+------------------------------------------------------------------------------+
```

Topic names and dates are placeholders `[D]`. The three cards are the demo posts in 6.7.1.

**Article page, desktop (1280px), Paper ground**

```
+------------------------------------------------------------------------------+
| HEADER                                                                       |
| Home > Insights > Post title                                                 |
| DATA AND AI                                                                  |
| Post title, up to three lines (FI four) [C]                                  |
| Standfirst, one or two sentences [C]                                         |
| Reviewed by the Nordic Helios editorial team . DD Mon YYYY . X min [D]       |
| +--------------------------------------------------------------------------+ |
| | Adapted from Helios Solutions: Source article title (link)      (Frost)  | |
| +--------------------------------------------------------------------------+ |
| +-------------------+  +-----------------------------------------------+     |
| | On this page      |  | | Key takeaways                               |     |
| | 1. First H2       |  | | - Takeaway one [C]                          |     |
| | 2. Second H2      |  | | - Takeaway two [C]                          |     |
| | 3. Third H2       |  | | - Takeaway three [C]                        |     |
| | (sticky)          |  +-----------------------------------------------+     |
| +-------------------+                                                        |
|                        H2 First section                                      |
|                        Body text, max 70 characters per line [C]             |
|                        | Pull quote, Navy, Spruce rule, with source |        |
|                        H2 Second section ...                                 |
|                        Sources                                               |
|                        1. Source title, publisher (link)                     |
|                        2. Source title, publisher (link)                     |
|                        +-----------------------------------------------+     |
|                        | Nordic Helios editorial team (organisation)   |     |
|                        +-----------------------------------------------+     |
|  Related reference (Paper section, 0 or 1)                                   |
|  [reference card]                                                            |
| --- Spruce band: Ready to build your team? [C]   [ Build your team ] ---     |
| FOOTER                                                                       |
+------------------------------------------------------------------------------+
```

**Article page, mobile (375px)**

```
+-------------------------------------+
| (sun) Nordic Helios       [= Menu]  |
| Home > Insights > Post title        |
| DATA AND AI                         |
| Post title, up to four lines        |
| in Finnish [C]                      |
| Standfirst [C]                      |
| Reviewed by editorial team [D]      |
| +---------------------------------+ |
| | Adapted from Helios Solutions:  | |
| | Source title (link)             | |
| +---------------------------------+ |
| | Key takeaways                     |
| | - Takeaway one [C]                |
| [> On this page] (collapsed)        |
| H2 First section                    |
| Body text [C]                       |
| Sources (numbered list)             |
| Author card                         |
| Related reference card              |
| [      Build your team       ]      |
+-------------------------------------+
```

**Home teaser and case-study link, desktop (1280px)**

```
+------------------------------------------------------------------------------+
|  References (Birch)                                                          |
|  [card]                    [card]                    [card]                  |
|  Related article: Post     (no related post)         Related article: Post   |
|  title (link)                                        title (link)            |
|------------------------------------------------------------------------------|
|  Insights [C] (Paper)                                       All insights  >  |
|  [article card]            [article card]            [article card]          |
+------------------------------------------------------------------------------+
```

---

## 8. Content requirements

### 8.1 Copy blocks and owners

In the prototype every block below holds demo copy `[Demo]`, written in the brand voice. This table lists who writes the real copy for the build. Blocks marked with † are replaced by the Nordic SEO/GEO content file when it arrives (8.6).

| Block | Page | EN owner | FI owner | Status | Dependencies |
|---|---|---|---|---|---|
| Hero promise, eyebrow, sub-line † | Home | Nordic Helios owner `[Verify name]` | Native Finnish writer | `[Copy]` | Positioning workshop (D3); SEO/GEO file (D26) |
| Proof strip figures | Home | Group facts sheet owner | Same | `[Verify]` | Facts sheet (D12) |
| Two intents (team, consulting) † | Home | Nordic Helios owner | Native writer | `[Copy]` | D3; D26 |
| AI-assisted engineering and data strip † | Home | Nordic Helios owner | Native writer | `[Copy]` | Delivery plan Website 1 Phase 4; facts sheet for any figure; D26 |
| How we work (hybrid model) † | Home | Nordic Helios owner | Native writer | `[Copy]` | Nordic lead role `[Verify]`; D26 |
| Industries list † | Home | Sales | Native writer | `[Verify]` | Sales input; D26 |
| Reference summaries (3 to 5) † | Home, References | Nordic Helios editor | Native writer | `[Copy]` | Canonical stories (S6), consent (D11), D26 |
| Insights posts | Insights | Prototype: 3 demo posts (6.7.1). Build: decided at build (D20), production path in C.7 | Prototype: Finnish draft titles, standfirsts and takeaways `[FI review]` | `[Demo]` | D20, D22 |
| Insights listing intro, home teaser heading, nav label | Insights, Home | Nordic Helios editor | Native writer | `[Copy]` | D21 |
| Key takeaways per post | Insights | Nordic Helios editor | Native reviewer | `[Copy]` | Approved post |
| Attribution line and byline | Insights | Nordic Helios editor | Native reviewer | `[Copy]` | D23, D24 |
| Author profiles | Insights | Nordic Helios owner | Native writer | `[Verify]` | D24 |
| Related-article links on reference cards | References, Home | Nordic Helios editor | Same | `[Copy]` | Published posts and approved stories |
| Team-builder labels, errors, help text | Home, Contact | UX writer | Native writer | `[Copy]` | Option bands from sales `[Verify]` |
| Thank-you page | Thank you | UX writer | Native writer | `[Copy]` | Response-time promise `[Verify]` |
| Contact page copy † | Contact | Nordic Helios owner | Native writer | `[Copy]` | D26 |
| Contact details | Contact, footer | Nordic Helios owner | n/a | `[Verify]` | D4 |
| Group block sentence and sister descriptions | Footer | Group brand lead | Native writer | `[Copy]` | D1 |
| Consent banner, privacy notice link text | Global | Legal | Legal (FI) | `[Copy]` | Legal baseline (delivery plan S2) |
| Legal pages | Privacy, cookies, terms | Legal | Legal (FI) | Group baseline + addendum | S2 exit gate |
| Accessibility statement | Accessibility | Accessibility lead | Native writer | `[Copy]` | Audit results |
| Meta titles and descriptions, H1s † | All | SEO | SEO + native writer | `[Copy]` | The audit found these missing today; D26 |

### 8.2 Facts sheet dependencies

Use only facts from the group facts sheet. Known conflicts are:

- developer headcount: 200+ or 150+;
- company age: 12 years, 14+ years, or founded 2006;
- the "3-week start" claim;
- the telematics story facts: 24 or 26 countries, 14 or 17 years;
- success-story counts: 400 or 1,500 (v0.3);
- the headquarters city and the office addresses (v0.3; see also D4).

In the prototype, every element that depends on these shows a demo value in an obviously placeholder form (2.4). In the build, until the facts sheet resolves a conflict, the element using it is hidden, and no placeholder number goes live.

### 8.2a Choosing source articles for Insights (Proposed)

The editor picks Helios articles that a Nordic buyer would search for and that Nordic Helios can reframe with a real Nordic angle. Working criteria:

1. The topic matches a Nordic Helios offer: dedicated teams, tech consulting, data and AI, or the delivery model.
2. A Nordic angle exists: Nordic regulation, public services, industries or buyer habits.
3. The source lists its sources and shares no client detail beyond its disclosure level.
4. The source is current. Obsolete technology names are dropped, as for references (delivery plan S6).
5. **The source survives the heliossolutions.co audit (v0.3 fix):** its audit verdict is Keep, Update or Rewrite, not Retire or Merge (delivery plan, Website 5). Until Phase 3 sharing grants exist, the heliossolutions.co owner's written permission to adapt it is stored with the post (C.7.1).

The three demo posts in 6.7.1 follow criteria 1 to 4. Criterion 5 is `[Verify]` for them. The list of real sources is decided at build (D20).

### 8.3 Finnish review

1. Finnish copy is written or adapted by a native writer, not machine-translated and left unreviewed.
2. For the build, a native reviewer approves every Finnish page on staging, including:
   - hyphenation and line breaks (4.4.3);
   - form messages;
   - the consent banner;
   - meta text;
   - URL slugs (D16, D21);
   - every Finnish Insights post, before it is published (C.7.2, step 6).
3. Native reviewers are a delivery-plan blocker: "translation cannot launch without them".
4. The blog adds review load before launch. Plan reviewer time per post `[Verify: hours per post]`.
5. **For the prototype:** a native reviewer checks the strings in 8.5 and the Finnish demo post titles in the review environment (2.4 rule 7) before the senior review, so the Finnish text-length test uses realistic strings. Full page review applies to the build.

### 8.4 Content rules

- **Writing style:** no em dashes, UK spelling in English, sentence case, no buzzwords (brand kit voice rules).
- **No Benelux copy:** no sentence copied from heliosbenelux.nl. Before content sign-off, run a similarity check against the Benelux site's copy.
- **No verbatim Helios copy in Insights:** each post is checked for similarity against its source article before approval (C.7.2, step 3).
- **CTA labels:** from the brand kit list where possible. "Build your team" is pending D8.
- **Alt text:** every image has meaningful alt text in the page language. Decorative images use `alt=""`.

### 8.5 Prototype UI strings in English and Finnish (v0.3)

Draft Finnish strings for the header, buttons and form labels. All Finnish strings are drafts `[FI review]`. They use the informal "sinä" form, common in Finnish B2B sites. The reviewer confirms the register (sinä or te) for the whole site.

**Header and navigation**

| Key | English | Finnish draft `[FI review]` |
|---|---|---|
| `skip.main` | Skip to main content | Siirry pääsisältöön |
| `nav.label` | Main | Päävalikko |
| `nav.teams` | Dedicated teams | Omistautuneet tiimit **or** Omat tiimit (open item, see below) |
| `nav.consulting` | Tech consulting | Teknologiakonsultointi |
| `nav.howWeWork` | How we work | Näin työskentelemme |
| `nav.references` | References | Referenssit |
| `nav.insights` | Insights | Artikkelit |
| `nav.contact` | Contact | Yhteystiedot |
| `nav.menu` / `nav.close` | Menu / Close | Valikko / Sulje |
| `lang.en` / `lang.fi` (visible) | EN / FI | EN / FI |
| `lang.fi.hidden` (always Finnish, `lang="fi"`) | Suomi, vaihda kieli suomeksi | Suomi, vaihda kieli suomeksi |
| `lang.en.hidden` (always English, `lang="en"`) | English, switch to English | English, switch to English |
| `lang.en.name` / `lang.fi.name` (drawer, each in its own language) | English / Suomi | English / Suomi |
| `prototype.strip` | Prototype with demo content | Prototyyppi, esimerkkisisältöä |

**Open item for the native Finnish reviewer: `nav.teams`.** Choose "Omistautuneet tiimit" or "Omat tiimit". "Omistautuneet" is a literal translation of "dedicated" and may read oddly in Finnish B2B copy; "Omat tiimit" ("your own teams") is used in `docs/content/nordic-prototype-copy.md`. The prototype shows "Omistautuneet tiimit" until the reviewer decides. The choice also sets the FI label in 5.2 and the footer Explore column.

**Buttons and links**

| Key | English | Finnish draft `[FI review]` |
|---|---|---|
| `cta.buildTeam` | Build your team | Kokoa tiimisi |
| `cta.seeReferences` | See references | Katso referenssit |
| `link.allReferences` | See all references | Kaikki referenssit |
| `link.readStory` | Read the story | Lue tarina |
| `link.fullStory` | Read the full story on heliossolutions.co | Lue koko tarina sivustolla heliossolutions.co (englanniksi) |
| `link.relatedArticle` | Related article | Aiheeseen liittyvä artikkeli |
| `link.allInsights` | All insights | Kaikki artikkelit |
| `link.adaptedFrom` | Adapted from Helios Solutions | Muokattu Helios Solutionsin artikkelista |
| `toc.title` | On this page | Tällä sivulla |
| `cta.contactUs` | Contact us | Ota yhteyttä |
| `form.next` / `form.back` | Next / Back | Seuraava / Takaisin |
| `form.send` / `form.sending` | Send / Sending… | Lähetä / Lähetetään… |
| `form.change` | Change | Muuta |
| `form.tryAgain` | Try again | Yritä uudelleen |
| `consent.acceptAll` | Accept all | Hyväksy kaikki |
| `consent.rejectAll` | Reject all | Hylkää kaikki |
| `consent.choose` | Choose | Valitse |
| `footer.cookieSettings` | Cookie settings | Evästeasetukset |

**Team-builder and contact form labels**

| Key | English | Finnish draft `[FI review]` |
|---|---|---|
| `tb.step` | Step {n} of {total} | Vaihe {n}/{total} |
| `tb.stepName.need` | Need | Tarve |
| `tb.stepName.team` | Team | Tiimi |
| `tb.stepName.consulting` | Consulting | Konsultointi |
| `tb.stepName.timing` | Timing | Aikataulu |
| `tb.stepName.about` | About you | Tietoa sinusta |
| `tb.stepName.send` | Send | Lähetä |
| `tb.need.legend` | What do you need? | Mitä tarvitset? |
| `tb.need.team` | A dedicated team | Oma kehitystiimi |
| `tb.need.consulting` | Tech consulting | Teknologiakonsultointi |
| `tb.need.other` | Something else | Jotain muuta |
| `tb.teamSize` | Team size | Tiimin koko |
| `tb.size.1` | 1 to 2 people | 1-2 henkeä |
| `tb.size.2` | 3 to 5 people | 3-5 henkeä |
| `tb.size.3` | 6 to 10 people | 6-10 henkeä |
| `tb.size.4` | More than 10 people | Yli 10 henkeä |
| `tb.roles` | Roles (optional) | Roolit (vapaaehtoinen) |
| `tb.role.businessAnalyst` | Business analyst | Liiketoiminta-analyytikko |
| `tb.role.uxDesigner` | UI/UX designer | UI/UX-suunnittelija |
| `tb.role.architect` | Technical architect | Tekninen arkkitehti |
| `tb.role.backend` | Backend developer | Backend-kehittäjä |
| `tb.role.frontend` | Frontend developer | Frontend-kehittäjä |
| `tb.role.fullstack` | Full-stack developer | Full-stack-kehittäjä |
| `tb.role.mobile` | Mobile developer | Mobiilikehittäjä |
| `tb.role.tester` | Tester | Testaaja |
| `tb.role.devops` | DevOps engineer | DevOps-insinööri |
| `tb.topic` | Topic | Aihe |
| `tb.topic.architecture` | Architecture | Arkkitehtuuri |
| `tb.topic.modernisation` | Modernisation | Modernisointi |
| `tb.topic.dataAi` | Data and AI | Data ja tekoäly |
| `tb.topic.other` | Other | Muu |
| `tb.start` | When would you like to start? | Milloin haluaisit aloittaa? |
| `tb.start.soon` | Within X weeks `[Demo]` | X viikon sisällä |
| `tb.start.months` | In 1 to 3 months | 1-3 kuukauden kuluttua |
| `tb.start.later` | Later | Myöhemmin |
| `tb.start.unsure` | Not sure yet | En ole vielä varma |
| `tb.about.legend` | About you | Tietoa sinusta |
| `tb.name` | Full name | Koko nimi |
| `tb.email` | Work email | Työsähköposti |
| `tb.company` | Company | Yritys |
| `tb.phone` | Phone (optional) | Puhelin (vapaaehtoinen) |
| `tb.country` | Country | Maa |
| `tb.country.placeholder` | Choose a country | Valitse maa |
| `tb.country.list` | Country names from the locale's standard list (Unicode CLDR), Finland first on `/fi/` | Maiden nimet kielen vakioluettelosta (Unicode CLDR), Suomi ensin |
| `tb.message` | Message (optional) | Viesti (vapaaehtoinen) |
| `tb.message.count` | {n} of 2,000 characters | {n}/2 000 merkkiä |
| `tb.privacy` | I have read the privacy notice | Olen lukenut tietosuojaselosteen |
| `tb.marketing` | Send me occasional news from Nordic Helios (optional) | Haluan saada satunnaisesti Nordic Helios -uutisia (vapaaehtoinen) |
| `tb.summary` | Check your answers | Tarkista vastauksesi |
| `err.summary` | There is {n} problem / There are {n} problems | Lomakkeessa on {n} virhe / {n} virhettä |
| `err.email` | Enter a work email, like name@company.fi | Anna työsähköposti, esimerkiksi nimi@yritys.fi |
| `err.name` | Enter your full name | Anna koko nimesi |
| `err.company` | Enter your company name | Anna yrityksesi nimi |
| `err.phone` | Enter a phone number with digits only, a leading + is allowed | Anna puhelinnumero numeroina, alussa saa olla + |
| `err.country` | Choose a country | Valitse maa |
| `err.message` | Shorten your message to 2,000 characters or fewer | Lyhennä viesti enintään 2 000 merkkiin |
| `err.privacy` | Tick the box to confirm you have read the privacy notice | Vahvista rastilla, että olet lukenut tietosuojaselosteen |
| `err.required` | Choose one option | Valitse yksi vaihtoehto |
| `live.sending` (polite live region) | Sending your request | Pyyntöäsi lähetetään |
| `live.stepTotal` (polite live region, on intent change) | Step {n} of {total} | Vaihe {n}/{total} |

All copy outside these three tables stays in English demo copy on Finnish pages, marked `lang="en"`, except the Finnish demo post titles, standfirsts and takeaways (6.7.1).

### 8.6 Nordic SEO/GEO content file (open item, v0.3)

- **What:** a Nordic SEO and GEO (generative engine optimisation) content file, to be supplied later by the Nordic Helios owner `[Verify: owner and date]`.
- **What it replaces:** the placeholder copy on Home, Contact and the case-study references (the blocks marked † in 8.1), including H1s, meta titles and descriptions.
- **How the prototype prepares for it:** all copy lives in content files per page and per language, keyed by the block names in 8.1. No copy is hard-coded in components. When the file arrives, its text replaces the demo copy block by block, and each component is re-checked against the Finnish text-length test (4.4.3).
- **Open decision:** D26.

---

## 9. Non-functional requirements

### 9.1 Accessibility (WCAG 2.2 AA)

| Area | Requirement | WCAG |
|---|---|---|
| Contrast | All text pairs come from the token tables (4.3.2). Text ≥ 4.5:1, large text and UI ≥ 3:1. Contrast pairs are checked automatically against the tokens (architecture 11.1, `a11y.json`). | 1.4.3, 1.4.11 |
| Focus | Two-part ring on every interactive element (4.3.3). Focus is never hidden by the sticky header or the consent banner. | 2.4.7, 2.4.11 |
| Keyboard | Every function works by keyboard. No keyboard traps, except the drawer's intentional, escapable trap. | 2.1.1, 2.1.2 |
| Skip link | First focusable element on every page | 2.4.1 |
| Landmarks and headings | One H1. Logical H2 and H3 order. `header`, `nav`, `main` and `footer` landmarks. | 1.3.1, 2.4.6 |
| Language | `<html lang="en">` or `lang="fi"`. Inline `lang` on language-switcher items and on any mixed-language phrase. | 3.1.1, 3.1.2 |
| Target size | Controls at least 44 × 44px (well above the 24px minimum) | 2.5.8 |
| Forms | Visible labels, error identification and suggestion, no redundant entry, autocomplete attributes | 3.3.1, 3.3.3, 3.3.7, 1.3.5 |
| Motion | Every motion token resolves to 0 under `prefers-reduced-motion: reduce`. No auto-playing carousels. Video, if added later, has controls and no autoplay. | 2.2.2, 2.3.3 |
| Reflow and zoom | No horizontal scroll at 320px. Text resizable to 200 %. | 1.4.10, 1.4.4 |
| Forced colours | Focus rings and borders survive Windows high-contrast mode | 1.4.11 |
| Statement | Accessibility statement page in EN and FI (P9) | n/a |
| Testing | axe on every template (zero serious or critical issues). Manual keyboard pass. Screen-reader pass with NVDA + Firefox and VoiceOver + Safari (iOS), in both languages. | Architecture 31.3 |

### 9.2 Performance budgets

The prototype is measured in the lab. Field targets apply to the build (C.8).

| Budget | Target in the prototype (lab, mobile profile) | Source |
|---|---|---|
| LCP | ≤ 2.5 s, aim 1.8 s | Architecture 25.4; CLAUDE.md |
| TBT (Moto G Power profile) | ≤ 200 ms. Stands in for INP, which needs field data. | Architecture 31.3 |
| CLS | ≤ 0.1 | Architecture 25.4 |
| JavaScript, first load | ≤ 100 KB gzip | Architecture 25.4 |
| Fonts | ≤ 2 font files on the critical path (Montserrat display weight, Inter variable); total WOFF2 `[Verify size]` | **Proposed** |
| Hero image (desktop only) | ≤ 120 KB AVIF at 1x, explicit dimensions, `fetchpriority="high"` | **Proposed** |
| Client components | Only the header toggle, language switcher, team-builder and consent banner | Architecture 10.2 |
| Rendering | Static pages built from local demo data. Build rendering is in C.6.1. | **Proposed** |
| Insights article pages | No client JavaScript beyond the shared header and consent banner. The TOC is CSS sticky with no scroll-tracking script. Mobile LCP is the H1 text. | **Proposed** |

---

## 10. Acceptance criteria

Each criterion is testable on the prototype. "Both languages" means EN and FI. Criteria that need a backend, a deployment or real content are in C.8.

### 10.1 Brand and tokens

- [ ] **AC-B1:** every colour used in the built CSS resolves to a Tier 2 or Tier 3 token from 4.3, including `color.border.accent` and the panel tokens. No raw hex values in component code (lint rule).
- [ ] **AC-B2:** the automated contrast check passes for every pair in the 4.3.2 tables. None of the "never use" pairs appears in rendered text, borders or UI graphics on any template. The logo's sun-mark artwork and the CSS sun glow are excluded from this check (4.2).
- [ ] **AC-B3:** the focus ring follows the nearest surface behind each control (4.3.3). On light surfaces, including the White panel inside the Spruce band: a 2px Ink inner ring and a 3px Amber outer ring with a 2px gap. On Navy or Spruce with no panel between: a Paper inner ring. Checked on every interactive element type, with a dedicated test for a control inside the White panel in the Spruce band, and in Windows forced-colours mode.
- [ ] **AC-B4:** every Helios Red button whose nearest surface is Navy or Spruce has a 1px Paper border. No red button on a light surface has one, including the Next and Send buttons on the White panel.
- [ ] **AC-B5:** headings render in Montserrat 500 or 600 only. No Montserrat 800 web font file is requested.
- [ ] **AC-B6:** Sun Amber used as text or a highlight appears only on dark surfaces, and at most once per page outside the focus ring. Logo artwork and the CSS glow are not counted.
- [ ] **AC-B7:** no more than one Spruce band per page. Aurora appears only on dark grounds.
- [ ] **AC-B8:** on every template, the `data-ground` values of section elements are Paper plus at most one of Birch or Frost, plus the Navy frame and at most one Spruce band (4.3.5 items 4 and 6). Panels and cards carry no `data-ground` and are not counted.
- [ ] **AC-B9:** at 375px and 1280px, at every scroll position on Home, the reference list, the Insights listing and an article, no more than one Helios Red primary button is in the viewport. The header CTA uses the secondary outline style (P10).
- [ ] **AC-B10:** the "Prototype with demo content" strip appears at the top of every page, in the page language (2.4).

### 10.2 Header

- [ ] **AC-H1:** the skip link is the first tab stop and moves focus to `<main>`, in both languages.
- [ ] **AC-H2:** at ≥ 1280px all six nav items, the language switcher and the CTA show on one line in English, and the measured widths are recorded against the `nav.*` tokens. At 1024 to 1279px, and in Finnish at any width, they either fit on one line or the nav collapses into the drawer. No truncation in either case.
- [ ] **AC-H3:** the header stays visible while scrolling. A focused element or anchor target is never covered by it (keyboard test down the full home page).
- [ ] **AC-H4:** the drawer opens with Enter or Space and closes with Esc, the close button or an outside click. Focus returns to the Menu button. The background is inert while it is open.
- [ ] **AC-H5:** the current page's nav item has `aria-current="page"`. The drawer button exposes `aria-expanded`.
- [ ] **AC-H6:** the CTA moves focus to the team-builder heading on Home. From other pages it goes to `/#build-your-team`, or `/fi/#kokoa-tiimisi` on Finnish pages.
- [ ] **AC-H7:** the header and drawer labels on Finnish pages use the 8.5 strings.

### 10.3 Hero and proof strip

- [ ] **AC-P1:** exactly one H1 and one primary button in the hero.
- [ ] **AC-P2:** the Finnish H1 fits within 3 lines at 375px with no clipping or sideways scroll.
- [ ] **AC-P3:** every demo figure uses the placeholder form in 6.2.2 ("XX+", "X weeks"). This includes the team-builder start option ("Within X weeks"). No plausible real number appears as a company or story claim, and none of the conflicting candidate values in 8.2 appears anywhere in the prototype: 200+ or 150+ developers; 12 years, 14+ years or founded 2006; a 3-week start; 24 or 26 countries; 14 or 17 years; 400 or 1,500 success stories.
- [ ] **AC-P4:** lab LCP ≤ 2.5 s on the mobile profile (Moto G Power). The LCP element is the H1 text on mobile.
- [ ] **AC-P5:** the sun glow is CSS only (no image request). Every text pair over it meets 4.5:1.
- [ ] **AC-P6:** no animation runs when `prefers-reduced-motion: reduce` is set.

### 10.4 Case-study section and reference list

- [ ] **AC-C1:** each card shows the industry tag, client line, title, challenge, outcome (metric or text), tech badges, disclosure label, attribution and link. In the prototype the link goes to the heliossolutions.co home page.
- [ ] **AC-C2:** every prototype card is anonymised: no client name, no logo, no real metric. Tech badges use the "[Tech]" placeholder.
- [ ] **AC-C3:** `/references/?demo=empty` shows the empty-state message and a contact link, and the home section is absent in that mode. `?demo=two` shows the narrow two-card grid.
- [ ] **AC-C4:** on Finnish pages, the card link includes "(englanniksi)" in its accessible name.
- [ ] **AC-C5:** each card surface has exactly one tab stop, and the whole card surface is clickable. A related-article link, where present, is a second, separate tab stop below the card surface.
- [ ] **AC-C6:** the cards for stories 1 and 4 show a related-article link to demo posts 1 and 3 in the page language. The other cards show none.

### 10.5 Team-builder

- [ ] **AC-T1:** the steps shown and the step total match 6.4.2a for each intent (`team` 5, `consulting` 5, `general` 3) and for the contact page (2). Changing intent updates the total and announces it. Checked in both languages.
- [ ] **AC-T2:** the privacy checkbox is unticked by default and required. The marketing checkbox is separate, unticked and optional.
- [ ] **AC-T3:** submitting with errors shows an error summary that takes focus, with links to each field. Each field error is linked with `aria-describedby`.
- [ ] **AC-T4:** a valid submit shows "Sending…", then lands on `/thank-you/` (or `/fi/kiitos/`) with focus on the H1. The network log shows no request carrying form data.
- [ ] **AC-T5:** "Next" and "Send" are never disabled before submit. A double click reaches the success page once.
- [ ] **AC-T6:** with `?demo=error`, submitting shows the error alert, the answers stay on screen, and "Try again" leads to the success page.
- [ ] **AC-T7:** no form data is written to `localStorage`, `sessionStorage` or cookies.
- [ ] **AC-T8:** every step passes the Finnish text-length test at 375px and 1280px, using the pseudo-locale and the 8.5 strings. Every visible label, option, step name, error message and live-region text in the team-builder and contact form comes from an 8.5 key, and the Finnish text matches 8.5.
- [ ] **AC-T9:** inside the Spruce band, every form label, hint, input border, error message, step marker, success message and focus ring renders on the White form panel, never directly on Spruce (computed-style check). Only the band's H2 and intro sit on Spruce.

### 10.6 Footer and group block

- [ ] **AC-F1:** the group block shows the four sister brands with Nordic Helios-specific descriptions. The text differs from the Helios Benelux footer.
- [ ] **AC-F2:** the contact column shows the demo group-details block marked as demo. No Nordic office address is shown as confirmed.
- [ ] **AC-F3:** the legal links (privacy, cookies, terms, accessibility) open their template pages in both languages. Cookie settings reopens the demo consent banner.
- [ ] **AC-F4:** the endorsement line "a Helios company" appears under the footer lockup.
- [ ] **AC-F5:** no footer column collapses or hides content at 375px.

### 10.7 Language, consent, errors

- [ ] **AC-L1:** the language switcher goes to the equivalent page in the other language, or follows the fallback rule in 6.6.1 when none exists. `html lang` matches the page language.
- [ ] **AC-L2:** the accessible name of each switcher link starts with its visible text ("EN", "FI") (WCAG 2.5.3). No `aria-label` overrides it.
- [ ] **AC-L3:** "Accept all", "Reject all" and "Choose" have equal visual weight. Rejecting leaves the site fully usable. The network log shows no third-party request on any page of the prototype.
- [ ] **AC-L4:** unknown paths show the 404 template and `/410-demo/` shows the 410 template, each in the language of the path.
- [ ] **AC-L5:** in the review environment (2.4 rule 7), every response, including the 404 and 410 templates, carries `X-Robots-Tag: noindex, nofollow`; every page has the robots `noindex, nofollow` meta tag; `robots.txt` disallows all; and a request without Cloudflare Access credentials cannot open any page (if the preview URL is used).

### 10.8 Insights

- [ ] **AC-I1:** the listing and three article pages exist in both languages, built from the demo posts in 6.7.1.
- [ ] **AC-I2:** every demo post shows the "Adapted from Helios Solutions" line with a working link to its real source article.
- [ ] **AC-I3:** each Finnish post shows its Finnish draft title, standfirst and takeaways. Its English body is marked `lang="en"` under the "Suomenkielinen teksti tulossa" note.
- [ ] **AC-I4:** article pages use the shared `ArticleLayout`, TOC, `AuthorCard`, `KeyTakeaways` and `SourceList` blocks. The TOC lists body H2s only, renders only with 3 or more, is a `<nav>` labelled in the page language, and its sticky top clears the header.
- [ ] **AC-I5:** each post shows at most 1 related reference card, on a Paper section. Counting the attribution link (a SourceList entry with the same URL counts once with it), the related reference and any other group-site source, a post has at most 2 cross-brand links. Checked on all three demo posts: posts 1 and 3 have 2, post 2 has 1.
- [ ] **AC-I6:** breadcrumbs and TOC entries wrap and never truncate. Article and listing pages pass the Finnish text-length test at 375px and 1280px.
- [ ] **AC-I7:** lab mobile LCP on an article page ≤ 2.5 s, with the H1 as the LCP element.
- [ ] **AC-I8:** `/insights/?demo=empty` hides the posts and shows the empty listing state. The meta row shows the editorial-team byline, and no separate visible AI line appears (D23).

---

## 11. Open decisions

"For" shows whether a decision is needed for the prototype (Proto), the build (Build) or both.

| # | Decision | Options | Default if not answered | For | Needed before | Owner |
|---|---|---|---|---|---|---|
| D1 | Brand name (conflict 1), and related naming | "Nordic Helios" (delivery plan, architecture, domain) or "Helios Nordic" (brand kit). Also: "Part of Helios Group" (CLAUDE.md) versus the brand kit's preference for "Helios" or "Helios Solutions"; and the endorsement line, which only fits "Nordic Helios" | "Nordic Helios"; "Part of Helios Group"; endorsement line kept | Proto, Build | Prototype design sign-off (logo art) | Group brand lead + Nordic Helios owner |
| D2 | How Nordic the palette is (conflict 2) | A + Finnish touch; A with Helios tokens only; B; C | A + Finnish touch, with the five Proposed tokens (approved for this draft). The direction is Helios-led: the Helios theme is the base and the Nordic touch is small. The research preferred Direction B and found A the closest to Helios Benelux, so the Benelux-similarity risk (architecture 33, R3) must be carried by content, photography and the Nordic offer (3.2). Confirm the reworded ground rule (4.3.5 item 4). | Proto | Prototype design sign-off | Group brand lead |
| D3 | Positioning against Helios Benelux (conflict 3) | The split in 3.2, or another | "Different messaging and markets, shared proof" (delivery plan), using the 3.2 split | Build | Copy for the build (D26) | Nordic Helios owner + Benelux owner |
| D4 | Nordic office details (conflict 4) | Tampere address, phone, email, business ID | Group contact details by default; prototype shows a demo block | Build | Build content freeze | Nordic Helios owner |
| D5 | Focus ring | Brand kit amber-only ring, or the two-part ring | Two-part ring following the nearest surface (P4, 4.3.3), approved for this draft | Proto | Token build | Group brand lead |
| D6 | Red button on dark grounds | Paper border, or an inverted button | 1px Paper border (P5), approved for this draft | Proto | Token build | Group brand lead |
| D7 | Display weight | Montserrat 800 (kit), or 500 to 600 | 600 for H1 and H2, 500 to 600 for H3 (P6), approved for this draft | Proto | Token build | Group brand lead |
| D8 | Header CTA label, style and conversational entry | "Build your team", "Book a call", "Get a proposal"; primary or secondary style; a "How can we help?" box | "Build your team" as a secondary outline button (P10). The team-builder is the conversational way in; no free-text box at launch (M6). | Proto | Prototype design sign-off | Nordic Helios owner |
| D9 | Lead intents | Add `team` and `consulting` to the shared intent list, or map them to existing intents | Add both to the shared list | Build | Lead service work (C.1) | Backend lead |
| D10 | Where the patient-records story lives | heliossolutions.co, or nordichelios.com (delivery plan, Website 4 option) | heliossolutions.co, the single canonical. CLAUDE.md fixes this default; the other option is listed only because the delivery plan allows it. | Build | Shared library S6 | Group content lead |
| D11 | Client consent for references | Per-story consent for name, logo and metrics | All cards anonymised until consent is confirmed; all prototype cards are anonymised | Build | Build content freeze | Group content lead + legal |
| D12 | Group facts (headcount, age, 3-week start, success stories, HQ city) | Facts-sheet values | Prototype: placeholder figures. Build: hide any element without an approved fact. | Build | Build content freeze | Group facts sheet owner |
| D13 | CRM | Any CRM through the adapter | Leads stored per brand and emailed to the Nordic Helios owner | Build | Lead service work | Group |
| D14 | Swedish | EN + FI only, or add SV | EN + FI only | Proto, Build | Prototype scope | Nordic Helios owner |
| D15 | Launch order conflict | Delivery plan: Nordic Helios first, RaDelta out of scope. Architecture 31.3: RaDelta first, Nordic Helios second. | Delivery plan order (highest authority for scope) | Build | Programme plan | Programme owner |
| D16 | URL slugs | Slugs in 5.1 (English and Finnish, all Proposed), or alternatives; aligning `/fi/referenssit/` and `/fi/asiakastarinat/` | Slugs in 5.1, subject to native and SEO review | Proto, Build | Prototype routes | SEO + Finnish reviewer |
| D17 | Accessibility statement and whistleblowing link | Include either or both | Include the accessibility statement. Include whistleblowing only if a group channel exists. | Build | Legal pages | Legal |
| D18 | Response-time promise and fallback email | For example "one working day" | Prototype: demo line. Build: no time promise shown until confirmed. | Build | Build content freeze | Nordic Helios owner |
| D19 | RaDelta in the group block | List it, or not | Not listed (not in delivery plan scope) | Proto | Prototype design sign-off | Group brand lead |
| D20 | Insights posts (changed in v0.3) | Demo posts only in the prototype; number and choice of real posts at build | **Demo posts in the prototype (6.7.1); real posts decided at build** | Proto, Build | Build planning | Nordic Helios owner |
| D21 | Insights slugs | `/fi/artikkelit/`, `/fi/blogi/`, `/fi/nakemyksia/`; English `/insights/` or `/blog/` | `/insights/` and `/fi/artikkelit/`, subject to native and SEO review | Proto | Prototype routes | SEO + Finnish reviewer |
| D22 | Blog production path at launch (v0.3 fix) | Wait for the AI content engine (architecture 31.6); or an interim path | Interim path with the controls in C.7.2: a bot account opens the pull request, a CODEOWNERS editor approves, the approver is not the requester, a DPIA covers the interim agent, and a voice test set of at least 30 reviewed examples exists. Any control that cannot be met is listed as a departure the owner accepts. | Build | Build planning | Nordic Helios owner + AI lead |
| D23 | AI-assistance disclosure (v0.3 fix) | Source default (metadata plus a human-reviewed byline); a visible line on the page as well; none | Source default: AI assistance noted in metadata, with a byline naming the reviewer (delivery plan decisions table; architecture 36, Q14). A visible line is **Proposed** only if legal asks for it under the EU AI Act review. | Proto, Build | Build planning | Legal |
| D24 | Article author and byline | A named Nordic Helios person; an organisation author | "Nordic Helios editorial team" as author and reviewer byline until a named person agrees to be shown | Proto, Build | Build content freeze | Nordic Helios owner |
| D25 | Reference and source link targets at launch | Current live URLs (interim) re-pointed later; or wait for final canonicals | Interim live URLs confirmed by the group content lead and tracked as `interim`, with re-pointing at Website 4 and 5 launch and the link checks in C.6.2. Launch is not blocked; target 3 references `[Verify]`. | Build | Build content freeze | Group content lead + Nordic Helios owner |
| D26 | Nordic SEO/GEO content file (new in v0.3) | Supplied before the build, or during it | Supplied later; replaces placeholder copy on Home, Contact and case studies block by block (8.6). The prototype keeps demo copy until then. | Build | Build content freeze `[Verify: date]` | Nordic Helios owner |

### 11.1 Proposed departures in the step 5 prototype (for the team lead)

The step 5 prototype build (branch `step-5-pages`, 16 December 2026) adds interaction patterns that the project owner asked for. Where a pattern departs from this PRD, it is built, marked **Proposed** in the code, and listed here. Each one needs a keep or drop decision before the build. The reference site is the one recorded in `docs/research/` or the inspiration board; "none" means the pattern has no reference source.

| # | Pattern in the prototype | Departs from | Reference | Decision needed | Owner |
|---|---|---|---|---|---|
| P-S1 | Header is transparent over the home hero, then solid Paper with a soft shadow after scrolling | 6.1 (solid header, not transparent over the hero) | Common on the reviewed sites; none specific | Keep or drop | Frontend lead + brand lead |
| P-S2 | Header hides on scroll down and returns on scroll up. Never hides near the top, with focus inside it, or with a panel open | 6.1 (no hide-on-scroll) | Systematic | Keep or drop. Check with a screen magnifier user | Frontend lead + accessibility |
| P-S3 | The header CTA opens a "How can we help?" panel with topic chips that start the team-builder at the right intent. The drawer shows the same chips | 6.1 and D8 (CTA is a plain link to the team-builder) | Reaktor; L&T Technology Services (inspiration board move 6) | Keep the panel, or return to a plain link | Nordic Helios owner |
| P-S4 | Motion tokens: 150, 250 and 400 ms and one ease-out curve; every value is 0 under reduced motion | 4.3.6 (no motion tokens) | None | Approve the tokens | Design system lead |
| P-S5 | Hover and pressed red `#A82E23` (`color.action.primary.bgHover`), white text 6.82:1. Secondary buttons fill on hover; a 0.98 press scale | 4.3.4 (hover red `[Verify]`; underline on hover) | Supplied by the project owner | Approve the value for the brand kit | Group brand lead |
| P-S6 | Animated link underline and sliding arrows | 4.3.2, 4.3.3 (static states) | None | Keep or drop | Design system lead |
| P-S7 | Linked cards lift 4px with a soft shadow (`shadow.soft`); media zooms slightly | 6.3.4 and 6.7.2 (border to 2px Navy, no movement, no shadow) | None | Keep or drop | Brand lead |
| P-S8 | Reference cards carry an abstract sun-light graphic on Navy (decoration, no photo) | 6.3.3 (no image at launch) | None; outcome-first title from Twoday, metric on the card from Solita | Keep the graphic or remove it | Brand lead |
| P-S9 | Sections fade up once when they enter the viewport. Only content below the fold is hidden first, never the H1 | 4.3.6 (no reveal motion) | None | Keep or drop | Frontend lead |
| P-S10 | The hero sun glow rises once on load; three Aurora lines draw across the hero. New decoration tokens `color.decor.sunCore` (Red) and `color.decor.sunHalo` (Amber), Navy only | 4.6.2 (static glow); 4.3.2 (no sun decoration tokens) | Valtech (orb, inspiration board); Nitor (glow lines) | Approve the motion and the two tokens | Group brand lead |
| P-S11 | Proof figures count up once when visible. Placeholder figures stay static, so the prototype shows no count-up | 6.2.3 (no count-up) | Futurice | Keep or drop. Check INP | Frontend lead |
| P-S12 | Reading-progress bar (Navy) on article pages, driven by a scroll listener | 9.2 (no scroll-tracking script on articles) | None | Keep or drop. It sends no data | Frontend lead |
| P-S13 | KeyTakeaways heading reads "In brief" / "Lyhyesti" | 6.7.3 ("Key takeaways" working label) | Solita; Bouvet ("Kort oppsummert") | Choose the label `[Copy]` | Nordic Helios owner + Finnish reviewer |
| P-S14 | Footer: oversized "Nordic Helios" wordmark that rises into view, an Aurora line drawn across the top edge, and one block per office with business ID `[Demo]` | 6.5.2 (one contact column, no wordmark) | Futurice, Columbia Road (offices), Nitor | Keep or drop each part | Brand lead |
| P-S15 | "Reduce motion" toggle in the footer next to the accessibility statement. The choice is kept in `localStorage` (`nh-motion`), not a cookie, and needs no consent `[Verify with legal]` | 6.5.2, 6.6.2 (no toggle, no stored preference) | Nitor | Keep, and confirm the storage with legal | Legal + accessibility |
| P-S16 | Team-builder and contact form show an inline success state with focus on its heading. No `/thank-you/` page in the prototype | 6.4.4 and 5.1 (thank-you page) | None | **Decided 16 Dec 2026 by the team lead:** keep the inline state in the prototype. The thank-you page is a build item (C.9, OP12) | Frontend lead + analytics |
| P-S17 | Consulting topics in the team-builder use the copy file's four topics (`docs/content/nordic-prototype-copy.md` 3.2) | 8.5 `tb.topic.*` strings | None | Pick one list | Nordic Helios owner |
| P-S18 | Country field uses a short demo list (Nordic countries, then "Other") | 6.4.2 (full CLDR list) | None | Full list at build | Frontend lead |

---

## 12. Traceability

| Requirement | Source file | Section |
|---|---|---|
| Next.js App Router, RSC, TypeScript, Tailwind v4, DTCG tokens, Radix or React Aria | Architecture; CLAUDE.md | 8, 11.2; "What is already decided" |
| App at `apps/web-nordichelios`, separate app in the monorepo | Architecture | 10.1, Diagram 4 |
| Three-tier tokens (4.3) | Architecture | 11.2 |
| Helios palette, type pair, radius, icons, voice | Brand kit v0.1 | Colour, Typography, UI tokens, Voice |
| Nordic layer patterns (4.1) | `docs/research/nordic-b2b-design-research.md` | Patterns |
| Paper, Birch, Frost, Spruce, Aurora tokens | `docs/research/finnish-touch-colour-brief.md`; research | Proposed tokens; Implications, Direction A |
| Two-part focus ring (P4) | Research (finding); brand kit (departure) | Implications, focus ring; UI tokens |
| Bordered red button on dark grounds (P5) | Research | Implications, focus ring and red on dark |
| Montserrat 500 to 600 (P6) | Research; inspiration board | Typography options; "What not to copy" |
| Finnish text-length allowance and testing | finnish-touch brief; delivery plan | Section 5; Website 1 Phase 2 |
| Launch scope: Home, Contact, references, legal, 404/410; AI & data is P2 | Delivery plan; CLAUDE.md | Website 1 target site map |
| Redirects for `/test-home/`, `/contact-us-copy/`, `/ota-yhteytta/` | Delivery plan; CLAUDE.md | Website 1 site map and Phase 0 |
| `?lang=fi` to `/fi/` | Architecture; CLAUDE.md | 4.3 Nordic Helios; 31.3 SEO method step 3 |
| hreflang en, fi, x-default | Architecture; CLAUDE.md | FR-06; 4.3 |
| Team-builder steps and intents | Delivery plan | Website 1 Phases 2 and 3 |
| Shared lead service, consent capture, Turnstile | Delivery plan; architecture | S5; 23.3, 10.4 |
| References link to the canonical; never copies; 3 to 5 stories | Delivery plan; CLAUDE.md; architecture | S6, Website 1 Phase 1; 14.6 |
| Patient-records candidate | Delivery plan; CLAUDE.md | Website 1 Phase 1; Website 4 site map |
| Flagship story list | Delivery plan | S6 |
| Anonymised until consent | Delivery plan | S6; Decisions table (client consent) |
| Disclosure levels, withdrawal, attribution banner | Architecture | 14.4 |
| Finnish derivative at `/fi/asiakastarinat/`, own canonical, no cross-brand hreflang | Architecture | 14.4, 14.6, 15.3 |
| "Part of Helios Group" footer, not identical | CLAUDE.md; delivery plan; architecture | Decided list; S3; 4.5 |
| Header and footer brand-owned; primitives shared | Architecture; CLAUDE.md | 10.4, 11.2 |
| Endorsement line, logo rules | Brand kit | Logo rules |
| Sun as light; one promise; numbers with links; real people; conversational way in | Inspiration board | Six moves |
| WCAG 2.2 AA | CLAUDE.md; architecture; delivery plan | Quality bars; NFR-11; S3 |
| LCP, INP, CLS, TBT, JS budget | Architecture; CLAUDE.md | 25.4, 31.3; Quality bars |
| Consent before analytics, Consent Mode v2 | Delivery plan; architecture | S2; FR-05, 10.4 |
| Structured data: Organization with the Nordic office | Delivery plan; architecture | Website 1 Phase 3; 20.2, FR-07 |
| Security headers, CSP | Architecture; delivery plan | 23.3, 31.3; S4 |
| Facts only from the facts sheet | Delivery plan; CLAUDE.md | S1; Facts |
| Native Finnish review | Delivery plan | Website 1 Phase 4; Decisions table |
| Differentiation from Benelux | Architecture; delivery plan | 11.4; 33 R3; Website 1 Phase 1 |
| Office details default to group | CLAUDE.md; delivery plan | Known conflicts 4; Decisions table |
| Insights blog in the current build (S-D1) | CLAUDE.md (owner decision, 16 December 2026); departs from the delivery plan | "What is already decided", Blog; delivery plan Website 1 Phase 6 |
| Blog posts are derivatives: own canonical, reframed, attributed, never verbatim | Architecture; CLAUDE.md | 14.4 step 6, 14.6, 15.3; Blog |
| ArticleLayout, TOC, AuthorCard, KeyTakeaways, SourceList | Architecture; CLAUDE.md | 10.4; Blog |
| Brand-owned typography scale and pull-quote style | Architecture | 10.4 |
| AI draft, human approval (Mode A), native Finnish review | Architecture; delivery plan; CLAUDE.md | 21.4, 17 agent 5; AI publishing, Website 1 Phase 6; Blog |
| Attribution and AI-assistance disclosure | Architecture; delivery plan | 15.2 (attribution block); S2 (EU AI Act review) |
| BlogPosting JSON-LD from content fields | Architecture; delivery plan | 20.2; S3 (SEO package, Article) |
| hreflang only between EN and FI of the same post on nordichelios.com | Architecture; CLAUDE.md | 15.2, 15.3; Blog |
| Max 2 cross-brand links per post | Architecture | 15.3 |
| Article template on the shared template list | Delivery plan | S3 |
| Reference cards link to related posts, and posts to references | Proposed (owner request for v0.2); architecture `case_study_ref` block | 15.2 |
| References at launch from Git records, events after Phase 3 | Architecture | 15.1, 31.5, 10.2 |
| Interim link targets because heliossolutions.co launches fifth | Delivery plan | Launch order per website; Website 4 site map |
| Team-builder form in a White panel on Spruce | Research contrast method; PRD 4.3.2 | Never-use pairs (Red on Spruce 2.60:1) |
| Ground rule reworded (4.3.5 item 4) | finnish-touch brief (departure) | Rules for the touch, rule 4 |
| Front-end prototype first, no deployment or live backend (S-D2) | Project owner instruction in chat, 16 December 2026; departs from the delivery plan | Website 1 Phases 2 to 5 |
| Demo content only; forms send nothing; Finnish strings for header, buttons and form labels | Project owner instruction, 16 December 2026 | n/a |
| Demo posts adapted from 3 real Helios articles | Project owner instruction; heliossolutions.co blog, checked 16 December 2026 | URLs in 6.7.1 |
| Nordic SEO/GEO content file replaces placeholder copy (D26) | Project owner instruction, 16 December 2026 | n/a |
| Focus ring and red-button border follow the nearest surface | WCAG 1.4.11, 2.4.7; PRD 4.3.2 ratios | Paper on White 1.06:1 |
| One red primary per screen; header CTA secondary (P10) | Brand kit; inspiration board | UI tokens ("One per screen"); "What not to copy" |
| AI-assisted engineering and data angle on Home | Delivery plan | Website 1 Phase 4 |
| AI disclosure in metadata with a human-reviewed byline (D23) | Delivery plan; architecture | Decisions table (AI disclosure policy); 36 Q14 |
| Max 2 cross-brand links: attribution plus 1 related reference | Architecture | 15.3 |
| Mode A: approver is not the requester | Architecture | 21.4, 21.2 |
| AI go-live gates for the interim blog path | Delivery plan; architecture | AI content engine, exit gate and "test set of at least 30 reviewed examples"; 31.6 |
| Similarity threshold default 0.15 | Architecture | 17, agent output example (`threshold: 0.15`) |
| Source articles must survive the heliossolutions.co audit | Delivery plan | Website 5 URL audit |
| Label in Name on the language switcher | WCAG 2.2 | 2.5.3 |
| Departures from moves 5 and 6 (M5, M6) | Inspiration board | Six moves |

---

## Appendix A. Research summary

Sources:

- `docs/research/nordic-b2b-design-research.md` (18 sites, checked 16 December 2026; 74 hex values confirmed from CSS);
- the two raw run files;
- `docs/research/finnish-touch-colour-brief.md`.

Key findings used in this PRD:

1. **Helios Navy already reads Nordic.** It sits in the deep navy family used by Columbia Road `#002A3A`, Eficode `#003e51` and Gofore `#0f3d51`.
2. **Grounds:** Nordic sites prefer tinted grounds or sections. Warm off-whites appear on Bouvet and Knowit as page grounds, on Visma's sections and on Vincit's header and footer.
3. **Buttons:** most peers use ink or navy buttons. None uses red for the primary button. This PRD keeps Helios Red, at the project owner's direction, and uses it sparingly as the only action colour.
4. **Type:** none of the 18 uses Montserrat. Most headings sit at light weights (300 to 500) with negative tracking, in sentence case. Netlight's hero and Solita's display face (700 and 800) are the exceptions. Hence P6.
5. **Heroes:** the median is 6 words, mostly with one CTA.
6. **Case-study detail pages converge** on: in brief, challenge, solution, result, three metrics, quote, and a named contact. Industry is the common filter. Futurice adds a language filter.
7. **Group footers are normal locally:** Futurice, Columbia Road, Reaktor.
8. **Peer accessibility is uneven:**
   - a global `:focus-visible` rule on only 5 of 18;
   - full reduced-motion handling on 2 of 18;
   - several weak focus rings (amber or sand at 2 to 2.5:1).
   The brand kit's amber-only ring would repeat that fault, hence P4.
9. **Finnish design habits:** few colours at full strength, generous space, nature neutrals. Finnish UI strings can grow 200 to 300 %.
10. **Finland's flag blue** (PMS 294, commonly converted to `#002F6C`) sits next to Helios Navy. White on `#002F6C` is 12.93:1 and on Helios Navy 13.30:1. No separate "Finland blue" token is needed. (These values are truncated. The finnish-touch brief rounds the same ratios to 12.94 and 13.31.)

## Appendix B. Internal review

The `prd-reviewer` subagent reviewed v0.2 on 16 December 2026. It found 47 items: 4 High, 15 Medium and 28 Low. Items 12 to 19 and 33 to 47 were carried from the v0.1 review (v0.1 Appendix B). Verdict on v0.2: not ready for approval. The blog content model was sound, but its launch path relied on Phase 3 and 4 machinery, skipped the AI go-live gates and lacked Mode A separation of duties.

How v0.3 handles them, as the project owner asked:

- Items 1 to 11 are fixed. Where the fix concerns the build rather than the prototype, it sits in Appendix C.
- Low items that touch the visual or front-end sections are fixed in the body.
- Backend-only Low items are listed as open points in C.9 (OP1 to OP8).

**Review of v0.3 (16 December 2026).** The `prd-reviewer` subagent reviewed the first v0.3 draft and found 30 items: 1 High, 8 Medium, 21 Low. As the project owner asked, items 1 to 6 are fixed in place (change V9) and the statuses below are corrected where that review found a claim false or partial. Items 7 to 30 stay open for a later revision:

- **Appendix C, before build planning:** 7 (missing AI gates), 8 (approver check not enforced), 9 (Git publishing departs from architecture 21.2).
- **Low:** 10 to 30, covering the byline wording, Finnish 404/410 and banner strings, cross-reference slips, demo states, token tiers, typography and radius listings, a remove-before-build checklist, consent-button style, and URLs for third-party claims.

| # | Severity | Finding (short) | Resolution in v0.3 |
|---|---|---|---|
| 1 | High | Cross-brand link cap broken by 2 related references | **Fixed after the v0.3 review.** At most 1 related reference per post (6.3.3, 6.7.3, 6.7.1 table). The first v0.3 draft still broke the cap, because the SourceList repeats the source article (v0.3 review item 1). Now a SourceList entry with the same URL as the attribution link counts once (6.7.1 rule 4, 6.7.3, C.7.1). AC-I5, AC-I9b. |
| 2 | High | Interim launch path relies on Phase 3 and 4 machinery; AI gates skipped | **Partial.** Done in C.7: "At launch (interim)" column in C.7.2; bot-account PRs and CODEOWNERS (21.2); source URL plus permission record until Phase 3 (C.7.1). AC-AI1. Still open (v0.3 review item 7): the budget-cap gate and the AI-outage test are missing, and D22 lists only 2 of the gates. |
| 3 | High | Mode A: no reviewer ≠ requester control | **Partial.** The rule is in C.7.2 steps 1, 4 and 6, with requester and approver fields in C.7.1 and AC-I6b. Still open (v0.3 review item 8): nothing enforces it, because the names are typed into the post file and GitHub does not stop the requesting editor approving. |
| 4 | High | Focus ring and red-button border keyed to section ground, fail on the White panel | **Fixed.** Nearest-surface rule in 4.3.3, 4.3.4 and 6.4.1; never a Paper ring on light. AC-B3, AC-B4 with a White-panel test. |
| 5 | Medium | AI-disclosure default contradicts the sources | **Partial.** Source default adopted: metadata flag plus a reviewed byline, "Nordic Helios editorial team" until a named person agrees (6.7.3, C.7.1, D23, D24). Still open (v0.3 review item 10): the text says the byline names the human reviewer, but the team byline names nobody, and the approver's name is not yet required in metadata. |
| 6 | Medium | Source articles may be retired when heliossolutions.co launches | **Fixed.** 8.2a criterion 5 (audit verdict, written permission); C.7.1 Source row; re-pointing covered by C.6.2 rule 3. |
| 7 | Medium | Link check can block a legal-withdrawal deploy; `final` links may redirect | **Fixed in C.6.2** rule 4: scheduled, non-blocking for removals, `final` fails on any redirect, `www` URLs. AC-C5 drill. |
| 8 | Medium | No mechanism for a 410 at launch | **Fixed in C.5.** Withdrawal PR adds the slug to the 410 or 301 map. AC-S1, AC-I11b. |
| 9 | Medium | Post field list incomplete | **Fixed in C.7.1.** Full required field list. AC-I1b. |
| 10 | Medium | Token gaps for the accent rule and panels | **Fixed.** `color.border.accent` and the Tier 3 panel table in 4.3.2. |
| 11 | Medium | Similarity check untestable | **Fixed in C.7.2** step 3: overlap ≤ 0.15, **Proposed** from architecture 17. Tool name still `[Verify]` (OP9). AC-I5b. |
| 12 | Medium | Two red primaries on one screen | **Fixed.** Header CTA is a Navy outline (P10, 6.1, 4.2). AC-B9. |
| 13 | Medium | 800-weight claim inconsistent | **Fixed.** 4.1 reworded to match 4.4.1. |
| 14 | Medium | AI-assisted engineering and data angle missing on Home | **Fixed.** Strip added to 7.6 and 8.1. |
| 15 | Medium | Logo and glow break the amber rules | **Fixed.** Exemption in 4.2 (Amber row) and 4.3.5 item 5; P13. |
| 16 | Medium | Language switcher Label in Name | **Fixed.** Markup in 6.6.1; strings in 8.5. |
| 17 | Medium | Conflict 4 the wrong way round | **Fixed.** Group details by default in 3.2, 4.6.1, 6.4.5, 6.5.2, 7.5 and C.2. |
| 18 | Medium | "Helios Group" naming not flagged | **Fixed.** Note in 6.5.1; added to D1. |
| 19 | Medium | Moves 5 and 6 not labelled as departures | **Fixed.** M5 and M6 in 4.7; D8. |
| 20 | Low | Orphaned hover row in 6.3.4 | **Fixed.** Row restored to the table. |
| 21 | Low | SSG an unlabelled departure from 10.2 | **Open point** C.9 OP1 (build only). |
| 22 | Low | S-D1 misses two delivery-plan departures | **Open point** C.9 OP2 (build only). |
| 23 | Low | `tb_start` values and "All insights" event | **Open point** C.9 OP3 (analytics, build only). |
| 24 | Low | Two switcher fallback rules | **Fixed.** One rule in 6.6.1, used by 6.7. AC-L1. |
| 25 | Low | Mobile team-builder sketch has no White panel | **Fixed.** 7.4 redrawn. |
| 26 | Low | TOC H2 count and sticky offset | **Fixed.** Body H2s only; top = header height plus `space.24` (6.7.3). |
| 27 | Low | Related-references ground unspecified; no DOM marker | **Fixed.** Related reference on Paper (6.7.3); `data-ground` in 4.3.5 item 6. |
| 28 | Low | Insights layouts lack research basis | **Fixed.** Labelled **Proposed** in 6.7. |
| 29 | Low | Breadcrumb wrap and H1 line rule | **Fixed.** 6.7.3, 6.7.6, 7.7. |
| 30 | Low | Re-pointing task owner missing from D25 | **Open point** C.9 OP4 (build only). |
| 31 | Low | `BlogPosting` has no `image` | **Open point** C.9 OP5 (structured data, build only). |
| 32 | Low | Nav sentence misworded; no nav spacing tokens | **Fixed.** 5.2 reworded; `nav.gap` and `nav.itemPaddingX` in 4.3.6; widths recorded in AC-H2. |
| 33 | Low | Aurora glow tint not in 4.7 | **Fixed.** P13. |
| 34 | Low | Small unlabelled departures; P3 says "fails" | **Fixed.** P3 reworded; P11, P12 added; 4.4.1 P6. |
| 35 | Low | Interim lockup not Proposed | **Fixed.** 4.5. |
| 36 | Low | Focus ring implementation underspecified | **Fixed.** Two-outline method in 4.3.3. |
| 37 | Low | Real-looking figures used as placeholders | **Partial** in the first v0.3 draft: neutral "XX+" and "X weeks" placeholders (2.4, 6.2, 6.3.3, 7.2, 7.3), but the team-builder still offered "Within 3 weeks" and AC-P3 listed only some conflict values (v0.3 review item 2). Both corrected after the v0.3 review (6.4.2, 8.5, AC-P3). |
| 38 | Low | Facts dependencies incomplete | **Fixed.** 8.2. |
| 39 | Low | Vincit and Visma described as page grounds | **Fixed.** 4.1 and Appendix A. |
| 40 | Low | `/test-home/` 410 vs 301 conflict not noted | **Open point** C.9 OP6 (redirects, build only). |
| 41 | Low | R3 citation inconsistent | **Fixed.** 3.2. |
| 42 | Low | Security headers credited to 23.3 | **Open point** C.9 OP7 (build only). |
| 43 | Low | New slugs not labelled | **Fixed.** 5.1 URL notes, Proposed under D16. |
| 44 | Low | Team-builder step logic contradictory | **Fixed.** Step table per intent in 6.4.2a. |
| 45 | Low | Build goal on SEO loss incomplete | **Open point** C.9 OP8 (build only). |
| 46 | Low | D10 note | **Fixed.** 11, D10. |
| 47 | Low | Appendix A #10 ratios | **Fixed.** Truncation footnote. |

## Appendix C. Developer handoff notes

This appendix keeps the backend and integration decisions made in v0.1 and v0.2, so that the production build can start from them after the prototype is approved. Nothing here is built in the prototype. Written for the frontend lead, the backend lead and the AI lead.

| Section | Topic |
|---|---|
| C.1 | Lead service and team-builder mapping |
| C.2 | SEO, hreflang, sitemaps and structured data |
| C.3 | Consent and analytics |
| C.4 | Security headers and form security |
| C.5 | Redirect map, 404 and 410 |
| C.6 | References in production, including link targets and link checks |
| C.7 | Insights publishing path |
| C.8 | Build acceptance criteria |
| C.9 | Open points for the build |

Prototype copy for Home, the team-builder and Contact (EN, with FI drafts), rewritten from the current site, is in `docs/content/nordic-prototype-copy.md`; the official Nordic SEO/GEO content file replaces it (8.6, D26).

### C.1 Lead service mapping

| Field | Value |
|---|---|
| Endpoint | Shared lead service, one endpoint per brand (delivery plan S5) |
| Brand | `nordichelios` |
| Intents | `team`, `consulting`, `general`. "Team" and "consulting" are not in the S5 shared intent list today, so the default is to add them (D9). |
| Consent record | Privacy-notice version, timestamp, locale, marketing opt-in yes or no |
| Delivery | CRM adapter once a CRM is chosen. Until then, leads are stored per brand and emailed to the Nordic Helios owner (D13). |
| Storage | Per-brand lead store, in the EU (architecture NFR-10) |
| Spam | Turnstile, honeypot, rate limit, origin check (architecture 23.3) |
| Hidden fields | Turnstile token, locale, intent, brand `nordichelios`, page URL, UTM tags (only if consent allows) |
| Server validation | The server re-validates with the shared Zod schema and returns field errors in the same shape as the client |
| Build-only states | Server validation error: back to the step with the error summary. Turnstile failure: message and retry, no data lost. Lead service down: same as a network error, with the fallback email `[Verify]` (D18). Idempotency key on every submit. |

### C.2 SEO and structured data

- **Meta:** a unique `<title>` (≤ 60 characters) and meta description (≤ 155 characters) per page and language `[Copy]`. Open Graph and Twitter cards, with a social image per language.
- **Canonical:** every page self-canonical. Query parameters are stripped from canonicals.
- **hreflang:**
  - `en`, `fi` and `x-default` (pointing at EN) on every page pair.
  - Reciprocal, and only between Nordic Helios's own locale variants. Never across brands (architecture 15.3).
  - **Insights:** hreflang links only the EN and FI versions of the same post on nordichelios.com (same `translation_group_id`). A post in one language has no alternate. There is never an hreflang link to the Helios source article on heliossolutions.co.
- **Sitemaps:** one sitemap per locale, referenced from `/sitemap.xml`. They list only URLs whose canonical is on nordichelios.com. The thank-you, 404 and 410 pages are excluded.
- **robots.txt:** present (it returns 404 today, architecture 4.3). Allows crawling. Points at the sitemap. Staging is `noindex` and behind Cloudflare Access.
- **Structured data,** generated from typed fields (architecture 20.2):
  - `Organization` on every page:
    - `name` (D1), `url`, `logo` (SVG and PNG);
    - `address`: omitted until an address is confirmed. The Nordic office `PostalAddress` (Tampere `[Verify]`) is added once D4 is settled (delivery plan, Phase 3);
    - `contactPoint` with phone and email `[Verify]`, `areaServed` Finland and the Nordic countries `[Verify]`;
    - `parentOrganization` Helios, only if legally accurate `[Verify: legal entity]`;
    - `sameAs` for the social accounts `[Verify]`.
  - `WebSite` on the home page, with `inLanguage`.
  - `BlogPosting` on every Insights article, generated from content fields, never from free LLM output (architecture 20.2):
    - `headline`, `description` (standfirst), `datePublished`, `dateModified`, `inLanguage`;
    - `author` as a `Person` or `Organization` (D24);
    - `publisher` as the Nordic Helios legal entity `[Verify: entity name]`;
    - `mainEntityOfPage` as the post's own canonical URL;
    - **Proposed:** `isBasedOn` pointing at the Helios source URL, to state the derivation in data as well as on the page.
  - `Blog` or `CollectionPage` on the listing pages **(Proposed)**.
  - `BreadcrumbList` on inner pages.
  - No `FAQPage` unless a real FAQ block exists.
- **Headings:** one H1 per page. The audit found the H1, meta title and description missing today.
- **Migration:** the full method in architecture 31.3 applies: URL inventory, single-hop map tested in CI, staging crawl, sitemap submission, and 8-week monitoring.

### C.3 Consent and analytics

- **Default deny.** No analytics or marketing tag loads before opt-in (delivery plan S2; architecture FR-05).
- **Loader:** Google Consent Mode v2 through the shared `consent` package. The current GTM container for nordichelios.com is mapped to the new loader `[Verify: container ID]`.
- **Events:** no personal data in any event (no name, email, phone, company or message text).

| Event | Parameters | Trigger |
|---|---|---|
| `nav_click` | item | Header nav link |
| `header_cta_click` | none | Header CTA |
| `menu_open` | none | Mobile drawer opens |
| `lang_switch` | from, to | Language switcher |
| `hero_cta_click` | which | Hero buttons |
| `proof_click` | item_id | Proof strip link |
| `reference_click` | story_id, placement, language | Reference card |
| `tb_start` | entry | First interaction with the team-builder |
| `tb_step_complete` | step, intent | Each "Next" that passes validation |
| `tb_submit_success` | intent | Lead accepted |
| `tb_submit_error` | type | Any submit failure |
| `tb_abandon` | last_step | `pagehide` after `tb_start` without success |
| `related_post_click` | story_id, post_slug | Related-article link under a reference card |
| `insights_card_click` | post_slug, placement | Article card on the listing or home teaser |
| `toc_click` | post_slug | TOC link |
| `attribution_click` | post_slug | "Adapted from Helios Solutions" link |
| `source_click` | post_slug, position | Source list link |
| `article_cta_click` | post_slug | CTA band on an article |
| `group_brand_click` | brand | Group block link |
| `footer_click` | item | Footer link |
| `error_404`, `error_410` | path | Error page view |

The thank-you page view also counts as a conversion, as a fallback if JavaScript events fail.

### C.4 Security headers and form security

- **Edge headers:** HSTS (preload after validation), an enforced CSP (no `unsafe-inline` for scripts; nonces for the consent loader), `frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying unused features, and `X-Content-Type-Options: nosniff`. Target: A-grade (architecture 23.3, 31.3).
- **Forms:** Turnstile, origin check, idempotency key, server-side validation, rate limiting (architecture 23.3).
- **Third parties:** no third-party script before consent. No embedded maps or videos at launch.
- **Testing:** a ZAP scan in CI before launch (delivery plan, Phase 5).

### C.5 Redirect map

All rules run at the edge (Cloudflare Bulk Redirects or Next.js `redirects`). They are single-hop, with no chains, and every row is asserted in CI (architecture 31.3, SEO method step 4).

| # | Old URL | Status | Target | Source |
|---|---|---|---|---|
| R1 | `/` | 200 | `/` (new home) | Delivery plan site map |
| R2 | `/contact-us/` | 200 | `/contact-us/` (rebuilt) | Delivery plan; Proposed path kept |
| R3 | `/test-home/` | 301 | `/` | Delivery plan; CLAUDE.md |
| R4 | `/contact-us-copy/` | 301 | `/contact-us/` | Delivery plan; CLAUDE.md |
| R5 | `/ota-yhteytta/` | 301 | `/fi/ota-yhteytta/` | Delivery plan; CLAUDE.md |
| R6 | `/?lang=fi` | 301 | `/fi/` | Architecture 4.3 and 31.3 (query to path) |
| R7 | `/ota-yhteytta/?lang=fi` | 301 | `/fi/ota-yhteytta/` | Same |
| R8 | `/contact-us/?lang=fi` | 301 | `/fi/ota-yhteytta/` | Same, defensive |
| R9 | `/test-home/?lang=fi`, `/contact-us-copy/?lang=fi` | 301 | `/fi/`, `/fi/ota-yhteytta/` | Same, defensive |
| R10 | Old sitemaps (`/sitemap_index.xml`, `/page-sitemap.xml` and any WPML sitemaps) | 301 | `/sitemap.xml` | Architecture 31.3, step 5 |
| R11 | Any other `?lang=en` | 301 | The same path without the query | Defensive |

Notes on the map:

- **Query rules:** these match `lang` only. Other query parameters, such as UTM tags, are kept on the redirect.
- **Five old URLs:** the audit counted 5. R1 to R5 cover them all. R6 to R11 cover the WPML query-string variants the architecture recorded.
- **404 and 410 (from 5.3):** a real 404 status (no soft 404) and a real 410, both `noindex`, in the language of the path, with `error_404` and `error_410` events after consent. No 410s are expected at launch.
- **410 and 301 for withdrawn content (v0.3 fix):** pages are static, so deleting a post produces a 404, not a 410. Every withdrawal pull request therefore adds the withdrawn slug to the site's 410 map, or a 301 to a replacement, in the same commit. The edge loads that map (delivery plan S4: "edge redirects loaded from each site's redirect map (301 and 410)"). AC-S1 covers these rows.

### C.6 References in production

#### C.6.1 How references work at launch and after Phase 3

At Nordic Helios launch, brand sites read typed Git MDX content. The shared content service, sharing policies and content events arrive in Phase 3 (architecture 15.1, "Phase 1 does not wait for it"; 31.5). So references work in two stages:

| | At launch (Git content) | After Phase 3 (content hub) |
|---|---|---|
| Where a card's data lives | A typed Git record per reference in `apps/web-nordichelios` content | A `reference` placement in the content hub |
| Disclosure and consent | Copied by hand from the group content lead's consent record: `client_disclosure_level`, consent for name, logo and metric, and the consent date. Schema validation fails the build if a field is missing. | Read from the library at build or revalidation |
| Who may add a card | The Nordic Helios editor, by pull request, with the group content lead as a required reviewer | The editor through the hub, within the sharing grant |
| Withdrawal | Pull request and redeploy. Target: the card is gone within one working day of the request `[Verify with the owner]`, or the same day for a legal or confidentiality request. | `content.withdrawn` event, within 60 s (architecture NFR-17) |
| Revision | The group content lead tells the Nordic Helios editor, who checks the summary, disclosure fields and link, and updates the record by pull request | Placements follow the latest revision automatically; the summary is flagged for review (architecture 14.4, step 9) |
| Rendering | SSG. Home and the list page rebuild on deploy. | ISR tagged per story, on-demand revalidation |

- **Consent and disclosure (from 6.3.6):** the anonymise-until-consent rule applies in both stages. Only `named_public` and `anonymized` stories are offered to Nordic Helios; `restricted` stories never are (architecture 14.4, step 4). A withdrawal for legal, confidentiality or factual-error reasons removes the card. The consent record lives with the canonical story; Nordic Helios keeps only the copied fields. At launch those copied fields are the source of truth for the build.
- **No 410 for references:** references have no detail URL on nordichelios.com, so removing a card needs no 410.

#### C.6.2 Link targets at launch (D25)

Nordic Helios launches first and heliossolutions.co launches last (delivery plan, launch order). The patient-records story sits on marici.io today, in two copies, and its single home is settled in the Marici work (delivery plan, Website 4). So at Nordic Helios launch some canonical pages may still be on the old WordPress sites, or may not exist yet. Rules:

1. A card is published only if its story has a live, public URL that the group content lead confirms as the current canonical. It may be on the current heliossolutions.co or on marici.io.
2. That URL is stored in the reference record with a `canonical_status`: `interim` or `final`.
3. When Website 4 (Marici) and Website 5 (heliossolutions.co) launch, their go-live checklists include a task to re-point every `interim` link from nordichelios.com to the final URL. The link is updated in the record, not left to rely on a 301.
4. **Link checks (v0.3 fix):**
   - A scheduled job checks every external reference and attribution link daily, and the build reports results as warnings.
   - The check never blocks a pull request that only removes or unpublishes content, so a legal withdrawal can always deploy even if the old WordPress sites return errors.
   - A `final` link fails the check on any redirect, because rule 3 says links must not rely on a 301. An `interim` link fails on a 4xx or 5xx response or more than one hop, and warns on a single redirect.
   - Links are stored with the `www` host to avoid the bare-domain SSL issue on heliossolutions.co (delivery plan, Website 5 Phase 0).
5. Minimum for go-live: launch is not blocked by references. With 0 approved stories, the empty state applies (6.3.4). The default target is 3 `[Verify with owner]`.

The same rules apply to the "Adapted from Helios Solutions" links on Insights posts (C.7.1).

### C.7 Insights publishing in production

#### C.7.1 Content model

| Aspect | Rule | Source |
|---|---|---|
| Syndication mode | **Derivative**. Each Nordic post is a new content item owned by `nordichelios`, with `derived_from_item_id` pointing at the Helios source article. Never a reference card to an article, never a syndicated copy. | Architecture 14.4 step 6, 14.6; CLAUDE.md |
| Source (v0.3 fix) | A published article on heliossolutions.co whose audit verdict is Keep, Update or Rewrite (8.2a). Until Phase 3: identified by its source URL plus a permission record (the heliossolutions.co owner's written permission to adapt it, with name and date). After Phase 3: a content item ID and a sharing grant that allows `derivative` for `nordichelios`. | Architecture 39.4 (sharing policy example: `allowed_modes: ["reference", "derivative"]`), 31.5; delivery plan Website 5 |
| Body | New text, materially reframed for Nordic readers: Nordic examples, regulation and buyer context, Nordic Helios delivery model. Never a verbatim copy or a light paraphrase. | Architecture 14.6 "use when", 15.3 |
| Canonical | Self-canonical on nordichelios.com. Indexed. | Architecture 14.6, 15.3 |
| Attribution | A visible line "Adapted from Helios Solutions: <source title>" with a link to the source URL `[Copy]`. Also stored in the revision's `attribution` block (origin brand). | Architecture 15.2 (attribution), 15.3 (origin recorded); CLAUDE.md |
| AI disclosure (v0.3 fix) | Source default: AI assistance noted in the post metadata (the `attribution` block), with a byline naming the human reviewer. While no named person has agreed to be shown, the byline reads "Reviewed by the Nordic Helios editorial team" (D24). A visible AI line is added only if legal asks for it (D23). | Delivery plan, decisions table (AI disclosure policy per brand); architecture 36 Q14, 15.2; delivery plan S2 (EU AI Act review) |
| Languages | EN and FI versions of one post share a `translation_group_id`. Each language is written for its readers. The FI version is reviewed by a native Finnish reviewer. | Architecture 15.2 (localisation); CLAUDE.md |
| Facts | Only facts from the group facts sheet or from the sources behind the source article (its evidence set after Phase 4; the sources it lists before then). Group facts with known conflicts are left out until resolved (8.2). | Delivery plan S1; architecture 17, agent 5 ("cite sources not in evidence set" is forbidden) |
| Cross-brand links (v0.3 fix) | At most 2 per post: the attribution link plus at most 1 related reference card. A SourceList entry with the same URL as the attribution link counts once with it. Any other SourceList entry on a group site counts. More needs a recorded editor override (`cross_brand_override`, with reason). | Architecture 15.3 |
| Clients | No client name, logo or metric beyond the story's disclosure level (6.3.6). | Architecture 17, agent 5 ("mention clients beyond disclosure" is forbidden) |
| Body blocks | The allow-list only: paragraph, heading (H2 to H4), list, quote with source, image with alt, table, callout, `key_takeaways`, `cta`, `case_study_ref`, code. No raw HTML. | Architecture 15.2 |
| Fields per post (v0.3 fix; all required by the schema) | title, slug, `locale`, `translation_group_id`, standfirst, topic (one, from the group taxonomy), author, reviewer byline, published date, updated date, reading time, source URL, source `canonical_status` (`interim` or `final`, C.6.2), source permission record (until Phase 3) or source item ID (after), AI-assistance flag, related story (0 or 1), `cross_brand_override` (optional, with reason), approval records per language (requester name, approver name, date), SEO title and description, social image | Architecture 15.2 (`seo`, taxonomy, attribution, `translation_group_id`, `content_approval`) |

#### C.7.2 Workflow: from Helios article to Nordic post

The target workflow runs on the AI content engine (architecture Phase 4, 31.6) and the content hub (Phase 3, 31.5). Neither exists at Nordic Helios launch. The "At launch (interim)" column says what replaces each part until then (v0.3 fix).

| Step | Target workflow (after Phases 3 and 4) | At launch (interim, D22) | Who | Gate |
|---|---|---|---|---|
| 1. Select | The editor picks a Helios article that fits Nordic buyers (8.2a) | Same. The source URL and the written permission are recorded in the post file. | Nordic Helios editor (the **requester**) | Audit verdict Keep, Update or Rewrite; permission recorded (before Phase 3) or sharing grant (after) |
| 2. Draft EN | Agent 5 (Brand Voice & Writer) drafts from the source and its evidence set with the Nordic Helios brand-voice skill | A named interim agent `[Verify: tool, set up by the AI lead]` drafts from the source and the sources it lists. A **bot account** opens a pull request with the draft. The AI never pushes to `main` (architecture 21.2). | AI agent | Draft cites only sources listed in the source article |
| 3. Check | Automated fact check against the evidence set and a similarity check | Manual fact check by the editor against the listed sources. Similarity check with a named tool `[Verify: tool]`; default metric and threshold from the architecture example: overlap score ≤ 0.15 (**Proposed** until the AI lead confirms) | Editor; tool | Overlap ≤ 0.15; no verbatim paragraph |
| 4. Approve EN | A person reads, edits and approves in the hub | A **CODEOWNERS** reviewer approves the pull request. The approver must not be the requester or the last human editor of the draft (architecture 21.4, "Reviewer ≠ requester"). | Approver (Mode A) | Requester and approver names recorded and different |
| 5. Draft FI | Agent writes the Finnish version (localise workflow) | Interim agent drafts Finnish in the same pull request | AI agent | As step 2 |
| 6. Approve FI | A native Finnish reviewer edits and approves | Same, as a required pull request reviewer. Must not be the requester. | Native Finnish reviewer (Mode A) | Approval recorded |
| 7. Publish | The publishing policy engine publishes approved languages only (architecture 21.1, 21.4) | Merge to `main` and deploy. An unapproved language is not merged. | Approver | Mode A for every post |
| 8. Maintain | "Source changed, review" task with a diff; automatic unpublish and 410 on a legal, confidentiality or factual-error withdrawal | The group content lead tells the editor. Withdrawal by pull request, which adds the slug to the 410 map (C.5). | Editor | Architecture 14.4 step 9 |

AI go-live gates for the interim path (delivery plan, AI content engine; architecture 31.6). D22's default requires all of these before the first real post. Any gate that cannot be met is listed as a departure the Nordic Helios owner accepts in writing:

1. A DPIA that covers the interim agent (delivery plan S2).
2. A Nordic Helios brand-voice and editorial test set of at least 30 reviewed examples.
3. Editors rate at least 70 % of test drafts "publishable with minor edits".
4. No unsupported claim reaches approval unflagged.
5. Prompt-injection tests pass.
6. A correction process instead of runbook G8 (a Phase 4 deliverable, architecture 29): unpublish or correct by pull request, and add a correction note.

- **Mode A only.** Every post needs human approval. Mode B is out of scope (2.2).
- **The prototype does none of this.** Its three demo posts are static content (6.7.1).

#### C.7.3 Insights analytics

`insights_card_click` {post_slug, placement: home | listing}, `toc_click` {post_slug}, `attribution_click` {post_slug}, `source_click` {post_slug, position}, `reference_click` {placement: article}, `article_cta_click` {post_slug}. These are also in the C.3 table.

### C.8 Build acceptance criteria

These criteria apply to the production build. They are kept from v0.2 or added by the v0.3 review fixes. The prototype criteria are in section 10.

Build goals kept from v0.2:

| # | Goal | Target | Measured by |
|---|---|---|---|
| BG1 | Launch as the platform pilot | Live on the new app, runbook updated before Website 2 | Phase 5 exit gate (delivery plan) |
| BG2 | Fast in the field | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 on mobile | CrUX or RUM after consent |
| BG3 | No SEO loss | Every old URL returns 200 or a single 301; ≤ 10 % organic-click decline 8 weeks after cut-over | Staging and production crawl, Search Console |
| BG4 | Leads arrive | 100 % of end-to-end team-builder and contact tests reach the lead store and the delivery channel, in both languages | Playwright E2E per form and intent |
| BG5 | Lead volume holds or grows | Monthly form submissions ≥ the Phase 0 baseline `[Verify: baseline]` | Lead store counts |

#### C.8.1 URLs and SEO

- [ ] **AC-S1:** each row R1 to R11 in C.5, and every slug in the 410 and 301 map for withdrawn content, returns the stated status and target in a single hop (CI test).
- [ ] **AC-S2:** every page pair has reciprocal `hreflang` en, fi and x-default, and a self-canonical.
- [ ] **AC-S3:** `Organization` JSON-LD validates in the Rich Results test and includes the Nordic office address (verified) or omits the address until it is verified.
- [ ] **AC-S4:** `robots.txt` returns 200. The sitemaps validate and exclude the thank-you and error pages.
- [ ] **AC-S5:** security headers score A-grade, with CSP enforced.

#### C.8.2 Forms, consent and errors

- [ ] **AC-T1b:** choosing each engagement type sends the matching intent (`team`, `consulting`, `general`) to the lead service with brand `nordichelios`. Checked in an E2E test per intent, in both languages.
- [ ] **AC-T2b:** the consent record stores the privacy-notice version, timestamp, locale and marketing opt-in.
- [ ] **AC-T4b:** a double click sends one lead (idempotency key).
- [ ] **AC-T5b:** `/thank-you/` and `/fi/kiitos/` are `noindex`.
- [ ] **AC-T6b:** on a real network failure or lead-service outage, the answers are kept, the fallback email is shown and retry works.
- [ ] **AC-T8b:** no analytics event contains personal data (event payload audit).
- [ ] **AC-L2b:** no analytics or marketing request leaves the browser before consent (network log test).
- [ ] **AC-L4b:** unknown paths return a real 404 and withdrawn paths a real 410, both `noindex`.

#### C.8.3 References in production

- [ ] **AC-C2b:** no card shows a client name, logo or client-identifying metric unless its record marks the story `named_public` with consent covering that element. A record with a missing disclosure field fails the build.
- [ ] **AC-C3b:** no story body text is copied into nordichelios.com. The card summary differs from the origin intro (similarity check).
- [ ] **AC-C5 (at launch):** removing or unpublishing a reference record and deploying removes its card from Home and the list page in both languages. A withdrawal drill is run once before go-live and timed against the C.6.1 target. The drill also confirms that a failing external link check does not block the withdrawal deploy.
- [ ] **AC-C5b (after Phase 3):** withdrawing a story in the library removes its card from both pages within 60 s.
- [ ] **AC-C8b:** a related-article link to an unpublished or withdrawn post fails the build check.

#### C.8.4 Insights in production

- [ ] **AC-I1b:** every published post has a record with all C.7.1 fields. A post with a missing field fails the build.
- [ ] **AC-I3b:** every post's canonical is its own URL on nordichelios.com. No post page carries a canonical or hreflang pointing at heliossolutions.co.
- [ ] **AC-I4b:** hreflang on a post links only its EN and FI versions on nordichelios.com (same `translation_group_id`), reciprocally, with x-default to EN. A one-language post has no hreflang alternates.
- [ ] **AC-I5b:** each post's overlap score against its source is ≤ 0.15 with the named tool (C.7.2, step 3), and no paragraph is copied verbatim.
- [ ] **AC-I6b:** each published language has a recorded requester and approver, and they are different people. Each Finnish version has a native reviewer's approval. A post without these cannot be merged.
- [ ] **AC-I8b:** `BlogPosting` JSON-LD validates in the Rich Results test, with headline, dates, author, publisher, `inLanguage` and `mainEntityOfPage`.
- [ ] **AC-I9b:** a post has at most 2 distinct cross-brand links (the attribution link, at most 1 related reference, and any other group-site source; a SourceList entry with the same URL as the attribution link counts once with it), unless `cross_brand_override` is set with a reason. The build fails otherwise.
- [ ] **AC-I10b:** with no published post in a language, the listing route returns 404 in that language.
- [ ] **AC-I11b:** withdrawing a post returns 410 at its URL (via the 410 map) and removes it from the listing, home teaser, sitemap and every related-article link, in both languages.
- [ ] **AC-I13b:** Insights posts appear in the locale sitemap. No analytics event on Insights pages contains personal data.
- [ ] **AC-AI1:** before the first real post, the AI go-live gates in C.7.2 are met or recorded as accepted departures.

### C.9 Open points for the build

Backend-only items from the internal review of v0.2 (Appendix B). They are listed here and not fixed in v0.3, as the project owner asked.

| # | Review item | Open point | Suggested resolution |
|---|---|---|---|
| OP1 | v0.2 #21 | SSG for references and Insights at launch departs from architecture 10.2, which uses ISR for these surfaces. Not yet labelled. | Label **Proposed**, citing 15.1 (Git content at Phase 1) and delivery plan S7 |
| OP2 | v0.2 #22 | S-D1 does not record two more departures: the delivery plan onboards all five brands to the AI engine together, and starts the engine only once the content hub (S7) exists. Architecture 31.6 also pilots SOL BI and Marici first. | Add both to the S-D1 effects in 2.3 once the build plan is set |
| OP3 | v0.2 #23 | The `tb_start` entry values (header, hero, band, contact) do not cover the CTA bands on the reference list, the Insights listing and articles. There is no event for "All insights". | Add entry values `list`, `listing`, `article` and a `teaser_all_click` event to C.3 |
| OP4 | v0.2 #30 | C.6.2 rule 3 puts re-pointing tasks in the Marici and heliossolutions.co go-live checklists, but D25's owners do not include the programme owner | Add the programme owner to D25 and put the task in the shared launch runbook |
| OP5 | v0.2 #31 | `BlogPosting` has no `image`, although C.2 asks for a social image per language | Add a default Open Graph image per language and map it to `image` |
| OP6 | v0.2 #40 | Architecture 31.3 step 2 classes `/test-home/` as a 410. The delivery plan and CLAUDE.md say 301. C.5 uses 301 without noting the conflict. | Add a note to C.5: the delivery plan and CLAUDE.md win |
| OP7 | v0.2 #42 | C.4 credits `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`, `nosniff` and nonces to architecture 23.3, which lists only HSTS | Label these **Proposed**, extending 31.3 ("A-grade, CSP enforced") |
| OP8 | v0.2 #45 | Build goal BG3 leaves out "seasonally adjusted baseline" and "zero unredirected 404s" (architecture NFR-12) | Add both to BG3 |

Other open points for the build:

- **OP9:** the interim agent and similarity tool for D22 are not yet named `[Verify with the AI lead]`.
- **OP10:** the GTM container ID for nordichelios.com `[Verify]` (C.3).
- **OP11:** the Nordic Helios legal entity name, for the footer copyright and the `publisher` field `[Verify]`.
- **OP12:** build the thank-you page at `/thank-you/` and `/fi/kiitos/` (5.1, 6.4.4). The prototype keeps the inline success state (P-S16, decided 16 Dec 2026). At build, a successful submit from the team-builder and the contact form goes to this page, with focus on the H1 (AC-T4). The page is `noindex` (AC-T5b), left out of the sitemaps (C.2, AC-S4), and its page view counts as a fallback conversion (C.3). The response-time line stays `[Verify]` (8.1).
