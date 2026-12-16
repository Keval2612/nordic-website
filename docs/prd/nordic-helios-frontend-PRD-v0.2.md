# Nordic Helios frontend PRD

| Field | Value |
|---|---|
| Version | v0.2 |
| Status | Draft |
| Date | 16 December 2026 |
| Previous version | v0.1, kept unchanged in `docs/prd/` for comparison |
| Owner | Nordic Helios owner `[Verify: name]` |
| Reviewers | Nordic Helios owner, group brand lead, frontend lead, SEO, accessibility |
| Sources | Delivery plan (Website 1), architecture blueprint v0.9, brand kit v0.1, inspiration board, `docs/research/nordic-b2b-design-research.md`, `docs/research/finnish-touch-colour-brief.md`, raw research files Run A and Run B |
| Approved direction for this draft | Palette Direction A plus the Finnish touch (approved by the project owner in chat, 16 December 2026). The defaults in section 11 apply until each decision is taken. |

Conventions used in this document:

- **Proposed** marks anything new. It names the source it extends or departs from.
- `[Verify]` marks a fact that is not on the group facts sheet or not yet confirmed.
- `[Copy]` marks text the content owner must write.
- "Nordic Helios" is used as the brand name in this draft. The name is open decision D1.
- All contrast ratios were calculated with the WCAG 2.x relative luminance formula and truncated to two decimals. None are estimated.

Changes from v0.1:

| # | Change | Where | Reason |
|---|---|---|---|
| V1 | Blog added as an "Insights" section, P1, in the current build | 1, 2.2, 2.3, 5.1, 5.2, 6.1, 6.3.3, 6.5.2, 6.7, 7.1, 7.6, 7.7, 8, 9, 10.9, 11, 12 | Project owner decision, 16 December 2026 (CLAUDE.md) |
| V2 | Section 4.1 renamed "Nordic touch (from research)" and 4.2 renamed "Helios base theme (from brand kit v0.1)" | 4.1, 4.2, 4.7 | The old headings said Nordic was primary and Helios secondary, the reverse of the owner direction |
| V3 | Blocker items from the internal review of v0.1 fixed | See Appendix B, "Resolution in v0.2" column | Internal review |

---

## 1. Summary

**What:** a rebuild of nordichelios.com as a Next.js app (`apps/web-nordichelios`) in the group monorepo, in English and Finnish. It is the first site to launch on the shared platform, so it also proves the launch runbook for the four sites that follow (delivery plan, Website 1).

**For whom:** Nordic, mainly Finnish, companies that need a dedicated software team or tech consulting, delivered through a Finnish-Indian model.

**One-line promise:** `[Copy]`. Working direction for copywriters: a Nordic lead, a Helios engineering team, a start within weeks. The "3-week start" claim must come from the group facts sheet `[Verify]`.

**What changes:**

- Two real pages become a focused P1 site: Home, Contact, case-study references, an Insights blog, legal pages, 404 and 410, in EN and FI.
- The blog carries Nordic adaptations of Helios articles. An AI agent drafts each one and a person approves it before it is published (6.7).
- The test homepage and the copied contact page are redirected.
- Finnish moves from `?lang=fi` to `/fi/`.
- The team-builder becomes the main conversion flow, connected to the shared lead service.
- The look moves from a dark Roboto theme shared with Helios Benelux to the Helios masterbrand with a Nordic layer on top.

## 2. Goals and non-goals

### 2.1 Goals

| # | Goal | Target | Measured by |
|---|---|---|---|
| G1 | Launch as the platform pilot | Live on the new app, runbook updated before Website 2 | Phase 5 exit gate (delivery plan) |
| G2 | Fast on mobile | LCP ≤ 2.5 s (aim 1.8 s), INP ≤ 200 ms, CLS ≤ 0.1 at p75 field; lab TBT ≤ 200 ms | CrUX / RUM after consent, Lighthouse in CI |
| G3 | Accessible | WCAG 2.2 AA; axe reports zero serious or critical issues on every template | axe in CI, manual keyboard and screen-reader test |
| G4 | No SEO loss | Every old URL returns 200 or a single 301; ≤ 10 % organic-click decline 8 weeks after cut-over | Staging and production crawl, Search Console |
| G5 | Leads arrive | 100 % of end-to-end team-builder and contact tests reach the lead store and the delivery channel, in both languages | Playwright E2E per form and intent |
| G6 | Lead volume holds or grows | Monthly form submissions ≥ the Phase 0 baseline `[Verify: baseline]` | Lead store counts |
| G7 | Real Finnish | 100 % of Finnish pages approved by a native reviewer; every component passes the Finnish text-length test (4.4.3) | Review sign-off, Storybook test |
| G8 | Visibly Nordic and visibly Helios | Brand owner and group brand lead both sign off the design | Phase 2 exit gate |

### 2.2 Non-goals

- **The AI & data services page.** It is P2, built after launch (delivery plan, Website 1 site map).
- **Swedish (`/sv/`).** Out of scope (D14).
- **Full case-study pages on nordichelios.com at launch.** References link to the canonical page on heliossolutions.co. Finnish derivatives come later (6.3.8).
- **Autonomous publishing (Mode B) for blog posts.** Every post needs human approval at launch (architecture 21.4; delivery plan, AI publishing).
- **Topic hubs, tag archives and blog search at launch.** Topic filters come later (6.7.3).
- **Verbatim copies or syndicated copies of Helios articles.** Every post is a derivative (6.7.1).
- **Moving content to the content hub.** Launch uses Git-managed content. The hub comes later (delivery plan S7).
- **A chat widget or pop-up.** The inspiration board lists these as clutter on the current group sites.
- **Choosing the CRM.** Group decision. The default applies (D13).

### 2.3 Scope departures from the delivery plan

| # | Departure | Delivery plan says | This PRD says | Authority |
|---|---|---|---|---|
| S-D1 | Blog / Insights | Nordic articles and the AI content engine onboarding are Phase 6, after launch (Website 1, Phase 6) | An Insights section is P1, in the current build. Posts are Nordic derivatives of Helios articles, drafted by an AI agent and approved by a person (6.7). | Project owner decision, 16 December 2026, recorded in CLAUDE.md |

Effects of S-D1 on the plan:

- **Templates:** the article template is already on the shared template list (delivery plan S3), so no new shared template is needed. Nordic Helios needs its own article listing and article page layouts.
- **Platform timing:** the AI content engine and the content hub are not ready at Nordic Helios launch (architecture 31.6, Phase 4 AI Foundation; delivery plan S7). The launch production path is open decision D22. By default, posts are committed as Git MDX with the same fields and approvals.
- **Finnish review:** every Finnish post adds to the native reviewer's load before launch (8.3).
- **Reuse:** the owner plans the same model for other brands later (for example a DACH touch for a Swiss site and a US touch for Marici). The layouts in 6.7 use only shared blocks so that other brands can reuse them.

## 3. Audience and positioning

### 3.1 Buyer profiles (Proposed, to confirm with sales `[Verify]`)

| Profile | Need | What they look for on the site |
|---|---|---|
| CTO or VP Engineering at a Finnish or Nordic product company or scale-up | More engineering capacity without a long hiring cycle | Team sizes, start time, how the Nordic lead and remote team work together, tech stack, references |
| IT or digital manager at a Nordic enterprise or industrial company | A partner for a defined project or a modernisation | Consulting offer, relevant industries, security and GDPR, named office |
| Procurement or vendor manager | A safe supplier | Legal entity, business ID, office address, certifications `[Verify]`, privacy terms |

Research shows Finnish buyers value honesty, punctuality and direct speech, and dislike hype (finnish-touch brief, section 4). The site shows facts, named people, an office and delivery times.

### 3.2 Nordic-specific versus shared with Helios Benelux (conflict 3)

Both sites sell the hybrid model, the 3-week start and the team-builder today (delivery plan, Website 1 Phase 1). The architecture lists "a translated clone of Helios Benelux" as the risk to avoid (architecture 11.4, risk R3). Proposed split, to confirm in the positioning workshop:

| Theme | Nordic Helios (own) | Shared across the group |
|---|---|---|
| Delivery model | Finnish-Indian delivery: a Nordic lead or architect in Finland with a Helios team in India `[Verify: Nordic lead role and location]` | The hybrid model idea; Helios engineering teams |
| Language | Finnish and English service; Finnish site | None |
| Markets and industries | Nordic industries shown through the chosen references: health, industrial manufacturing, data `[Verify with sales]` | The case-study library itself |
| Proof | Nordic-relevant references (patient records with Nordic e-ID login, health telemonitoring) | Group facts (headcount, years) from the facts sheet |
| Office | Tampere office `[Verify]` | Group contact details as fallback |
| Start promise | Same claim if the facts sheet confirms it | "3-week start" `[Verify]` |
| Conversion | Team-builder with Nordic intents (team, consulting, general) | Lead service, consent mechanics, form components |
| Look | Nordic layer: paper ground, birch, frost, spruce, aurora, Finnish light in photography | Helios masterbrand tokens, sun mark, type pair, group footer |
| Voice | Plain, direct, no exclamation marks; Finnish native copy, not translated Benelux copy | Brand kit voice rules |

Rule: no sentence on nordichelios.com may be a copy of a heliosbenelux.nl sentence. The content review checks this (8.4).

## 4. Brand direction

### 4.1 Nordic touch (from research)

The Helios theme in 4.2 is the base. The Nordic touch is a small layer on top of it. The research covered 18 Nordic B2B technology sites, checked on 16 December 2026. The Nordic touch uses the patterns that recur across them:

1. **A tinted ground, not pure white.** Warm off-whites are common: Bouvet `#fcf8f3`, Visma `#faf6f1`, Vincit `#fbfbf6`, Knowit `#FEFBE6`.
2. **Ink or deep navy for text and depth.** The deep navy family includes Columbia Road `#002A3A`, Eficode `#003e51` and Gofore `#0f3d51`. Helios Navy `#00334C` already sits in this family.
3. **One accent at a time, used sparingly.** No peer uses more than one saturated accent in its core UI.
4. **Light grotesque headings in sentence case, with tight tracking.** Headings are 300 to 500 weight at Reaktor, Nitor, Columbia Road and Gofore. None of the 18 uses an 800-weight heading face, apart from Netlight's hero.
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
| Helios Red | The only action colour: primary buttons, the team-builder submit, the active step in the progress bar | Brand kit colour and UI tokens |
| Sun Amber accent | Exactly one highlight use per page on a dark ground: the key figure in the hero proof strip on Navy. Also the focus ring. Never text on light grounds. | Brand kit colour rules |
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

Pairs that must never be used:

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

- **Spec:** a 2px inner ring in `color.focus.inner`, plus a 3px outer ring in `color.focus.outer` (Sun Amber), with a 2px offset from the element. Implement with `outline` plus `box-shadow`, or two outlines on a wrapper. It must survive Windows forced-colours mode: fall back to `outline: 2px solid CanvasText`.
- **Light grounds** (Paper, White, Birch, Frost, Mist): Ink inner ring (15.91:1 on Paper) and Amber outer ring.
- **Dark grounds** (Navy, Spruce): Paper inner ring (12.54:1 on Navy) and Amber outer ring (6.56:1 on Navy).
- **Why:** the brand kit's `3px solid #F5A623` ring reaches only 2.02:1 on white and 1.91:1 on Paper, below the 3:1 non-text minimum (WCAG 1.4.11). Amber stays visible as the Helios signature.
- **Scope:** shown on `:focus-visible` on every interactive element, including skip link, nav items, language switcher, cards, form controls and footer links.

#### 4.3.4 Red button on dark fields (Proposed, P5)

- **The problem:** on Navy and Spruce, the Helios Red primary button's edge reaches only 2.55:1 and 2.60:1. The label is fine (white on red is 5.20:1).
- **The rule:** on any `color.bg.deep` or `color.bg.band.accent` ground, the primary button gets a 1px border in `color.action.primary.borderOnDeep` (Paper). Paper on Navy is 12.54:1 and Paper on Spruce is 12.79:1. On light grounds, no border is needed: Red on Paper is 4.90:1.
- **Hover:** the red darkens `[Verify: hover token, must keep white label at ≥ 4.5:1]`.
- **Pressed:** the inset style is `[Verify]`.
- **Disabled:** not used. The team-builder validates on submit instead of disabling the button.

#### 4.3.5 Ground rules (from the finnish-touch brief)

1. Helios Red is the only action colour. Nordic tokens never become buttons.
2. Use one Nordic accent per section: Spruce or Aurora, not both.
3. No new gradients. The only gradient is the Helios sun light, and Aurora may tint its edge on dark grounds.
4. **Grounds per page (Proposed, v0.2, departs from brief rule 4 under D2):** Paper, plus one light alternate (Birch or Frost, not both), a Navy frame (hero and footer), and at most one Spruce band. Brief rule 4 caps a page at three grounds and counts Navy. This reading allows four, because Navy only frames the page and Spruce appears once. Panels inside a section, such as the Frost attribution panel (6.7.4) or White cards, are surfaces and do not count as grounds.
5. Amber appears as a highlight once per page, plus the focus ring.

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
  - **Why:** none of the 18 Nordic peers sets headings at 800. The inspiration board itself advises getting calm "from Montserrat at lighter weights with more space".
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
4. **Sign-off:** the Finnish reviewer checks hyphenation of the real pages on staging before sign-off (8.3).

### 4.5 Logo lockup and endorsement line

- **Lockup:** the Helios sun mark plus the wordmark. Final art depends on decision D1 (name).
  - Brand kit rule for regional sites: "same logo plus a 'Nordic' descriptor in Inter 600".
  - Until D1 is decided, the interim lockup reads "Nordic Helios", with "Nordic" set in Inter 600 next to the Helios wordmark `[Verify: artwork from group brand lead]`.
- **Versions:**
  - SVG only.
  - Full colour on light grounds; white on Navy; one-colour Navy.
  - The current white-only PNG is retired (brand kit "Don't" list).
- **Clear space and minimum sizes:** clear space equals the sun's diameter. Minimum width is 120px for the lockup and 24px for the sun alone (favicon).
- **Endorsement line:** "a Helios company" in Slate (on light) or `slate.200` (on dark). It sits in the footer brand column and under the lockup in the mobile menu. It does not appear in the desktop header, to keep the header quiet.
- **Accessible name:** `alt="Nordic Helios, home"` in English, `alt="Nordic Helios, etusivu"` in Finnish `[Copy: FI review]`.

### 4.6 Imagery and iconography

#### 4.6.1 Photography

- **Subjects:** real people and places. The Tampere office `[Verify]`, the Helios team in India, Nordic project leads, and Finnish light (winter daylight, summer evening, lake, wood interiors).
- **Not allowed:** stock handshakes, 3D renders, flags, reindeer or other clichés, and AI-generated people. Sources: finnish-touch brief rule 5; brand kit imagery row.
- **Overlay:** photos placed behind text get a Navy overlay, at whatever opacity keeps text contrast ≥ 4.5:1 `[Verify per image]`.
- **Placeholder:** until photography exists, use a flat Birch block with no stock imagery.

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
| P3 | Extra Slate steps | Slate `#5A6B74` only | Adds `slate.700` `#3E4F58` and `slate.200` `#A9BCC6` | Slate drops to 4.85 to 4.90:1 on Birch and Frost, so small text needs a darker step. Slate on dark grounds fails, so dark grounds need a light step. |
| P4 | Focus ring | `3px solid #F5A623`, 2px offset | Two-part ring: 2px Ink or Paper inner, 3px Amber outer, 2px offset | Amber alone is 2.02:1 on white, below the 3:1 in WCAG 1.4.11 |
| P5 | Red button on dark grounds | Helios Red primary button, no border | 1px Paper border on Navy and Spruce | The red edge is 2.55:1 on Navy |
| P6 | Display weight | H1 at Montserrat 800 | Montserrat 500 to 600, with -0.02em tracking | The Nordic light-heading pattern; the inspiration board's own advice |
| P7 | Brand name in drafts | "Helios Nordic" | "Nordic Helios" until D1 | Delivery plan, architecture and live domain (conflict 1) |
| P8 | Header CTA label | Listed CTAs: "Book a call", "See our work", "Get a proposal" | "Build your team" `[Copy]` opens the team-builder | The team-builder is the main conversion (delivery plan). Decision D8. |
| P9 | Accessibility statement page | Not mentioned | Add one in EN and FI | Nitor precedent (research). Supports goal G3. Legal check `[Verify]`. |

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
| Contact | `/contact-us/` | `/fi/ota-yhteytta/` | P1 | `/contact-us/` | Update, rebuilt with Nordic office details `[Verify]` |
| References (case-study list) | `/references/` | `/fi/referenssit/` | P1 | Shared library on heliossolutions.co | New |
| Insights (article listing) | `/insights/` | `/fi/artikkelit/` `[Verify: D21]` | P1 (S-D1) | New | New |
| Insights article | `/insights/<slug>/` | `/fi/artikkelit/<slug>/` `[Verify: D21]` | P1 (S-D1) | Nordic derivative of a Helios article (6.7.1) | New |
| Privacy policy | `/privacy/` | `/fi/tietosuoja/` | P1 | Group baseline + Nordic Helios addendum | New |
| Cookie policy | `/cookies/` | `/fi/evasteet/` | P1 | Group baseline + addendum | New |
| Terms of use | `/terms/` | `/fi/kayttoehdot/` | P1 | Group baseline + addendum | New |
| Accessibility statement (P9) | `/accessibility/` | `/fi/saavutettavuus/` | P1, **Proposed** | New | New |
| Thank you (noindex) | `/thank-you/` | `/fi/kiitos/` | P1 | New | New |
| 404 | Any unknown path | Any unknown `/fi/` path | P1 | New | Template |
| 410 | Any withdrawn path | Same | P1 | New | Template |
| AI & data services | `/ai-data-services/` `[Verify]` | `/fi/tekoaly-ja-data/` `[Verify]` | **P2** | Audit suggestion | After launch |
| Finnish case-study derivatives | n/a | `/fi/asiakastarinat/<slug>/` | Later (Phase 6) | Shared library | Derivative (6.3.8) |

URL notes:

- **Proposed:** the English contact URL stays at `/contact-us/`. This keeps the existing URL and avoids a redirect (architecture FR-03).
- **Finnish slugs:** these are drafts and need native review (D16).
- **Slug convention:** lowercase, hyphenated and ASCII only. No ä or ö in slugs: "kayttoehdot", not "käyttöehdot".
- **Trailing slashes:** used on every URL, with case and slash normalisation at the edge (architecture 31.3).
- **Derivative path:** `/fi/asiakastarinat/` follows the worked example in architecture 14.4.
- **Insights paths (Proposed):** "insights" is a working label `[Copy]`. The Finnish section slug is open decision D21. "artikkelit" is the default; "blogi" and "nakemyksia" are the alternatives. Article slugs are written per language and are not translated word for word.
- **Pagination (Proposed):** none until the listing passes 12 posts. After that, `/insights/page/2/` and `/fi/artikkelit/sivu/2/` `[Verify: D21]`, each self-canonical.

### 5.2 Navigation

| Nav item | EN target | FI label `[Copy]` | FI target |
|---|---|---|---|
| Dedicated teams | `/#teams` | Omistautuneet tiimit | `/fi/#tiimit` |
| Tech consulting | `/#consulting` | Teknologiakonsultointi | `/fi/#konsultointi` |
| How we work | `/#how-we-work` | Näin työskentelemme | `/fi/#nain-tyoskentelemme` |
| References | `/references/` | Referenssit | `/fi/referenssit/` |
| Insights `[Copy]` | `/insights/` | Artikkelit `[Copy]` | `/fi/artikkelit/` `[Verify: D21]` |
| Contact | `/contact-us/` | Yhteystiedot | `/fi/ota-yhteytta/` |
| CTA: Build your team `[Copy]` | Opens the team-builder (6.4) | Kokoa tiimisi `[Copy]` | Same |
| Language switcher | EN / FI (6.6.1) | | |

There are six items, matching the median of the 3 to 8 range the research observed. The Finnish labels are placeholders for the native reviewer. The Insights item appears only once at least one post is published in that language (6.7.6).

### 5.3 Redirect map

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

### 5.4 404 and 410

| | 404 | 410 |
|---|---|---|
| When | A path that never existed or is not mapped | A path deliberately withdrawn. For example, a Finnish derivative withdrawn for a legal reason (architecture 14.4, step 9). |
| Content | Sun mark, H1 "This page does not exist" `[Copy]`, links to Home, References and Contact, and the language switcher | H1 "This page has been removed" `[Copy]`, plus the same links |
| Status code | A real 404 (no soft 404) | A real 410 |
| Indexing | `noindex` | `noindex` |
| Language | Follows the path prefix: `/fi/...` shows Finnish | Same |
| Analytics | `error_404` event with the path, after consent | `error_410` event |

No 410s are expected at launch, because all 5 old URLs are kept or redirected.

---

## 6. Component specifications

Each component lists whether it is shared (a `packages/ui` or `content-blocks` primitive) or brand-owned. Brand-owned components live in `apps/web-nordichelios`. The rule is: "primitives and blocks are shared; layouts and signature sections are brand-owned" (architecture 11.2, 10.4).

### 6.1 Header

**Purpose:** identify the brand, reach the six destinations, switch language and start the team-builder from any page.

**Ownership:** the layout is brand-owned. It is built from the shared `NavMenu`, `MobileDrawer` and `LanguageSwitcher` primitives (architecture 10.4).

**Anatomy, desktop (≥ 1024px):**

1. Skip link, "Skip to main content" / "Siirry pääsisältöön" `[Copy]`. It is the first focusable element and is visible on focus.
2. Logo lockup on the left. It links to the home page in the current language.
3. Six nav items, inline.
4. Language switcher: "EN | FI".
5. Primary CTA button "Build your team" `[Copy]`. Helios Red, 44px high, on the right.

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
| CTA | Red fill, white label | Darker red `[Verify]` | Two-part ring | Pressed style `[Verify]` |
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

**Analytics (after consent only):** `nav_click` {item}, `header_cta_click`, `menu_open`, `lang_switch` {from, to}.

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
- **Rule:** an item with no approved fact is removed. Placeholder numbers are never shown. With fewer than 3 approved items, the strip is hidden.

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
- **Hidden figures:** none. Each figure and its label are one text unit (no figure-only content). Linked items have link text that includes the label, for example "1.5M+ users, read the story" `[Copy]`.
- **Glow:** the sun glow is a CSS background, so it needs no alt text.
- **Analytics:** `hero_cta_click` {primary | secondary}, `proof_click` {item_id}.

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
| Outcome metric | Montserrat 600, 32px, Navy, plus an Inter label | Only an approved metric. If none is approved, the metric row is omitted and the card shows "Outcome" text instead. No placeholder numbers. |
| Tech | Up to 4 text badges (Inter 13px, `slate.700`, 1px `slate.600` border) | Current stack names only. Obsolete names are dropped (delivery plan S6). |
| Disclosure label | Inter 13px, `slate.700`: "Client name withheld" or "Published with client permission" `[Copy]` | Always present (6.3.6) |
| Attribution | "Delivered by Helios" `[Copy]` | Architecture 14.4, step 8 |
| Link | "Read the full story on heliossolutions.co" with an external-site icon and visually hidden text "(opens heliossolutions.co)". FI cards add "(in English)" / "(englanniksi)". | Points at the canonical URL. Same tab. No `nofollow`: it is a group link. |
| Related article (optional, new in v0.2) | A text link under the card surface: "Related article: <post title>" `[Copy]`, Inter 15px, `color.link`, underlined | Shown only if an editor has linked a published Insights post in the same language to this story (`related_post`). At most one per card. Links to the post on nordichelios.com. |

- **Card surface:** White on Birch, 16px radius, no shadow, 1px decorative border.
- **Click target:** the whole card is clickable through the title link's pseudo-element. The card surface has one focusable element. The related-article link sits below the card surface, outside the clickable area, so it is a separate tab stop and cannot be clicked by mistake.
- **Two-way linking:** each Insights post can show up to 2 related reference cards at its end (6.7.4). The editor sets both directions by hand at launch. **Proposed:** automatic suggestions later, using the within-brand related-articles method in architecture 15.3.
- **Image:** none at launch. Story imagery belongs to the canonical page, which keeps the payload small and avoids consent issues with client photos. **Proposed:** add images later if the canonical stories supply approved ones.

#### 6.3.4 States

| State | Behaviour |
|---|---|
| Normal | 3 to 5 approved references |
| Fewer than 3 approved | The home section shows what exists (1 or 2 cards in a narrower grid). The list page shows them all. |
| Empty (0 approved) | The home section is not rendered. The list page shows "References are on their way. Ask us about relevant projects." `[Copy]` plus a contact link. The nav item stays. No fake or placeholder cards. |
| Loading | None at runtime: the pages are SSG (architecture 10.2). At launch the cards come from Git records in the repository, so there is nothing to fetch (6.3.4a). |
| Story withdrawn (at launch) | The editor removes or unpublishes the Git record in a pull request. The site redeploys. Target: the card is gone within one working day of the request `[Verify with the owner]`, or the same day for a legal or confidentiality request. No 410 is needed, because references have no detail URL on nordichelios.com. |
| Story revised (at launch) | The group content lead tells the Nordic Helios editor. The editor checks the summary, disclosure fields and link, and updates the record by pull request. |
| Story withdrawn or revised (after Phase 3) | A `content.withdrawn` event removes the card on revalidation within 60 s (architecture NFR-17). Reference placements follow the latest revision automatically, and the summary is flagged for review (architecture 14.4, step 9). |

#### 6.3.4a How references work at launch and after Phase 3 (v0.2 fix)

At Nordic Helios launch, brand sites read typed Git MDX content. The shared content service, sharing policies and content events arrive in Phase 3 (architecture 15.1, "Phase 1 does not wait for it"; 31.5). So references work in two stages:

| | At launch (Git content) | After Phase 3 (content hub) |
|---|---|---|
| Where a card's data lives | A typed Git record per reference in `apps/web-nordichelios` content | A `reference` placement in the content hub |
| Disclosure and consent | Copied by hand from the group content lead's consent record: `client_disclosure_level`, consent for name, logo and metric, and the consent date. Schema validation fails the build if a field is missing. | Read from the library at build or revalidation |
| Who may add a card | The Nordic Helios editor, by pull request, with the group content lead as a required reviewer | The editor through the hub, within the sharing grant |
| Withdrawal | Pull request and redeploy (targets in 6.3.4) | `content.withdrawn` event, within 60 s |
| Rendering | SSG. Home and the list page rebuild on deploy. | ISR tagged per story, on-demand revalidation |

The anonymise-until-consent rule (6.3.6) applies in both stages. At launch the copied fields are the source of truth for the build, and the consent record itself stays with the group content lead.
| Hover and focus | Hover lifts the card border to 2px Navy, with no movement. Focus shows the two-part ring around the card. |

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

**Link targets at launch (v0.2 fix, D25).** Nordic Helios launches first and heliossolutions.co launches last (delivery plan, launch order). The patient-records story sits on marici.io today, in two copies, and its single home is settled in the Marici work (delivery plan, Website 4). So at Nordic Helios launch some canonical pages may still be on the old WordPress sites, or may not exist yet. Rules:

1. A card is published only if its story has a live, public URL that the group content lead confirms as the current canonical. It may be on the current heliossolutions.co or on marici.io.
2. That URL is stored in the reference record with a `canonical_status`: `interim` or `final`.
3. When Website 4 (Marici) and Website 5 (heliossolutions.co) launch, their go-live checklists include a task to re-point every `interim` link from nordichelios.com to the final URL. The link is updated in the record, not left to rely on a 301.
4. A CI link check runs on every build. A reference link that returns a 4xx or 5xx response, or redirects more than once, fails the build.
5. Minimum for go-live: launch is not blocked by references. With 0 approved stories, the empty state applies (6.3.4). The default target is 3 `[Verify with owner]`.

The same rules apply to the "Adapted from Helios Solutions" links on Insights posts (6.7.1).

#### 6.3.6 Consent and disclosure rules

1. **Default: anonymised.** Until written client consent is confirmed for a specific story (delivery plan S6 and the decisions table), cards show:
   - no client name;
   - no logo;
   - no client-identifying metric.
2. **Anonymised descriptor:** industry plus region plus size class, for example "Finnish industrial manufacturer". It must not make the client identifiable `[Copy, legal check]`.
3. **Metrics:** shown only when the client consent record covers metrics. Consent to a name does not imply consent to a metric.
4. **Disclosure field:** every card carries its disclosure level (`client_disclosure_level`): copied into the Git record at launch, read from the library after Phase 3 (6.3.4a). Only `named_public` and `anonymized` stories are offered to Nordic Helios. `restricted` stories never are (architecture 14.4, step 4).
5. **Withdrawals:** a withdrawal for legal, confidentiality or factual-error reasons removes the card: by pull request and redeploy at launch, automatically after Phase 3 (architecture 14.4, step 9).
6. **Consent record:** the consent record lives with the canonical story on heliossolutions.co. Nordic Helios does not keep a separate copy.

#### 6.3.7 Accessibility and analytics

- **Structure:** cards are `<article>` elements with an H3 title, inside a `<ul>` list (the list conveys the count).
- **Link text:** names the destination site, with "(in English)" on Finnish pages.
- **Contrast:** metric Navy on White is 13.30:1. Tags `slate.700` on White are 8.52:1.
- **Analytics:** `reference_click` {story_id, placement: home | list | article, language}; `related_post_click` {story_id, post_slug}.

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

**Ownership:** the shared `packages/forms` schema-driven form, with Turnstile and the consent component. The Nordic Helios field set and copy are brand-owned (architecture 10.4).

#### 6.4.1 Placement

- **Home:** a band on Spruce with id `build-your-team` / `kokoa-tiimisi`. This is the page's one Spruce band.
- **Form panel (v0.2 fix):** the band's H2 and one-line intro sit on Spruce in Paper (12.79:1) and `slate.200` (6.91:1). The form itself sits in a White `color.bg.surface` panel inside the band (16px radius, max width 840px). Every form colour is a light-ground token: Ink labels (16.88:1), `slate.700` hints (8.52:1), Slate input borders (5.54:1), Red error text and icons (5.20:1), the Red current-step marker (5.20:1) and Spruce success text (13.57:1 on White). The Next and Send buttons sit on White, so they need no Paper border (P5 applies only on Navy and Spruce). No form text, border or marker sits directly on Spruce.
- **Header and hero CTAs:** scroll to the band and move focus to its H2.
- **Contact page:** the same component with the intent preset to "general" and step 2 skipped (6.4.6).
- **Island:** the form is a client component island on a static page (architecture 10.2).

#### 6.4.2 Steps and fields

| Step | Field | Type | Required | Options / rule |
|---|---|---|---|---|
| 1. What do you need? | Engagement type | Radio cards | Yes | "A dedicated team" leads to intent `team`. "Tech consulting" leads to intent `consulting`. "Something else" leads to intent `general`. `[Copy]` |
| 2. Team | Team size | Radio | Yes for `team`; skipped for `general` | 1 to 2, 3 to 5, 6 to 10, more than 10 `[Verify bands with sales]` |
| 2. Team | Roles (Proposed) | Checkbox group | No | Front end, back end, mobile, data and AI, QA, DevOps, other `[Verify with sales]` |
| 2. Consulting | Topic (Proposed) | Radio | Yes for `consulting` | Architecture, modernisation, data and AI, other `[Verify]` |
| 3. Timing | Start timing | Radio | Yes (except `general`) | Within 3 weeks `[Verify claim]`, in 1 to 3 months, later, not sure yet |
| 4. About you | Full name | Text, `autocomplete="name"` | Yes | 2 to 100 characters |
| 4. About you | Work email | Email, `autocomplete="email"` | Yes | Valid email format |
| 4. About you | Company | Text, `autocomplete="organization"` | Yes | 2 to 120 characters |
| 4. About you | Phone | Tel, `autocomplete="tel"` | No | International format allowed |
| 4. About you | Country | Select | Yes | Defaults to Finland on `/fi/`, no default on EN `[Proposed]` |
| 4. About you | Message | Textarea | No | Max 2,000 characters, with a live count |
| 5. Consent and send | Privacy notice | Checkbox, unticked | Yes | "I have read the privacy notice" with a link `[Copy, legal]`. Lawful basis recorded per lead (architecture NFR-09). |
| 5. Consent and send | Marketing opt-in | Checkbox, unticked | No | Separate from the privacy notice `[Copy, legal]` |
| 5. Consent and send | Summary | Read-only list of answers, each with "Change" | n/a | Lets the user check without re-entering anything (WCAG 3.3.7) |
| Hidden | Turnstile token, locale, intent, brand `nordichelios`, page URL, UTM tags (only if consent allows) | System | n/a | Architecture 23.3 |

**Progress:** a step indicator "Step 2 of 5". Labels are visible at ≥ 640px, and only "2 / 5" below that. The current step is marked in Helios Red with text, and `aria-current="step"`.

#### 6.4.3 Validation

- **When:** fields are validated on blur and on "Next". No validation on keystroke.
- **Errors:**
  - The message appears under the field, with an error icon in `color.feedback.error` and text, linked with `aria-describedby`. The field gets `aria-invalid="true"`.
  - On "Next" with errors, an error summary appears at the top of the step, listing each error as a link to its field. Focus moves to the summary.
  - Messages are specific, for example "Enter a work email, like name@company.fi" `[Copy]`. Never "Invalid input".
- **Client and server:** the shared Zod schema validates on the client. The server re-validates and returns field errors in the same shape.
- **No disabled buttons:** "Next" and "Send" are never disabled. They validate on press instead.

#### 6.4.4 Submit, success and error states

| State | Behaviour |
|---|---|
| Submitting | The button label changes to "Sending…" with a spinner. The button gets `aria-disabled="true"` to block double submits. An idempotency key goes with the request. A polite live region announces "Sending". |
| Success | Redirect to `/thank-you/` (noindex, FI `/fi/kiitos/`). The page shows an H1 confirmation, the response-time promise `[Verify: e.g. one working day]`, the next steps and a link to References. Focus moves to the H1. |
| Validation error from the server | Back to the step with the error, plus the error summary |
| Network or server error | Answers are kept in memory. An alert region shows "We could not send your request. Please try again, or email us at [email]" `[Verify: email]`. A "Try again" button appears. |
| Turnstile challenge fails | A message plus a retry. No data is lost. |
| Lead service down | The same as a network error. The email fallback address is shown `[Verify]`. |

- **Data storage:** answers live in component state only. Nothing goes to `localStorage` or `sessionStorage` (privacy). Leaving the page loses the draft. The flow is short enough that this is acceptable.

#### 6.4.5 Lead service mapping

| Field | Value |
|---|---|
| Endpoint | Shared lead service, one endpoint per brand (delivery plan S5) |
| Brand | `nordichelios` |
| Intents | `team`, `consulting`, `general`. "Team" and "consulting" are not in the S5 shared intent list today, so the default is to add them (D9). |
| Consent record | Privacy-notice version, timestamp, locale, marketing opt-in yes or no |
| Delivery | CRM adapter once a CRM is chosen. Until then, leads are stored per brand and emailed to the Nordic Helios owner (D13). |
| Storage | Per-brand lead store, in the EU (architecture NFR-10) |
| Spam | Turnstile, honeypot, rate limit, origin check (architecture 23.3) |

#### 6.4.6 Contact page variant

The intent is preset to `general` and steps 2 and 3 are skipped. The page shows:

- the contact details block: Tampere office address, phone, email and business ID `[Verify]`, or group contact details as the fallback (D4);
- a map link, not an embedded map. An embed would load third-party content before consent.

#### 6.4.7 Accessibility and analytics

- **Grouping:** each step is a `<fieldset>` with a `<legend>`. Radio cards are real radio inputs with visible labels. The whole card is the label.
- **Focus between steps:** moving between steps sends focus to the step heading. The step change is announced in a polite live region.
- **Target size:** all controls are at least 44px high.
- **Analytics (after consent only, no personal data in events):** `tb_start` {entry: header | hero | band | contact}, `tb_step_complete` {step, intent}, `tb_submit_success` {intent}, `tb_submit_error` {type: validation | network | turnstile}, `tb_abandon` {last_step} (on `pagehide`).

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
- **Excluded brands:** RaDelta is not listed. It is out of the delivery plan's scope `[Verify with group]`.
- **Links:** external links open in the same tab, with visible text naming the site.

#### 6.5.2 Main footer (below the block, still on Navy)

| Column | Content |
|---|---|
| Brand | Lockup (white version), endorsement line "a Helios company" in `slate.200`, one sentence `[Copy]` |
| Explore | Dedicated teams, Tech consulting, How we work, References, Insights, Contact |
| Contact | Office address in Tampere `[Verify]`, phone `[Verify]`, email `[Verify]`, business ID (Y-tunnus) `[Verify]`. Fallback: group contact details (D4). |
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

#### 6.5.4 Accessibility and analytics

- **Landmarks:** `<footer>`, plus a `<nav aria-label="Footer">`. The group block is a `<section>` with its H2. Address details are in an `<address>` element.
- **Cookie settings:** a `<button>`, not a link.
- **Analytics (after consent):** `group_brand_click` {brand}, `footer_click` {item}.

### 6.6 Language switcher, consent banner, 404 and 410

#### 6.6.1 Language switcher

- **Placement:** the header (desktop), the drawer (mobile) and the footer.
- **Links:** each code links to the equivalent page in the other language, using the same mapping as hreflang. If no equivalent exists, it links to that language's home page.
- **Markup:** `<a lang="fi" hreflang="fi">FI</a>`, with visually hidden full names: "English" and "Suomi, vaihda kieli suomeksi" `[Copy]`. The current language carries `aria-current="true"`.
- **No flags** (finnish-touch brief).
- **No auto-redirect** by browser language. **Proposed.** The research found no precedent, and auto-redirects can block crawlers.
- **Analytics:** `lang_switch` {from, to}.

#### 6.6.2 Consent banner

- **Component:** the shared `consent` package, with Google Consent Mode v2 and default deny (architecture 10.4, FR-05; delivery plan S2).
- **Layout:** a non-modal banner at the bottom. It does not block reading. It has three buttons of equal size and weight: "Accept all", "Reject all", "Choose" `[Copy, FI]`.
- **Categories:** necessary (always on), analytics, marketing.
- **Before consent:** no analytics or marketing script loads. No third-party embed loads.
- **Withdrawal:** "Cookie settings" in the footer reopens the choices. A change takes effect without a reload.
- **Focus:** focus does not jump into the banner. The banner sits after the skip link in tab order.
- **Records:** consent is recorded server-side with the policy version.
- **Language:** banner text follows the page language.

#### 6.6.3 404 and 410

See 5.4. Both use the standard layout with header and footer, plus a small sun mark as light (not the full hero glow).

### 6.7 Insights: blog listing and article page (new in v0.2, S-D1)

**Purpose:** show Nordic buyers how Helios thinks, in their context and language, and lead readers to references and the team-builder. Posts are Nordic adaptations of Helios articles (project owner decision, CLAUDE.md).

**Ownership:**
- Shared: `ArticleLayout`, TOC, `AuthorCard`, `KeyTakeaways`, `SourceList` (architecture 10.4, "Blog/article"), plus `ContentGrid`, `Breadcrumbs`, `CaseStudyCard` and the attribution banner.
- Nordic Helios's own: the typography scale and pull-quote style (the brand-specific part in architecture 10.4), the listing layout, section copy and the Nordic brand-voice rules the agent follows.

#### 6.7.1 Content model

| Aspect | Rule | Source |
|---|---|---|
| Syndication mode | **Derivative**. Each Nordic post is a new content item owned by `nordichelios`, with `derived_from_item_id` pointing at the Helios source article. Never a reference card to an article, never a syndicated copy. | Architecture 14.4 step 6, 14.6; CLAUDE.md |
| Source | A published article on heliossolutions.co whose sharing grant allows `derivative` for `nordichelios` | Architecture 39.4 (sharing policy example: `allowed_modes: ["reference", "derivative"]`) |
| Body | New text, materially reframed for Nordic readers: Nordic examples, regulation and buyer context, Nordic Helios delivery model. Never a verbatim copy or a light paraphrase. | Architecture 14.6 "use when", 15.3 |
| Canonical | Self-canonical on nordichelios.com. Indexed. | Architecture 14.6, 15.3 |
| Attribution | A visible line "Adapted from Helios Solutions: <source title>" with a link to the source URL `[Copy]`. Also stored in the revision's `attribution` block (origin brand). | Architecture 15.2 (attribution), 15.3 (origin recorded); CLAUDE.md |
| AI disclosure | A visible line, for example "Drafted with AI assistance and reviewed by <editor name>" `[Copy, legal check]`. Stored in the `attribution` block. Wording is open decision D23. | Architecture 15.2 (AI assistance disclosure); delivery plan S2 (EU AI Act review) |
| Languages | EN and FI versions of one post share a `translation_group_id`. Each language is written for its readers. The FI version is reviewed by a native Finnish reviewer. | Architecture 15.2 (localisation); CLAUDE.md |
| Facts | Only facts from the group facts sheet or from the evidence set behind the source article. Group facts with known conflicts are left out until resolved (8.2). | Delivery plan S1; architecture 17, agent 5 ("cite sources not in evidence set" is forbidden) |
| Clients | No client name, logo or metric beyond the story's disclosure level (6.3.6). | Architecture 17, agent 5 ("mention clients beyond disclosure" is forbidden) |
| Body blocks | The allow-list only: paragraph, heading (H2 to H4), list, quote with source, image with alt, table, callout, `key_takeaways`, `cta`, `case_study_ref`, code. No raw HTML. | Architecture 15.2 |
| Fields per post | title, slug, standfirst, topic (one, from the group taxonomy), author, published date, updated date, reading time, source item ID and URL, AI disclosure, related stories (0 to 2), SEO title and description | Architecture 15.2 (`seo`, taxonomy, attribution) |

#### 6.7.2 Workflow: from Helios article to Nordic post

| Step | What happens | Who | Gate |
|---|---|---|---|
| 1. Select | The Nordic Helios editor picks a Helios article that fits Nordic buyers (8.1) | Nordic Helios editor | Sharing grant allows derivative |
| 2. Draft EN | The AI agent writes a Nordic English draft from the source and its evidence set, using the Nordic Helios brand-voice and editorial skills | AI agent (architecture 17, agent 5, Brand Voice & Writer) | Evidence-only citations; confidentiality scan |
| 3. Check | Fact check against the evidence set; a similarity check against the source article | Automated, then the editor | Similarity below the threshold `[Verify: threshold]` |
| 4. Approve EN | A person reads, edits and approves. Nothing publishes without this step. | Nordic Helios editor (Mode A) | Approval recorded with name and time |
| 5. Draft FI | The agent writes the Finnish version from the approved English post (localise workflow) | AI agent | As step 2 |
| 6. Approve FI | A native Finnish reviewer edits and approves | Native Finnish reviewer (Mode A) | Approval recorded |
| 7. Publish | The post goes live in the approved languages. An unapproved language is not published. | Publishing policy engine (architecture 21.1, 21.4) | Mode A for every post |
| 8. Maintain | If the source changes, the editor gets a "source changed, review" task with a diff. If the source is withdrawn for legal, confidentiality or factual-error reasons, the post is unpublished and returns 410. | Platform, then the editor | Architecture 14.4 step 9 |

- **Mode A only.** Every post needs human approval at launch. Mode B is out of scope (2.2).
- **Launch production path:** the AI content engine is not built by Nordic Helios launch. D22 decides the interim path. Default: the agent's drafts are committed as Git MDX with the same fields, and the approvals in steps 4 and 6 are recorded in the pull request.
- **Corrections:** a factual error found after publishing is handled by runbook G8: unpublish or correct, and add a correction note (architecture 29, runbook G8).

#### 6.7.3 Listing page (`/insights/`, `/fi/artikkelit/`)

- **Anatomy:**
  - Breadcrumbs: Home > Insights;
  - H1 "Insights" / "Artikkelit" `[Copy]`;
  - an intro of up to 2 sentences `[Copy]`;
  - a grid of article cards, newest first;
  - a closing CTA band "Build your team" linking to the team-builder (Spruce, the page's one Spruce band).
- **Article card:** topic tag (Inter 600, 13px, `slate.700`), title (Montserrat 600, 20px, Ink, max 3 lines, FI 4), standfirst (Inter 400, 16px, `slate.600`, max 3 lines), published date and reading time (Inter 14px, `slate.700`). No image at launch. The whole card is clickable through the title link. One tab stop per card.
- **Ground and layout:** Paper ground, cards in White. 3 columns at ≥ 1024px, 2 at 640 to 1023px, 1 below 640px.
- **Language:** each listing shows only posts published in its language.
- **Filters:** none at launch. **Proposed:** a topic filter once the listing passes 12 posts (research: industry is the common Nordic filter for case studies; blog filters were not part of the research).

#### 6.7.4 Article page (`/insights/<slug>/`, `/fi/artikkelit/<slug>/`)

| Order | Element | Spec |
|---|---|---|
| 1 | Breadcrumbs | Home > Insights > post title (shared `Breadcrumbs`) |
| 2 | Topic tag | As on the card |
| 3 | H1 | Montserrat 600, 40px desktop, 30px mobile, Ink, max 70 % of the container width |
| 4 | Standfirst | Inter 400, 20px, `slate.600`, 1 to 2 sentences |
| 5 | Meta row | `AuthorCard` compact (name, role) `[Verify: D24]`, published date, updated date if different, reading time, all in `<time>` elements where they are dates |
| 6 | Attribution banner | "Adapted from Helios Solutions: <source title>" with a link to the source. FI adds "(in English)" / "(englanniksi)". Frost panel, 8px radius, Inter 15px, Ink text, link in `color.link`. |
| 7 | `KeyTakeaways` | 3 to 5 bullets in a White panel with a 3px Spruce left rule (Spruce on Paper 12.79:1). Written by the editor, not generated without review. |
| 8 | TOC | Built from the H2s. At ≥ 1024px a sticky column to the left of the body. Below 1024px a collapsed `<details>` block "On this page" / "Tällä sivulla" under the takeaways. Shown only when the post has 3 or more H2s. |
| 9 | Body | Inter 400, 17/1.6, max 70 characters per line. H2 Montserrat 600 28px, H3 Montserrat 600 22px. Inline links in `color.link`, underlined. |
| 10 | Pull quote (brand-specific) | Montserrat 500, 22/1.35, Navy (12.54:1 on Paper), with a 3px Spruce left rule. Always has a source. |
| 11 | `SourceList` | Numbered list of sources from the evidence set, each with a title, publisher and link |
| 12 | AI disclosure | The D23 line, Inter 14px, `slate.700` |
| 13 | `AuthorCard` full | Photo (optional), name, role, one line `[Verify: D24]`. Default: "Nordic Helios team" as an organisation author, with no photo. |
| 14 | Related references | 0 to 2 reference cards (6.3.3) from the post's related stories |
| 15 | CTA band | Spruce band "Build your team" with the bordered red button (P5) |

- **Ground:** Paper. No Navy hero on article pages, which keeps the reading start calm and the LCP small.
- **Images:** optional, inside the body only, with alt text. No hero image at launch. **Proposed budget:** ≤ 120 KB AVIF per image, lazy-loaded below the fold.
- **Cross-brand links:** at most 2 links to other group brands per post, counting the attribution link, unless the editor records an override (architecture 15.3).

#### 6.7.5 Home-page teaser

- **Placement:** after References and before the team-builder band (7.6).
- **Content:** H2 "Insights" `[Copy]`, the 3 newest posts in the page language as article cards, and a link "All insights" to the listing.
- **Ground:** Paper.
- **Rule:** if fewer than 2 posts are published in the page language, the teaser is not rendered.

#### 6.7.6 States

| State | Behaviour |
|---|---|
| Normal | Posts listed newest first |
| No posts in a language | The listing route is not built for that language. The nav item, home teaser and footer link for that language are hidden. The language switcher on an EN-only post goes to the other language's home page. |
| One language only for a post | The post has no hreflang alternate. The switcher goes to the other language's listing, or home if that listing is not built. |
| Source revised | At launch: the group content lead tells the Nordic Helios editor, who reviews the post. After Phase 3: an automatic review task with a diff. The live post stays up until the editor acts. |
| Source withdrawn (legal, confidentiality, factual error) | The post is unpublished and returns 410 (5.4): by pull request and redeploy at launch (same targets as 6.3.4), automatically after Phase 3. It is removed from the listing, the home teaser, the sitemap and related-article links. |
| Post withdrawn by the editor | 410, or 301 to a replacement post, by editor choice (architecture 15.2) |
| Loading | None at runtime. Pages are SSG, rebuilt on deploy at launch. |

#### 6.7.7 Finnish allowance

- **Titles and H2s:** 130 % plus single words up to 25 characters, with `hyphens: auto` and `lang="fi"` (4.4.3).
- **TOC entries:** wrap; never truncate.
- **Cards:** titles allowed 4 lines in Finnish. Grid rows align to the tallest card.

#### 6.7.8 Accessibility

- **Structure:** the post is an `<article>`. One H1. The TOC is a `<nav aria-label="On this page">` (FI "Tällä sivulla"). `KeyTakeaways` is a `<section>` with a visible H2. `SourceList` is an `<ol>`.
- **Mixed language:** the attribution link on Finnish pages carries `lang="en"` on the English source title.
- **Links:** the attribution and source links say where they go. External links carry visually hidden "(opens <site>)".
- **Contrast:** all pairs come from 4.3.2. Frost panel: Ink 14.79:1, Teal link 5.07:1.

#### 6.7.9 Analytics (after consent only)

`insights_card_click` {post_slug, placement: home | listing}, `toc_click` {post_slug}, `attribution_click` {post_slug}, `source_click` {post_slug, position}, `reference_click` {placement: article}, `article_cta_click` {post_slug}.

---

## 7. Wireframes

These are ASCII sketches at 1280px (desktop) and 375px (mobile). They show structure and order, not visual design. `[C]` marks a `[Copy]` slot.

### 7.1 Header

**Desktop (1280px), paper ground, sticky**

```
+------------------------------------------------------------------------------+
| [Skip to main content]  (visible on focus only)                              |
| (sun) Nordic Helios   Dedicated teams  Tech consulting  How we work          |
|                       References  Insights  Contact EN | FI [Build your team]|
+------------------------------------------------------------------------------+
```

At 1280px all items sit on one line. The sketch wraps for width only.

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
|  [        Build your team        ]  |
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
|-----------------------------------------------------------------------------|
|  200+ / 150+ [V]   |  Years [V]        |  3 weeks [V]     |  Outcome [V]     |
|  developers        |  in business      |  to start        |  Read the story >|
+------------------------------------------------------------------------------+
```

`[V]` means the figure comes from the facts sheet. One figure is in Amber.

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
|  200+ [V]   developers              |
|  Years [V]  in business             |
|  3 weeks [V] to start               |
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
|  | 40% [V] metric label |  | Outcome text         |  | 30% [V] metric label ||
|  | [React] [.NET] [Az]  |  | [IoT] [Azure]        |  | [IoT] [Python] [ML]  ||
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
|  | 40% [V] metric label          |  |
|  | [React] [.NET]                |  |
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
| References are on their way. Ask us about relevant projects. [C]            |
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

**Mobile (375px), step 4 with an error**

```
+-------------------------------------+
|  Build your team [C]       4 / 5    |
|  ! There is 1 problem               |
|    - Enter a work email (link)      |
|  Full name                          |
|  [______________________________]   |
|  Work email                         |
|  [______________________________]   |
|  ! Enter a work email, like         |
|    name@company.fi                  |
|  Company                            |
|  [______________________________]   |
|  ( Back )        [ Next ]           |
+-------------------------------------+
```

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
| (sun) Nordic Helios  | Explore          | Contact [V]       | Legal           |
| a Helios company     | Dedicated teams  | Tampere office    | Privacy policy  |
| One sentence [C]     | Tech consulting  | Street [V]        | Cookie policy   |
|                      | How we work      | Phone [V]         | Terms of use    |
|                      | References       | Email [V]         | Accessibility   |
|                      | Insights         | Business ID [V]   | Cookie settings |
|                      | Contact          |                   | Whistleblowing  |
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
3. Two intents: Dedicated teams / Tech consulting (Paper). These are the two homepage intents in the delivery plan.
4. How we work: the hybrid model explainer (Paper, changed from Frost in v0.2).
5. Industries (Paper) `[Verify list with sales]`.
6. References (Birch).
7. Insights teaser: the 3 newest posts (Paper), new in v0.2 (6.7.5).
8. Team-builder band (Spruce).
9. Footer with the group block (Navy).

Grounds on Home: Navy (frame), Paper, Birch (the one light alternate) and Spruce (one band). That is four, which meets rule 4.3.5 item 4 as reworded in v0.2. Frost is not used on Home. Sections next to each other on Paper (intents, How we work, Industries) are separated by spacing and a decorative 1px divider. The rule departs from brief rule 4 and needs brand lead sign-off (D2).

### 7.7 Insights listing and article page (new in v0.2)

**Listing, desktop (1280px), Paper ground**

```
+------------------------------------------------------------------------------+
| HEADER                                                                       |
| Home > Insights                                                              |
| Insights [C]                                                                 |
| Intro, up to two sentences [C]                                               |
|                                                                              |
|  +----------------------+  +----------------------+  +----------------------+|
|  | DATA AND AI          |  | DELIVERY MODEL       |  | SECURITY             ||
|  | Post title, max      |  | Post title [C]       |  | Post title [C]       ||
|  | three lines [C]      |  |                      |  |                      ||
|  | Standfirst, max      |  | Standfirst [C]       |  | Standfirst [C]       ||
|  | three lines [C]      |  |                      |  |                      ||
|  | 12 Jan 2027 . 6 min  |  | 5 Jan 2027 . 8 min   |  | 18 Dec 2026 . 5 min  ||
|  +----------------------+  +----------------------+  +----------------------+|
|                                                                              |
| --- Spruce band: Ready to build your team? [C]   [ Build your team ] ---     |
| FOOTER                                                                       |
+------------------------------------------------------------------------------+
```

Topic names and dates are placeholders.

**Article page, desktop (1280px), Paper ground**

```
+------------------------------------------------------------------------------+
| HEADER                                                                       |
| Home > Insights > Post title                                                 |
| DATA AND AI                                                                  |
| Post title on at most two lines [C]                                          |
| Standfirst, one or two sentences [C]                                         |
| Author name, role [V]  .  Published 12 Jan 2027  .  6 min read               |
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
|                        Drafted with AI assistance and reviewed by [V]        |
|                        +-----------------------------------------------+     |
|                        | (photo) Author name, role, one line [V]       |     |
|                        +-----------------------------------------------+     |
|  Related references                                                          |
|  [reference card]  [reference card]                                          |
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
| Author [V] . 12 Jan 2027 . 6 min    |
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
| AI disclosure line                  |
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

| Block | Page | EN owner | FI owner | Status | Dependencies |
|---|---|---|---|---|---|
| Hero promise, eyebrow, sub-line | Home | Nordic Helios owner `[Verify name]` | Native Finnish writer | `[Copy]` | Positioning workshop (D3) |
| Proof strip figures | Home | Group facts sheet owner | Same | `[Verify]` | Facts sheet (D12) |
| Two intents (team, consulting) | Home | Nordic Helios owner | Native writer | `[Copy]` | D3 |
| How we work (hybrid model) | Home | Nordic Helios owner | Native writer | `[Copy]` | Nordic lead role `[Verify]` |
| Industries list | Home | Sales | Native writer | `[Verify]` | Sales input |
| Reference summaries (3 to 5) | Home, References | Nordic Helios editor | Native writer | `[Copy]` | Canonical stories (S6), consent (D11) |
| Insights posts at launch (D20) | Insights | AI agent draft, approved by the Nordic Helios editor | AI agent draft, approved by a native Finnish reviewer | `[Copy]` | Source articles on heliossolutions.co with a derivative grant; production path (D22) |
| Insights listing intro, home teaser heading, nav label | Insights, Home | Nordic Helios editor | Native writer | `[Copy]` | D21 |
| Key takeaways per post | Insights | Nordic Helios editor | Native reviewer | `[Copy]` | Approved post |
| AI disclosure and attribution lines | Insights | Legal + Nordic Helios editor | Legal (FI) | `[Copy]` | D23 |
| Author profiles | Insights | Nordic Helios owner | Native writer | `[Verify]` | D24 |
| Related-article links on reference cards | References, Home | Nordic Helios editor | Same | `[Copy]` | Published posts and approved stories |
| Team-builder labels, errors, help text | Home, Contact | UX writer | Native writer | `[Copy]` | Option bands from sales `[Verify]` |
| Thank-you page | Thank you | UX writer | Native writer | `[Copy]` | Response-time promise `[Verify]` |
| Contact details | Contact, footer | Nordic Helios owner | n/a | `[Verify]` | D4 |
| Group block sentence and sister descriptions | Footer | Group brand lead | Native writer | `[Copy]` | D1 |
| Consent banner, privacy notice link text | Global | Legal | Legal (FI) | `[Copy]` | Legal baseline (delivery plan S2) |
| Legal pages | Privacy, cookies, terms | Legal | Legal (FI) | Group baseline + addendum | S2 exit gate |
| Accessibility statement | Accessibility | Accessibility lead | Native writer | `[Copy]` | Audit results |
| Meta titles and descriptions, H1s | All | SEO | SEO + native writer | `[Copy]` | The audit found these missing today |

### 8.2 Facts sheet dependencies

Use only facts from the group facts sheet. Known conflicts are:

- developer headcount: 200+ or 150+;
- company age: 12 years, 14+ years, or founded 2006;
- the "3-week start" claim;
- the telematics story facts: 24 or 26 countries, 14 or 17 years.

Until the facts sheet resolves a conflict, the element using it is hidden. Placeholder numbers are never shown.

### 8.2a Choosing source articles for Insights (Proposed)

The editor picks Helios articles that a Nordic buyer would search for and that Nordic Helios can reframe with a real Nordic angle. Working criteria:

1. The topic matches a Nordic Helios offer: dedicated teams, tech consulting, data and AI, or the delivery model.
2. A Nordic angle exists: Nordic regulation, public services, industries or buyer habits.
3. The source has an evidence set and no client detail beyond its disclosure level.
4. The source is current. Obsolete technology names are dropped, as for references (delivery plan S6).

The list of launch sources is `[Verify with the Nordic Helios owner]`.

### 8.3 Finnish review

1. Finnish copy is written or adapted by a native writer, not machine-translated and left unreviewed.
2. A native reviewer approves every Finnish page on staging, including:
   - hyphenation and line breaks (4.4.3);
   - form messages;
   - the consent banner;
   - meta text;
   - URL slugs (D16, D21);
   - every Finnish Insights post, before it is published (6.7.2, step 6).
3. Native reviewers are a delivery-plan blocker: "translation cannot launch without them".
4. The blog adds review load before launch. Plan reviewer time per post `[Verify: hours per post]`.

### 8.4 Content rules

- **Writing style:** no em dashes, UK spelling in English, sentence case, no buzzwords (brand kit voice rules).
- **No Benelux copy:** no sentence copied from heliosbenelux.nl. Before content sign-off, run a similarity check against the Benelux site's copy.
- **No verbatim Helios copy in Insights:** each post is checked for similarity against its source article before approval (6.7.2, step 3).
- **CTA labels:** from the brand kit list where possible. "Build your team" is pending D8.
- **Alt text:** every image has meaningful alt text in the page language. Decorative images use `alt=""`.

---

## 9. Non-functional requirements

### 9.1 Accessibility (WCAG 2.2 AA)

| Area | Requirement | WCAG |
|---|---|---|
| Contrast | All text pairs come from the token table (4.3.2). Text ≥ 4.5:1, large text and UI ≥ 3:1. Contrast pairs are validated in CI (architecture 11.1, `a11y.json`). | 1.4.3, 1.4.11 |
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
| Testing | axe in CI (zero serious or critical issues). Manual keyboard pass. Screen-reader pass with NVDA + Firefox and VoiceOver + Safari (iOS), in both languages. | Architecture 31.3 |

### 9.2 Performance budgets

| Budget | Target | Source |
|---|---|---|
| LCP, mobile p75 field | ≤ 2.5 s, aim 1.8 s | Architecture 25.4; CLAUDE.md |
| INP p75 | ≤ 200 ms | Same |
| CLS p75 | ≤ 0.1 | Same |
| TBT, lab (Moto G Power profile) | ≤ 200 ms | Architecture 31.3 |
| JavaScript, first load on marketing pages | ≤ 100 KB gzip, excluding consented analytics | Architecture 25.4 |
| Fonts | ≤ 2 font files on the critical path (Montserrat display weight, Inter variable); total WOFF2 `[Verify size]` | **Proposed** |
| Hero image (desktop only) | ≤ 120 KB AVIF at 1x, explicit dimensions, `fetchpriority="high"` | **Proposed** |
| Client components | Only the header toggle, language switcher, team-builder, consent banner and analytics loader | Architecture 10.2 |
| Rendering | All pages SSG at launch, rebuilt on deploy from Git content (6.3.4a, 6.7.2). After Phase 3, references and Insights move to ISR tagged per item, with on-demand revalidation. | Architecture 10.2 |
| Insights article pages | No client JavaScript beyond the shared header, consent and analytics loader. The TOC is CSS sticky with no scroll-tracking script at launch. Mobile LCP is the H1 text. | **Proposed** |

### 9.3 SEO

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
    - `address` with the Nordic office `PostalAddress` in Tampere `[Verify]` (delivery plan, Phase 3);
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

### 9.4 Consent and analytics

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

### 9.5 Security headers and form security

- **Edge headers:** HSTS (preload after validation), an enforced CSP (no `unsafe-inline` for scripts; nonces for the consent loader), `frame-ancestors 'none'`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` denying unused features, and `X-Content-Type-Options: nosniff`. Target: A-grade (architecture 23.3, 31.3).
- **Forms:** Turnstile, origin check, idempotency key, server-side validation, rate limiting (architecture 23.3).
- **Third parties:** no third-party script before consent. No embedded maps or videos at launch.
- **Testing:** a ZAP scan in CI before launch (delivery plan, Phase 5).

---

## 10. Acceptance criteria

Each criterion is testable on staging. "Both languages" means EN and FI.

### 10.1 Brand and tokens

- [ ] **AC-B1:** every colour used in the built CSS resolves to a Tier 2 or Tier 3 token from 4.3. No raw hex values in component code (lint rule).
- [ ] **AC-B2:** the CI contrast check passes for every text pair in 4.3.2. None of the "never use" pairs in 4.3.2 appears in any rendered page (automated check of computed styles on all templates).
- [ ] **AC-B3:** the focus ring on light grounds shows a 2px Ink inner ring and a 3px Amber outer ring with a 2px offset. On Navy and Spruce, the inner ring is Paper. Checked on every interactive element type.
- [ ] **AC-B4:** every Helios Red button on a Navy or Spruce ground has a 1px Paper border. No red button on a light ground has one.
- [ ] **AC-B5:** headings render in Montserrat 500 or 600 only. No Montserrat 800 web font file is requested.
- [ ] **AC-B6:** Sun Amber appears as text or a highlight only on dark grounds, and at most once per page outside the focus ring.
- [ ] **AC-B7:** no more than one Spruce band per page. Aurora appears only on dark grounds.
- [ ] **AC-B8:** each page uses Paper plus at most one light alternate (Birch or Frost) as section grounds, besides the Navy frame and one Spruce band (4.3.5 item 4). Checked on every template.

### 10.2 Header

- [ ] **AC-H1:** the skip link is the first tab stop and moves focus to `<main>`, in both languages.
- [ ] **AC-H2:** at ≥ 1280px all six nav items, the language switcher and the CTA show on one line in English. At 1024 to 1279px, and in Finnish at any width, they either fit on one line or the nav collapses into the drawer. No truncation in either case.
- [ ] **AC-H3:** the header stays visible while scrolling. A focused element or anchor target is never covered by it (keyboard test down the full home page).
- [ ] **AC-H4:** the drawer opens with Enter or Space and closes with Esc, the close button or an outside click. Focus returns to the Menu button. The background is inert while it is open.
- [ ] **AC-H5:** the current page's nav item has `aria-current="page"`. The drawer button exposes `aria-expanded`.
- [ ] **AC-H6:** the CTA moves focus to the team-builder heading on Home, and goes to `/#build-your-team` from other pages.

### 10.3 Hero and proof strip

- [ ] **AC-P1:** exactly one H1 and one primary button in the hero.
- [ ] **AC-P2:** the Finnish H1 fits within 3 lines at 375px with no clipping or sideways scroll.
- [ ] **AC-P3:** every proof figure traces to an approved facts-sheet entry. With fewer than 3 approved items the strip is not rendered.
- [ ] **AC-P4:** mobile LCP ≤ 2.5 s (lab, Moto G Power profile). The LCP element is the H1 text on mobile.
- [ ] **AC-P5:** the sun glow is CSS only (no image request). Every text pair over it meets 4.5:1.
- [ ] **AC-P6:** no animation runs when `prefers-reduced-motion: reduce` is set.

### 10.4 Case-study section and reference list

- [ ] **AC-C1:** each card shows the industry tag, client line, title, challenge, outcome (metric or text), tech badges, disclosure label, attribution and canonical link. The link goes to the story's canonical URL on heliossolutions.co.
- [ ] **AC-C2:** no card shows a client name, logo or client-identifying metric unless its record marks that story `named_public` with consent covering that element. A test fixture with an `anonymized` story renders no name. A record with a missing disclosure field fails the build.
- [ ] **AC-C3:** no story body text is copied into nordichelios.com. The card summary differs from the origin intro (similarity check).
- [ ] **AC-C4:** with 0 approved stories, the home section is absent and the list page shows the empty-state message and a contact link. With 1 or 2, only those cards render.
- [ ] **AC-C5 (at launch):** removing or unpublishing a reference record and deploying removes its card from Home and the list page in both languages. A staged withdrawal drill is run once before go-live and timed against the 6.3.4 target.
- [ ] **AC-C5b (after Phase 3):** withdrawing a story in the library removes its card from both pages within 60 s.
- [ ] **AC-C6:** on Finnish pages, the card link includes "(englanniksi)" in its accessible name while the destination is English.
- [ ] **AC-C7:** each card surface has exactly one tab stop, and the whole card surface is clickable. An optional related-article link is a second, separate tab stop below the card surface.
- [ ] **AC-C8:** a related-article link appears only when the linked post is published in the page language. If the post is unpublished or withdrawn, the link disappears on the next deploy (a build check fails on a link to an unpublished post).

### 10.5 Team-builder

- [ ] **AC-T1:** choosing each engagement type sends the matching intent (`team`, `consulting`, `general`) to the lead service with brand `nordichelios`. Checked in an E2E test per intent, in both languages.
- [ ] **AC-T2:** the privacy checkbox is unticked by default and required. The marketing checkbox is separate, unticked and optional. The consent record stores the policy version, timestamp and locale.
- [ ] **AC-T3:** submitting with errors shows an error summary that takes focus, with links to each field. Each field error is linked with `aria-describedby`.
- [ ] **AC-T4:** "Next" and "Send" are never disabled before submit. A double click sends one lead (idempotency).
- [ ] **AC-T5:** on success the user lands on `/thank-you/` (or `/fi/kiitos/`), which is `noindex` and moves focus to the H1.
- [ ] **AC-T6:** on a simulated network failure the answers are kept, an alert shows the fallback email, and retry works.
- [ ] **AC-T7:** no form data is written to `localStorage`, `sessionStorage` or cookies.
- [ ] **AC-T8:** no analytics event contains personal data (event payload audit).
- [ ] **AC-T9:** every step passes the Finnish text-length test (pseudo-locale and real strings) at 375px and 1280px.
- [ ] **AC-T10:** inside the Spruce band, every form label, hint, input border, error message, step marker and success message renders on the White form panel, never directly on Spruce (computed-style check). Only the band's H2 and intro sit on Spruce.

### 10.6 Footer and group block

- [ ] **AC-F1:** the group block shows the four sister brands with Nordic Helios-specific descriptions. The text differs from the Helios Benelux footer.
- [ ] **AC-F2:** the contact column shows verified Nordic details, or the group fallback, with no unverified address.
- [ ] **AC-F3:** the legal links (privacy, cookies, terms, accessibility, cookie settings) work in both languages. Cookie settings reopens the consent choices.
- [ ] **AC-F4:** the endorsement line "a Helios company" appears under the footer lockup.
- [ ] **AC-F5:** no footer column collapses or hides content at 375px.

### 10.7 Language, consent, errors

- [ ] **AC-L1:** the language switcher goes to the equivalent page in the other language. `html lang` matches the page language.
- [ ] **AC-L2:** no analytics or marketing request leaves the browser before consent (network log test).
- [ ] **AC-L3:** "Accept all", "Reject all" and "Choose" have equal visual weight. Rejecting leaves the site fully usable.
- [ ] **AC-L4:** unknown paths return a real 404, and withdrawn paths a real 410. Both are `noindex` and in the right language.

### 10.8 URLs and SEO

- [ ] **AC-S1:** each row R1 to R11 in 5.3 returns the stated status and target in a single hop (CI test).
- [ ] **AC-S2:** every page pair has reciprocal `hreflang` en, fi and x-default, and a self-canonical.
- [ ] **AC-S3:** `Organization` JSON-LD validates in the Rich Results test and includes the Nordic office address (verified) or omits the address until it is verified.
- [ ] **AC-S4:** `robots.txt` returns 200. The sitemaps validate and exclude the thank-you and error pages.
- [ ] **AC-S5:** security headers score A-grade, with CSP enforced.

### 10.9 Insights (new in v0.2)

- [ ] **AC-I1:** every published post has a record with all 6.7.1 fields, including the source item ID and URL. A post with a missing field fails the build.
- [ ] **AC-I2:** every post shows the "Adapted from Helios Solutions" line with a working link to its source, and the AI-disclosure line (D23).
- [ ] **AC-I3:** every post's canonical is its own URL on nordichelios.com. No post page carries a canonical or hreflang pointing at heliossolutions.co.
- [ ] **AC-I4:** hreflang on a post links only its EN and FI versions on nordichelios.com, reciprocally, with x-default to EN. A one-language post has no hreflang alternates.
- [ ] **AC-I5:** the similarity check of each post against its source stays below the agreed threshold `[Verify: threshold]`. No paragraph is copied verbatim.
- [ ] **AC-I6:** each published post has a recorded human approval (name, date) for each language, and each Finnish version has a native reviewer's approval. A post without approval cannot be merged or published.
- [ ] **AC-I7:** article pages use the shared `ArticleLayout`, TOC, `AuthorCard`, `KeyTakeaways` and `SourceList` blocks. The TOC renders only with 3 or more H2s and is a `<nav>` with a label in the page language.
- [ ] **AC-I8:** `BlogPosting` JSON-LD validates in the Rich Results test, with headline, dates, author, publisher, `inLanguage` and `mainEntityOfPage`.
- [ ] **AC-I9:** a post has at most 2 cross-brand links, counting the attribution link, unless an override is recorded.
- [ ] **AC-I10:** with no published post in a language, the Insights nav item, footer link and home teaser are absent in that language and the listing route returns 404.
- [ ] **AC-I11:** withdrawing a post returns 410 at its URL and removes it from the listing, home teaser, sitemap and every related-article link, in both languages.
- [ ] **AC-I12:** article and listing pages pass the Finnish text-length test at 375px and 1280px, and mobile LCP ≤ 2.5 s with the H1 as the LCP element.
- [ ] **AC-I13:** Insights posts appear in the locale sitemap. No analytics event on Insights pages contains personal data.

---

## 11. Open decisions

| # | Decision | Options | Default if not answered | Needed before | Owner |
|---|---|---|---|---|---|
| D1 | Brand name (conflict 1) | "Nordic Helios" (delivery plan, architecture, domain) or "Helios Nordic" (brand kit) | "Nordic Helios" | Phase 2 design sign-off (logo art) | Group brand lead + Nordic Helios owner |
| D2 | How Nordic the palette is (conflict 2) | A + Finnish touch; A with Helios tokens only; B; C | A + Finnish touch, with the five Proposed tokens (approved for this draft). The direction is Helios-led: the Helios theme is the base and the Nordic touch is small. The research preferred Direction B and found A the closest to Helios Benelux, so the Benelux-similarity risk (architecture 33, R3) must be carried by content, photography and the Nordic offer (3.2). Confirm the reworded ground rule (4.3.5 item 4). | Phase 2 | Group brand lead |
| D3 | Positioning against Helios Benelux (conflict 3) | The split in 3.2, or another | "Different messaging and markets, shared proof" (delivery plan), using the 3.2 split | Phase 1 exit (workshop) | Nordic Helios owner + Benelux owner |
| D4 | Nordic office details (conflict 4) | Tampere address, phone, email, business ID | Group contact details, marked `[Verify]` | Phase 4 | Nordic Helios owner |
| D5 | Focus ring | Brand kit amber-only ring, or the two-part ring | Two-part ring (P4), approved for this draft | Token build | Group brand lead |
| D6 | Red button on dark grounds | Paper border, or an inverted button | 1px Paper border (P5), approved for this draft | Token build | Group brand lead |
| D7 | Display weight | Montserrat 800 (kit), or 500 to 600 | 600 for H1 and H2, 500 to 600 for H3 (P6), approved for this draft | Token build | Group brand lead |
| D8 | Header CTA label and conversational entry | "Build your team", "Book a call", "Get a proposal"; a "How can we help?" box (inspiration board) | "Build your team" opens the team-builder. No chat box at launch. | Phase 2 | Nordic Helios owner |
| D9 | Lead intents | Add `team` and `consulting` to the shared intent list, or map them to existing intents | Add both to the shared list | Phase 3 (lead service) | Backend lead |
| D10 | Where the patient-records story lives | heliossolutions.co, or nordichelios.com (audit option) | heliossolutions.co, the single canonical (CLAUDE.md) | Shared library S6 | Group content lead |
| D11 | Client consent for references | Per-story consent for name, logo and metrics | All cards anonymised until consent is confirmed | Phase 4 | Group content lead + legal |
| D12 | Group facts (headcount, age, 3-week start) | Facts-sheet values | Hide any element without an approved fact | Phase 4 | Group facts sheet owner |
| D13 | CRM | Any CRM through the adapter | Leads stored per brand and emailed to the Nordic Helios owner | Phase 5 | Group |
| D14 | Swedish | EN + FI only, or add SV | EN + FI only | Phase 1 | Nordic Helios owner |
| D15 | Launch order conflict (new) | Delivery plan: Nordic Helios first, RaDelta out of scope. Architecture 31.3: RaDelta first, Nordic Helios second. | Delivery plan order (highest authority for scope) | Programme plan | Programme owner |
| D16 | Finnish URL slugs (new) | Slugs in 5.1, or native alternatives | Slugs in 5.1, subject to native review | Phase 1 (URL plan sign-off) | SEO + Finnish reviewer |
| D17 | Accessibility statement and whistleblowing link (new) | Include either or both | Include the accessibility statement. Include whistleblowing only if a group channel exists. | Phase 4 | Legal |
| D18 | Response-time promise and fallback email (new) | For example "one working day" | No time promise shown until confirmed | Phase 4 | Nordic Helios owner |
| D19 | RaDelta in the group block (new) | List it, or not | Not listed (not in delivery plan scope) | Phase 4 | Group brand lead |
| D20 | Number of Insights posts at launch (v0.2) | 0 (section hidden), 3, 5 or more | 3 posts, each in EN and FI. A language with no approved post hides the section in that language (6.7.6). | Phase 4 (content freeze) | Nordic Helios owner |
| D21 | Finnish slug for Insights (v0.2) | `/fi/artikkelit/`, `/fi/blogi/`, `/fi/nakemyksia/`; English `/insights/` or `/blog/` | `/insights/` and `/fi/artikkelit/`, subject to native and SEO review | Phase 1 (URL plan sign-off) | SEO + Finnish reviewer |
| D22 | Blog production path at launch (v0.2) | Wait for the AI content engine (architecture 31.6); or an interim path | Interim: the AI agent's drafts are committed as Git MDX with all 6.7.1 fields. Approvals (6.7.2, steps 4 and 6) are recorded in the pull request. Move to the engine when it is live. | Phase 2 | Nordic Helios owner + AI lead |
| D23 | AI-assistance disclosure wording and placement (v0.2) | A line at the end of each post; a line in the meta row; none | A line at the end of each post, wording from legal (EU AI Act review, delivery plan S2) | Phase 4 | Legal |
| D24 | Article author (v0.2) | A named Nordic Helios person; an organisation author | "Nordic Helios team" as an organisation author until a named person agrees to be shown | Phase 4 | Nordic Helios owner |
| D25 | Reference and source link targets at launch (v0.2 fix) | Current live URLs (interim) re-pointed later; or wait for final canonicals | Interim live URLs confirmed by the group content lead, tracked as `interim`, re-pointed at Website 4 and 5 launch, CI link check (6.3.5). Launch is not blocked; target 3 references `[Verify]`. | Phase 4 | Group content lead + Nordic Helios owner |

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
| Differentiation from Benelux | Architecture; delivery plan | 11.4, R3; Website 1 Phase 1 |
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

---

## Appendix A. Research summary

Sources:

- `docs/research/nordic-b2b-design-research.md` (18 sites, checked 16 December 2026; 74 hex values confirmed from CSS);
- the two raw run files;
- `docs/research/finnish-touch-colour-brief.md`.

Key findings used in this PRD:

1. **Helios Navy already reads Nordic.** It sits in the deep navy family used by Columbia Road `#002A3A`, Eficode `#003e51` and Gofore `#0f3d51`.
2. **Grounds:** Nordic sites prefer tinted grounds. Warm off-whites appear on Bouvet, Visma, Vincit and Knowit.
3. **Buttons:** most peers use ink or navy buttons. None uses red for the primary button. This PRD keeps Helios Red, at the project owner's direction, and uses it sparingly as the only action colour.
4. **Type:** none of the 18 uses Montserrat. Headings sit at light weights (300 to 500) with negative tracking, in sentence case. Hence P6.
5. **Heroes:** the median is 6 words, mostly with one CTA.
6. **Case-study detail pages converge** on: in brief, challenge, solution, result, three metrics, quote, and a named contact. Industry is the common filter. Futurice adds a language filter.
7. **Group footers are normal locally:** Futurice, Columbia Road, Reaktor.
8. **Peer accessibility is uneven:**
   - a global `:focus-visible` rule on only 5 of 18;
   - full reduced-motion handling on 2 of 18;
   - several weak focus rings (amber or sand at 2 to 2.5:1).
   The brand kit's amber-only ring would repeat that fault, hence P4.
9. **Finnish design habits:** few colours at full strength, generous space, nature neutrals. Finnish UI strings can grow 200 to 300 %.
10. **Finland's flag blue** (PMS 294, commonly converted to `#002F6C`) sits next to Helios Navy. White on `#002F6C` is 12.93:1 and on Helios Navy 13.30:1. No separate "Finland blue" token is needed.

## Appendix B. Internal review

The `prd-reviewer` subagent reviewed v0.1 on 16 December 2026. Its full table and verdict are in Appendix B of v0.1. Verdict: strong and faithful to the sources, but not ready for approval until the four High findings were fixed. The High findings were treated as blockers and fixed in v0.2. The rest stay open for v0.3. The blog section (6.7) was added after the review and has not been reviewed yet.

| # | Severity | Finding (short) | Resolution in v0.2 |
|---|---|---|---|
| 1 | High | Ground rule and home order disagree | **Fixed.** Rule 4.3.5 item 4 reworded and labelled Proposed under D2. Home uses Paper, Birch, Navy frame and one Spruce band (7.6). AC-B8 added. |
| 2 | High | Team-builder form colours fail on Spruce | **Fixed.** Form sits in a White panel inside the Spruce band. Only the H2 and intro sit on Spruce (6.4.1, 7.4). AC-T10 added. |
| 3 | High | Launch reference behaviour relies on Phase 3 events | **Fixed.** New 6.3.4a: Git records with copied disclosure fields at launch, events after Phase 3. States, 6.3.6, AC-C2, AC-C5 and 9.2 rewritten. The same split applies to Insights (6.7.6). |
| 4 | High | Canonical stories may not exist at launch (heliossolutions.co launches fifth) | **Fixed.** Link-target rules in 6.3.5, `interim` status, re-pointing at Website 4 and 5 launch, CI link check. New decision D25. |
| 5 | Medium | Two red primaries on one screen | Open, v0.3 |
| 6 | Medium | 800-weight claim inconsistent | Open, v0.3 |
| 7 | Medium | AI-assisted engineering and data angle missing on Home | Open, v0.3 |
| 8 | Medium | Layering framed unclearly | **Fixed** as part of the requested renames: 4.1 and 4.2 retitled, and D2 now states the Helios-led direction, the research preference for B and the R3 risk |
| 9 | Medium | Logo and glow break the amber rules | Open, v0.3 |
| 10 | Medium | Language switcher Label in Name | Open, v0.3 |
| 11 | Medium | Conflict 4 shown the wrong way round | Open, v0.3 |
| 12 | Medium | "Helios Group" naming not flagged | Open, v0.3 |
| 13 | Medium | Moves 5 and 6 not labelled as departures | Open, v0.3 |
| 14 to 29 | Low | Labelling, citations, placeholders and step logic (see v0.1 Appendix B) | Open, v0.3. Item 29 (placeholder) is closed. |
