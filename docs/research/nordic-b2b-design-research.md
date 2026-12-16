# Nordic B2B design research for Nordic Helios

- **Date checked:** 16 December 2026, for every site below.
- **Scope:** 18 Nordic B2B technology and consultancy websites. Ten are Finnish (Run A). Eight are from wider Nordic B2B (Run B).
- **Raw evidence:** every hex value below is traced to a CSS file, variable or selector in the two raw files. Those files hold the full per-site evidence, file paths and selectors:
  - `_raw-run-a-finnish.md` (local working file, not in the repo)
  - `_raw-run-b-nordic.md` (local working file, not in the repo)
- **Brand name:** "Nordic Helios" is used throughout. The brand name is an open decision (see the open points at the end).

## How this was done

- Two research runs visited each home page, one case listing page and one case detail page, where they existed.
- The page fetcher strips `<head>`, so stylesheet links were found through the W3C Nu HTML Checker source view and the Microlink API. The CSS files were then fetched directly.
- A hex value is "confirmed" only when it was read from CSS. Anything else is `[Verify]`. In total, 74 hex values were confirmed: 31 core slots in Run A plus 43 values in Run B. Eighteen core colour roles are still `[Verify]`.
- Long CSS files were read in parts. A rule recorded as "not seen" may still exist.
- All contrast ratios in this document were calculated with the WCAG 2.x relative luminance formula. Ratios are truncated to two decimals.

## What this adds to the inspiration board

The inspiration board (checked 11 December 2026) covered Reaktor, Futurice and Nortal from the Nordic and Baltic region. Its colour values were sketches. This research checks them against CSS and adds 16 sites.

| Board value | Finding on 16 December 2026 |
|---|---|
| Futurice ground `#0c5a45` | **Incorrect.** The home hero uses `--color-spruce` `#074a41`. The brand green is `#009f77`. |
| Reaktor `#000000` | **Confirmed** for buttons and dark sections. Default pages are black on white `#fff`. |
| Nortal | Not re-checked. It is Estonian and was outside both runs. |

Changes to the site list:

- tietoevry.com now 301-redirects to tieto.com, and the company trades as Tieto. It was kept.
- Crayon was dropped. crayon.com says "Crayon is now SoftwareOne", a Swiss company.
- Systematic and Digia were added by judgement. Award searches found no usable Nordic B2B tech winners: no 2026 Gulltaggen, Svenska Designpriset or Danish Digital Awards winner was a B2B tech site.

---

## Summary table

"Action" is the primary button fill. "Hero words" is the main headline word count. All sites were checked on 16 December 2026.

| # | Site | Country | Sells | Ground | Text | Action | Accent | Display / body type | Hero words | Case filters | Group mention in footer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Reaktor](https://www.reaktor.com/) | FI | Product design, software, AI | `#fff` | `#000` | `#000`, pill | `#5734e5` | Larken (serif) / Scto Grotesk A | 12 | Industry | Yes, Reaktor Group |
| 2 | [Futurice](https://www.futurice.com/) | FI | Transformation consultancy | `#fff`, hero `#074a41` | `#000` | `#000` | `[Verify]` (palette has `#009f77`, `#ff8064`) | Manrope / Manrope | 5 | Industry, language | Yes, Futurice family |
| 3 | [Solita](https://www.solita.fi/) | FI | Data, AI, digital services | `#fff` | `#282828` | `#282828` outline/fill `[Verify]` | `#dc1e32` | Sharp Sans Display / Sharp Sans | 10 | Industry | No |
| 4 | [Nitor](https://nitor.com/en) | FI | Digital engineering | `#e6e6e6` | `#0b0b0b` | `[Verify]` | `#f73928` | Roobert / Roobert | 3 | Discipline | No |
| 5 | [Vincit](https://www.vincit.com/) | FI | Enterprise platforms, AI | `[Verify]`, header `#fbfbf6` | `#1d1d1d` | `#ffcaff`, pill | `#0270e0` | Studio Feixen Vincit (caps hero) | 6 + 2, caps | Industry | No |
| 6 | [Gofore](https://gofore.com/en/) | FI | Business and digital transformation | `[Verify]` | `#0f3d51` | `#0f3d51`, 3px | `#f7673b` | Messina Modern / Cadiz | 10 | Not found | No |
| 7 | [Siili](https://www.siili.com/) | FI | AI, data, software | `[Verify]` | `#000` | `#000` outline, pill | `[Verify]` | Everett (caps hero) | 3, caps | None | Own portfolio companies |
| 8 | [Eficode](https://www.eficode.com/) | FI | DevOps, platforms, AI in SDLC | `#fff` | `#101820` | `#ffd100`, pill | `#ffd100` | Source Sans 3 (+ Source Serif 4) | 7 | Topic, category, industry, search | No |
| 9 | [Columbia Road](https://www.columbiaroad.com/) | FI/SE | Digital sales consultancy | `#f2f2f2`, hero `#002A3A` | `[Verify]` | `#002a3a`, square | `#988873` | Chap / Chap | 5 | Industry, topic | Yes, part of Futurice |
| 10 | [Tieto](https://www.tieto.com/en/) | FI | IT services, software | `[Verify]` | `#021e57` | `#021e57`, round | `[Verify]` | Tieto Sans | 5 | Not checked | Business units |
| 11 | [Knowit](https://www.knowit.eu/) | SE | Digitalisation consulting | `#FEFBE6`, hero `#0B0B26` | `#0B0B26` | `[Verify]` | `#372BC5` | BagossStandard | 14 | None | No (is the parent) |
| 12 | [Netlight](https://www.netlight.com/) | SE | IT consulting | `#f7f7f7` | `[Verify]` | `#000` | `#a29aff` / `#fff400` (use `[Verify]`) | Proxima Nova (+ Video, utopia) | 4 | Topic, type | No |
| 13 | [Visma](https://www.visma.com/) | NO | Business software group | `#fff`, `#faf6f1` | `#131313` | `#131313`, pill | `#7f56fa` | Vismadisplay / Vismatext | 4 + 4 | No cases | `[Verify]` |
| 14 | [Bouvet](https://www.bouvet.no/) | NO | IT and design consulting | `#fcf8f3` | `#010203` | Outline `#010203`, square | `#1d43c6` | Inter / Inter | 6 | None | `[Verify]` |
| 15 | [Twoday](https://www.twoday.com/) | Nordic | AI, data, software | `[Verify]` | `#1b1b1b` | `#ffbf00`, dark text | `#ffbf00` | Neue Haas Grotesk Text | 11 | None | No |
| 16 | [Netcompany](https://www.netcompany.com/) | DK | IT delivery, platforms | `[Verify]` | `[Verify]` | `[Verify]` | `#ff6359`, deep `#123836` | Netcompany (own) | 6 | Sector, industry, offering | Legal line only |
| 17 | [Systematic](https://systematic.com/int/) | DK | Defence, health software | `[Verify]` | `black` | `#193cbe` | `#009BE6` | Roboto | 8 | None | No |
| 18 | [Digia](https://digia.com/) | FI | IT services, AI, ERP | `[Verify]` | `#000` | `[Verify]` | `#ff1c45`, deep `#2b0648` | Manrope | 3 | One mixed tag filter | No |

Coverage notes:

- Gofore and Siili have no case detail page on record.
- Tieto and Visma were covered lightly. Visma is a group site with no case studies.
- The Visma and Bouvet footers were not captured.

---

## Site notes

Each note summarises observations only. The full evidence and CSS sources are in the raw files.

### 1. Reaktor (Finland)
- **URL:** https://www.reaktor.com/
- **Colours:** white ground, `#000` text, `#000` pill buttons. Violet `#5734e5` is a secondary button. Focus `#005eca`.
- **Type:** Larken serif (300) for display, Scto Grotesk A Light for body. Sentence case. Negative tracking (-0.02em).
- **Header:** logo left, 8 nav items, "Let's talk" CTA that opens a "How can we help?" panel. No language switcher seen.
- **Hero:** 12 words. Imagery `[Verify]`.
- **Proof:** a wall of 32 client logos. No numbers or quotes on home.
- **Case studies:**
  - Home: an 8-card slideshow labelled "CASE STUDY".
  - Listing: industry filters.
  - Detail: summary, highlights, ratings out of 5, a named contact, related cases.
- **Footer:** 8 office cities, a Reaktor Group link and an "About Reaktor Group" card.
- **Accessibility:** skip link. `:focus-visible` on buttons only. No `reduce` motion rules.

### 2. Futurice (Finland)
- **URL:** https://www.futurice.com/
- **Colours:** white ground, `#000` text, `#000` buttons. Home hero `#074a41` spruce. Palette includes cream `#e1dcd7`, stone `#c4b8ab`, orange `#ff8064`, focus `#6360ff`.
- **Type:** Manrope variable only, weights 400 to 600. Uppercase only on overline labels.
- **Header:** fixed. 7 items. Switcher for English, Suomi, Deutsch, Svenska.
- **Hero:** "Digital transformation with measurable outcomes" (5 words). Abstract geometric art, 1 CTA.
- **Proof:** 16 logos and 3 named testimonials. Four headline metrics, each linking to its case: "1.5M+", "-60%", "4.9/5", "-20%".
- **Case studies:**
  - Listing: 36 cases with industry and language filters.
  - Detail: technologies, challenge, highlights (outcome bullets), what we did, a named client quote, "About" the client, a named contact card, related services.
- **Footer:** offices by country. "We are part of the Futurice family", with the family companies listed.
- **Accessibility:** skip link, global `:focus-visible`, limited reduced-motion rules.

### 3. Solita (Finland)
- **URL:** https://www.solita.fi/
- **Colours:** white ground, `#282828` text. Brand red `#dc1e32`. Wide secondary palette, including forest `#2a413a` and sand `#be9f87`.
- **Type:** Sharp Sans Display (700, 800) and Sharp Sans.
- **Header:** transparent glass header. About 8 links plus a "Contact us" CTA. No FI/EN switcher on home.
- **Hero:** a rotating-word question (10 words), 2 CTAs.
- **Proof:** "30 years in critical systems. 500+ AI projects." Partner logo marquee.
- **Case studies:**
  - Home: 7 cards, some with a metric ("100 x", "70 %").
  - Listing: 12 industry filters.
  - Detail: puts "Results" (4 metrics) first, then the narrative, client quotes, video and a named contact.
- **Footer:** locations by country. No group mention.
- **Accessibility:** skip link and reduced motion. The focus outline is sand `#be9f87`, about 2.5:1 on white, below 3:1.

### 4. Nitor (Finland)
- **URL:** https://nitor.com/en
- **Colours:** light grey ground `#e6e6e6`, text `#0b0b0b`, Nitor red `#f73928`. Radius-sm `4px`.
- **Type:** Roobert (300 to 700), Roobert Mono. Reckless Neue serif is loaded. Heading weight 400, tightest tracking.
- **Header:** sticky. 5 items. EN/FI.
- **Hero:** "Engineering digital success" (3 words). Glow-line image and background video. No hero CTA.
- **Proof:** 18 logos and partner badges. ISO 27001 in news.
- **Case studies:**
  - Listing: discipline filters.
  - Detail: "In brief" (challenge, results, benefits), key figures, four quotes, a closing CTA.
- **Footer:** Helsinki and Tampere street addresses, an accessibility statement and a user-facing "Reduced motion" toggle.
- **Accessibility:** the strongest of the set. Skip link, global red `:focus-visible` with 4px offset, global reduced motion and an accessibility statement.

### 5. Vincit (Finland)
- **URL:** https://www.vincit.com/
- **Colours:** text `#1d1d1d`. Pink `#ffcaff` pill buttons, link `#0270e0`. Header and footer `#fbfbf6`.
- **Type:** Studio Feixen Vincit family. Hero in capitals.
- **Header:** 6 items with dropdowns. Contact opens a modal.
- **Hero:** a caps question (6 words) plus "We Do." Generative or video background `[Verify]`.
- **Proof:** 16 logos and "15 years of experience". A footer link to ISO certificates.
- **Case studies:**
  - Listing: about 123 cases with industry filters.
  - Detail: challenge, solution, services, expertise, benefits, client quotes.
- **Footer:** offices with phone and email for Finland, California, Sweden, Poland. Whistleblower and ISO links.
- **Accessibility:** skip link. No `:focus-visible`, no reduced motion. Pink button shape on white is about 1.4:1.

### 6. Gofore (Finland)
- **URL:** https://gofore.com/en/
- **Colours:** deep blue `#0f3d51` for text and buttons (3px radius). Orange accent `#f7673b`. Off-white `#f0f5f5`.
- **Type:** Messina Modern (book weight) for headings, Cadiz for body.
- **Header:** static. 6 items. EN/FI/DE.
- **Hero:** 10 words. Documentary photo (forklift operator). 1 CTA.
- **Proof:** a client name list as text. ISO 27001 in the footer.
- **Case studies:** 2 cards on home. The listing URL was not found `[Verify]`.
- **Footer:** "19 offices around Europe", information security policy, ISO certificate, brandbook.
- **Accessibility:** skip link, keyboard-only focus outline, global reduced motion.

### 7. Siili (Finland)
- **URL:** https://www.siili.com/
- **Colours:** `#000` text. Outline pill buttons `#000`.
- **Type:** Everett and Everett Mono. Hero in capitals.
- **Header:** 7 items, no language switcher.
- **Hero:** "MAKE AI REAL" (3 words, caps). 2 CTAs.
- **Proof:** numbers ("6,000+", "37.5%", "40%"). First listed Finnish company certified to ISO/IEC 42001. 8 logos.
- **Case studies:** 6 cards plus a featured card on home. The listing has 30 cards and no filters.
- **Footer:** offices and a "Portfolio companies" column.
- **Accessibility:** no skip link found. A soft blue focus glow. Reduced motion hides background videos.

### 8. Eficode (Finland)
- **URL:** https://www.eficode.com/
- **Colours:** white ground, "nordic-black" `#101820` text. Yellow `#ffd100` pill buttons with dark text. Indigo `#003e51`, off-white `#fefaf6`.
- **Type:** Source Sans 3. Source Serif 4 for emphasis, Geist Mono.
- **Header:** 5 items plus a "Contact" CTA.
- **Hero:** 7 words, one word emphasised. Photo (canoe on still water). 2 CTAs.
- **Proof:** logo carousel. Numbers: 1800+ customers, 20+ years, 600 professionals, 10 countries.
- **Case studies:**
  - Home: 4 cards, each with three outcome bullets.
  - Listing: topic, category, industry and search filters.
  - Detail: metric-led headline, "In a nutshell", challenge, solution and result, client quotes, video.
- **Footer:** solutions, resources, company. No offices.
- **Accessibility:** focus rings on interactive elements, Tailwind `motion-reduce`. No skip link found.

### 9. Columbia Road (Finland, Sweden)
- **URL:** https://www.columbiaroad.com/
- **Colours:** ground `#f2f2f2`, hero `#002A3A`. Square buttons `#002a3a` with white text. Taupe labels `#988873`.
- **Type:** Chap (400, 500). Headings weight 400, -0.035em tracking. Small caps labels.
- **Header:** 6 items plus a "Get in touch" CTA.
- **Hero:** "The Nordic digital sales consultancy" (5 words), with an event banner.
- **Proof:**
  - Team numbers: 150 people, 20+ nationalities, 4.7 Glassdoor rating.
  - 5 named client quotes, "Trusted by" logo cards that link to cases, partner logos.
- **Case studies:**
  - Listing: 16 industry and 22 topic filters.
  - Detail: "Key Achievements", three named client quotes, related cases.
- **Footer:** 6 office cities, each with sales, careers, invoicing and press contacts. Finnish and Swedish business IDs. Part of the Futurice family.
- **Accessibility:** skip link. Focus on buttons only. No reduced motion.

### 10. Tieto, formerly Tietoevry (Finland)
- **URL:** https://www.tieto.com/en/ (redirected from tietoevry.com)
- **Colours:** text and buttons impact blue `#021e57`. Palette blue `#251cb0`, warm grey `#f3f0ef`.
- **Type:** Tieto Sans and Tieto Numerals (proprietary).
- **Header:** 7 items plus search, "Contact us" and "AI Search". A region switcher covers 8 markets.
- **Hero:** "We are unlocking lasting impact" (5 words). Looping video with pause control. 1 CTA.
- **Proof:** 6 logos. 6 case stories on home with industry labels.
- **Footer:** columns include "Business Units". An office locations link.
- **Accessibility:** skip link, global dotted `:focus-visible`, video pause control.

### 11. Knowit (Sweden)
- **URL:** https://www.knowit.eu/
- **Colours:** warm cream ground `#FEFBE6`, navy text `#0B0B26`, navy hero band. Violet accent `#372BC5`, case section `#E9E9FF`.
- **Type:** BagossStandard for everything. Sentence case.
- **Header:** 3 items plus search and menu. No header CTA.
- **Hero:** 14 words. Two-slide carousel, no buttons.
- **Proof:** client names on case cards only.
- **Case studies:**
  - Home: a 14 to 15 slide carousel high on the page.
  - Listing: no filters.
  - Detail: industry and services metadata, challenge, solution, three outcome metrics, client quote, named contact.
- **Footer:** Stockholm address. Cookie, whistleblower and personal data links.
- **Accessibility:** skip link, Chakra `:focus-visible`. No reduced motion.

### 12. Netlight (Sweden)
- **URL:** https://www.netlight.com/
- **Colours:** ground `#f7f7f7`, black primary button `#000`. Named families: unicorn lilac `#a29aff`, sunny yellow `#fff400`.
- **Type:** Proxima Nova (hero 800). Video and utopia serif also load.
- **Header:** 4 items. "Contact" is a nav item.
- **Hero:** "Together, beyond what's possible." (4 words), full-fold height.
- **Proof:** founded 1999, 2.2k consultants, 360+ clients, 11 countries, 16 offices.
- **Case studies:**
  - Listing: "Stories" mixes case studies and articles, with topic and type filters.
  - Detail: client, industry and technology metadata, challenge, solution, a quote carousel, three big metrics, three related stories.
- **Footer:** legal column (Code of Conduct, Data and Privacy, Transparency Act, Whistleblowing). No offices.
- **Accessibility:** skip link. Reduced motion and reduced transparency handled. Weak visible focus.

### 13. Visma (Norway)
- **URL:** https://www.visma.com/
- **Colours:** white and creme `#faf6f1` grounds, text `#131313`. Black pill buttons, purple accent `#7f56fa`. Also prussian blue `#003253`.
- **Type:** Vismadisplay (600) and Vismatext.
- **Header:** fixed, with search.
- **Hero:** two 4-word statements, photographs. 3 text-link CTAs.
- **Proof:** "150+" companies, "2.9M" customers.
- **Case studies:** none on the group site. They live on the brand sites.
- **Footer:** not captured `[Verify]`.
- **Accessibility:** a grey `#9b9b9b` focus outline on white (weak). No reduced motion seen.

### 14. Bouvet (Norway)
- **URL:** https://www.bouvet.no/
- **Colours:** warm ground `#fcf8f3`, text `#010203`. Square outline primary buttons, deep navy `#11133c`, accent blue `#1d43c6`.
- **Type:** Inter (400, 600, 700) for display and body. Letter-spacing 0.02em.
- **Header:** fixed. 6 items plus search. Norwegian only.
- **Hero:** 6 words, one photo. No hero CTA.
- **Proof:** client names on project cards only.
- **Case studies:**
  - Home: 5 cards.
  - Listing: paginated, no filters.
  - Detail: opens with "Kort oppsummert" (in brief), then a "Verdi og effekt" (value and impact) section, client quotes and a named contact.
- **Footer:** not captured `[Verify]`.
- **Accessibility:** skip link with `accesskey`. Global 2px `#11133c` focus outline.

### 15. Twoday (Nordic)
- **URL:** https://www.twoday.com/
- **Colours:** text `#1b1b1b`. Amber `#ffbf00` primary buttons with dark text. Olive `#abb07a`.
- **Type:** Neue Haas Grotesk Text with an Inter fallback. Light-weight headlines.
- **Header:** 6 items plus a "Contact us" CTA.
- **Hero:** "We turn AI and technology into lasting value for Nordic enterprises" (11 words). No photo. A 9-logo strip sits in the hero. 2 CTAs.
- **Proof:** logos, 2,400+ experts, partner awards, partner logos.
- **Case studies:**
  - Home: 11 cards, each with client, industry and an outcome headline (for example "80% decrease in training costs").
  - Listing: 53 cards, no filters.
- **Footer:** columns mirror the nav. Trust Center and Whistleblowing links.
- **Accessibility:** skip link. The amber focus outline on white is low contrast.

### 16. Netcompany (Denmark)
- **URL:** https://www.netcompany.com/
- **Colours:** deep green `#123836`, coral `#ff6359` (also the focus ring), dark component `#141e1e`.
- **Type:** the Netcompany custom family.
- **Header:** fixed (mega-menu variant). 5 items. Language and location selectors.
- **Hero:** 6 words, text-led. 1 CTA.
- **Proof:** 8 public and private sector logos, one metric, an employee quote.
- **Case studies:**
  - Listing: filters for sector, industry and offering.
  - Detail: client quote, three big numbers, 4 related cases, a named director contact.
- **Footer:** pages column, Europe and Asia locations. "Netcompany Group A/S and/or its subsidiaries" and CVR number.
- **Accessibility:** skip link, global coral `:focus-visible`, reduced motion for the menu.

### 17. Systematic (Denmark)
- **URL:** https://systematic.com/int/
- **Colours:** text `black`. Blue buttons `#193cbe`, accent `#009BE6`, navy `#141446`.
- **Type:** Roboto.
- **Header:** 5 items. Market switcher (INT, DK, DE, NO, SE, US) with hreflang. Header hides on scroll.
- **Hero:** 8 words, video. 1 CTA.
- **Proof:** CMMI ML5. Healthcare client logos on the industry page.
- **Case studies:**
  - Listing: per-industry, paginated, no filters.
  - Detail: organisation and product metadata, many numbers, client quotes, sales contact.
- **Footer:** whistleblower and Modern Slavery Act links.
- **Accessibility:** two skip links. No `:focus-visible` rule seen.

### 18. Digia (Finland)
- **URL:** https://digia.com/
- **Colours:** red `#ff1c45`, purple `#2b0648`. Text `#000` on light, `#f3efec` on dark.
- **Type:** Manrope (200 to 800). Titles 500.
- **Header:** 6 items in Finnish. FI/EN, no SV.
- **Hero:** "Luomme älykästä liiketoimintaa" (3 words). AI-assisted imagery. 1 CTA.
- **Proof:** client names on case cards.
- **Case studies:**
  - Listing: about 151 cards with one mixed tag filter.
  - Detail: audio and video versions, an AI summary, a "Tärkeimmät hyödyt" (key benefits) section, quotes, a form.
- **Footer:** whistleblowing channel and "Tietosuoja" (privacy). No offices.
- **Accessibility:** English skip link on a Finnish page. Timestamp `#989898` is about 2.9:1.

---

## Patterns

The observations end here. The rest of this document is conclusions drawn from them.

### Palette families

| Family | Observed hex values | Sites | Role |
|---|---|---|---|
| Warm off-white grounds | `#FEFBE6`, `#fcf8f3`, `#faf6f1`, `#fbfbf6`, `#fefaf6`, `#f3f0ef` | Knowit, Bouvet, Visma, Vincit, Eficode, Tieto | Page or section ground |
| Cool light greys | `#f7f7f7`, `#f2f2f2`, `#e6e6e6`, `#f0f5f5` | Netlight, Columbia Road, Nitor, Gofore | Page ground |
| Soft blacks and inks | `#0b0b0b`, `#101820`, `#131313`, `#1b1b1b`, `#1d1d1d`, `#282828`, `#010203` | Nitor, Eficode, Visma, Twoday, Vincit, Solita, Bouvet | Body text, dark buttons |
| Deep navy and teal | `#0B0B26`, `#002A3A`, `#003e51`, `#0f3d51`, `#021e57`, `#11133c`, `#141446` | Knowit, Columbia Road, Eficode, Gofore, Tieto, Bouvet, Systematic | Text, hero bands, buttons |
| Deep green | `#074a41`, `#123836`, `#2a413a` | Futurice, Netcompany, Solita | Hero and brand fields |
| Red and coral accent | `#dc1e32`, `#f73928`, `#ff1c45`, `#ff6359` | Solita, Nitor, Digia, Netcompany | Accent, focus, small marks |
| Yellow and amber accent | `#ffd100`, `#ffbf00`, `#fff400` | Eficode, Twoday, Netlight | Button fill with dark text, highlight |
| Violet accent | `#5734e5`, `#372BC5`, `#7f56fa`, `#a29aff` | Reaktor, Knowit, Visma, Netlight | Secondary accent |

Findings from the palette families:

1. **Helios Navy `#00334C` already sits inside the Nordic deep-navy family.** Its nearest observed peers are Columbia Road `#002A3A` and Eficode `#003e51`. Gofore `#0f3d51` is close too. Navy is not a Benelux import. It is a Nordic norm.
2. **The main button is dark in most cases.** It is black or ink at Reaktor, Futurice, Netlight and Visma, and navy at Gofore, Columbia Road and Tieto. Only Eficode and Twoday use a bright fill (yellow or amber, with dark text). No site uses red for its primary button. Red appears as an accent at Solita, Nitor and Digia.
3. **Grounds are rarely pure white on the more distinctive sites.** Knowit, Bouvet, Visma and Nitor all tint the ground.
4. **One accent per site, used sparingly.** No site uses more than one saturated accent in its core UI.

### Typefaces

- **Mostly proprietary or licensed grotesques.** Proprietary or licensed: Reaktor, Solita, Nitor, Vincit, Gofore, Siili, Columbia Road, Tieto, Knowit, Netlight, Visma, Twoday, Netcompany. Free families: Futurice (Manrope), Digia (Manrope), Eficode (Source Sans 3), Bouvet (Inter), Systematic (Roboto).
- **None of the 18 uses Montserrat.** Only Bouvet uses Inter as its main face. Twoday uses Inter as a fallback.
- **Light heading weights:** Reaktor 300, Nitor and Columbia Road 400, Gofore "book", Siili and Digia 500, Futurice 400 to 600. Netlight's 800 hero is the exception.
- **Negative tracking on large type:** -0.02em to -0.035em.
- **Sentence case:** 16 of 18. Caps heroes only at Vincit and Siili. Uppercase is otherwise kept to small labels and eyebrows.
- **A serif for emphasis on a few sites:** Reaktor, Nitor, Eficode, Columbia Road, Netlight.

### Header

- **Navigation:** 3 to 8 top-level items. The median is 6.
- **Header CTA:** a separate header CTA is evidenced on 6 of 18 (Reaktor, Solita, Eficode, Columbia Road, Tieto, Twoday). Futurice and Netlight use a "Contact" nav item instead. The labels are "Let's talk", "Contact", "Contact us" and "Get in touch". Reaktor's "Let's talk" opens an inline "How can we help?" panel, a conversational way in.
- **Language switchers:**
  - Visible on Futurice (EN, FI, DE, SV), Nitor (EN, FI), Gofore (EN, FI, DE), Digia (FI, EN), plus market switchers at Tieto, Systematic and Netcompany.
  - Swedish is rare. Several Finnish companies run English-only home pages.
- **Sticky or fixed header:** evidenced on Futurice, Nitor, Visma, Bouvet and Netcompany. Gofore is explicitly static.

### Hero

- **Length:** the median is 6 words. Most heroes have 3 to 8 words. Only Knowit (14), Reaktor (12) and Twoday (11) go longer.
- **CTAs:** one is most common. Several have none (Nitor, Knowit, Bouvet).
- **Imagery splits three ways:**
  - Abstract or generative art (Futurice, Nitor, Vincit).
  - Documentary photography (Gofore, Eficode, Bouvet, Visma).
  - Text-led or video (Netcompany, Tieto, Systematic).
- **Nordic photography leans calm and natural.** Eficode's canoe and Gofore's industrial worker are examples. There is no stock handshake imagery.

### Proof

- **Logo walls:** most Finnish sites show them. The Swedish, Norwegian and Danish sites do so less.
- **Numbers that link:** Futurice is the clearest model, with four outcome metrics each linking to its case. Twoday puts the metric into the case card title.
- **Company numbers:** Netlight, Solita, Eficode, Visma and Twoday show headcount, years and countries.
- **Certifications:** rare, and stated as text. ISO 27001 appears at Gofore and Nitor, ISO/IEC 42001 at Siili, CMMI ML5 at Systematic, plus partner tiers.

### Case studies

- **Home:** a carousel or grid of 3 to 11 cards, usually high on the page.
- **Card:** image, client, headline. The metric usually sits inside the headline, not in its own field.
- **Listing filters:** industry is the common filter. Futurice adds a language filter, which is directly relevant to an EN/FI site.
- **Detail pages converge on one structure:**
  1. Client label and an outcome headline.
  2. An "in brief" or results block near the top. Examples: Solita, Nitor, Eficode, Bouvet.
  3. Challenge, solution and result.
  4. Three big metrics.
  5. Client quotes, named or by role.
  6. A named consultant contact card. 8 of the 14 detail pages checked show one: Reaktor, Futurice, Solita, Knowit, Netlight, Bouvet, Netcompany, Systematic.
  7. Related cases and a closing CTA.

### Footer

- **Offices:** usually listed. Nitor gives street addresses. Columbia Road gives per-office contacts and business IDs.
- **Legal links:** whistleblowing appears on at least 9 sites. It reads as a Nordic norm. Accessibility statements are rare (Nitor).
- **Group or family mention:** Futurice ("We are part of the Futurice family"), Columbia Road (part of Futurice), Reaktor (Reaktor Group card) and Siili (portfolio companies). This is a direct local precedent for "Part of Helios Group".

### Accessibility

- **Skip links:** 14 of 18.
- **A global, visible `:focus-visible` rule:** only Futurice, Nitor, Tieto, Netcompany and Knowit.
- **Full reduced-motion handling:** only Nitor and Gofore. Nitor also has a user toggle.
- **Common contrast faults:**
  - Pale button shapes on white: Vincit about 1.4:1, Eficode about 1.5:1.
  - Weak focus rings: Solita sand about 2.5:1, Visma grey, Twoday amber.
  - Grey meta text: Digia about 2.9:1.
- **WCAG 2.2 AA with a visible focus ring and reduced motion would put Nordic Helios ahead of most peers.**

### What reads as "Nordic"

1. Restraint: one accent, lots of space, few sections above the fold.
2. A tinted ground (warm off-white or soft grey) instead of pure white.
3. Ink or deep navy for text and for the main button, not black on bright colour.
4. A grotesque face at light weight with tight tracking, in sentence case.
5. Short, plain hero lines (about 6 words).
6. Calm documentary photography or quiet abstract art.
7. Practical footers with real offices, business IDs and whistleblowing.
8. A family or group footer, which is common and accepted locally.

---

## Implications for Nordic Helios

### The palette tension

Brand kit v0.1 rule: regional sites are a "Locale of Helios. Same logo plus a 'Nordic' descriptor", with Helios colours and a Helios Red primary button. The project brief asks for a Nordic primary layer with a Helios secondary layer. The three directions below run from "closest to brand kit" to "furthest from it". Each one says what it departs from.

The research makes this easier than expected: Helios Navy `#00334C` already reads Nordic (see Patterns). The real choices are:

- the ground colour;
- whether the main button is Helios Red or a dark ink;
- whether a Nordic field colour replaces navy.

### Proposed values

Seven hex values in this section are new. Each one is labelled **Proposed** and derived from an observed family. All other values come from brand kit v0.1.

| Proposed token value | Hex | Derived from |
|---|---|---|
| Warm paper | `#FAF8F4` | Warm off-white family: Bouvet `#fcf8f3`, Visma `#faf6f1`, Vincit `#fbfbf6` |
| Deeper paper | `#F5F3EE` | Same family, one step darker. Closer to Tieto `#f3f0ef` |
| Birch | `#F3F1EA` | Same family, warmer. Ground for direction C |
| Spruce | `#16332E` | Deep green family: Futurice `#074a41`, Netcompany `#123836`, Solita `#2a413a` |
| Muted on navy/ink | `#A9BCC6` | A light tint of Slate `#5A6B74`, for secondary text on dark |
| Muted on spruce | `#A8BDB6` | A light green-grey for secondary text on spruce |
| Strong slate | `#3E4F58` | A darker Slate, for small meta text on darker paper grounds |

### A finding that affects all three directions: focus ring and red on dark

These ratios were calculated, not estimated.

| Pair | Ratio | Result |
|---|---|---|
| Sun Amber `#F5A623` on white `#FFFFFF` | 2.02:1 | Fails 3:1 non-text |
| Sun Amber `#F5A623` on warm paper `#FAF8F4` | 1.91:1 | Fails 3:1 non-text |
| Sun Amber `#F5A623` on Helios Navy `#00334C` | 6.56:1 | Passes |
| Helios Red `#C8372A` on Helios Navy `#00334C` (button edge) | 2.55:1 | Fails 3:1 non-text |
| Helios Red `#C8372A` on Spruce `#16332E` (button edge) | 2.60:1 | Fails 3:1 non-text |
| Helios Red `#C8372A` on Ink `#0B1F2A` (button edge) | 3.24:1 | Passes 3:1 non-text |
| Sun Amber `#F5A623` next to Helios Red `#C8372A` | 2.56:1 | Fails 3:1 |

What follows from these ratios:

- **Focus ring (Proposed, extends brand kit v0.1):** the kit's "3px amber focus ring" does not meet 3:1 on light grounds. Propose a two-part ring: 2px Ink `#0B1F2A` inner plus 3px Sun Amber outer, with a 2px offset. Ink on warm paper is 15.91:1, so the ring passes on light grounds. Amber on navy is 6.56:1, so it passes on dark grounds. The amber stays visible as the Helios signature.
- **Red button on navy or spruce:** white text on red is 5.20:1, so the label is readable. The button shape, however, does not stand out from navy or spruce at 3:1.
  - Option 1: on dark fields, give the red button a 1px white or paper border.
  - Option 2 (**Proposed**, departs from the kit's "red primary everywhere"): use an inverted button, paper fill with ink text.

Raise this in the PRD as a brand kit accessibility gap.

### Direction A: Birch and navy (closest to brand kit)

The Nordic layer comes from a warm paper ground, generous space and light type. The Helios layer comes from navy fields, the Helios Red primary button, amber highlights and the sun.

- **Departs from brand kit:** only in the page ground (warm paper instead of white or Mist) and the focus ring fix.
- **Risk:** the closest of the three to Helios Benelux, if Benelux adopts the kit as written. Differentiation must then come from content, photography and the Nordic-specific offer.

| Token | Hex | Source |
|---|---|---|
| `color.surface.page` | `#FAF8F4` | Proposed (warm paper) |
| `color.surface.raised` | `#FFFFFF` | Brand kit |
| `color.surface.subtle` | `#F4F7F8` | Brand kit, Mist |
| `color.surface.deep` | `#00334C` | Brand kit, Helios Navy (hero band, footer) |
| `color.text.primary` | `#0B1F2A` | Brand kit, Ink |
| `color.text.muted` | `#5A6B74` | Brand kit, Slate |
| `color.text.onDeep` | `#FAF8F4` | Proposed (warm paper) |
| `color.text.mutedOnDeep` | `#A9BCC6` | Proposed |
| `color.action.primary` | `#C8372A` | Brand kit, Helios Red |
| `color.action.primaryText` | `#FFFFFF` | Brand kit |
| `color.link` | `#0E6E8C` | Brand kit, Signal Teal |
| `color.highlight` | `#F5A623` | Brand kit, Sun Amber (on navy only, never text on light) |
| `color.focus.inner` / `outer` | `#0B1F2A` / `#F5A623` | Proposed two-part ring |

| Text pair | Ratio | WCAG |
|---|---|---|
| Ink `#0B1F2A` on paper `#FAF8F4` | 15.91:1 | AAA |
| Ink `#0B1F2A` on white `#FFFFFF` | 16.88:1 | AAA |
| Ink `#0B1F2A` on Mist `#F4F7F8` | 15.68:1 | AAA |
| Slate `#5A6B74` on paper `#FAF8F4` | 5.22:1 | AA |
| Slate `#5A6B74` on white `#FFFFFF` | 5.54:1 | AA |
| Slate `#5A6B74` on Mist `#F4F7F8` | 5.14:1 | AA |
| Navy `#00334C` on paper `#FAF8F4` (headings) | 12.54:1 | AAA |
| Signal Teal `#0E6E8C` on paper `#FAF8F4` (links) | 5.45:1 | AA |
| Signal Teal `#0E6E8C` on white `#FFFFFF` (links) | 5.78:1 | AA |
| Helios Red `#C8372A` on paper `#FAF8F4` (small accent text) | 4.90:1 | AA |
| White `#FFFFFF` on Helios Red `#C8372A` (button) | 5.20:1 | AA |
| Paper `#FAF8F4` on Navy `#00334C` | 12.54:1 | AAA |
| White `#FFFFFF` on Navy `#00334C` | 13.30:1 | AAA |
| Muted `#A9BCC6` on Navy `#00334C` | 6.77:1 | AA |
| Sun Amber `#F5A623` on Navy `#00334C` (highlight text) | 6.56:1 | AA |
| Ink `#0B1F2A` on Sun Amber `#F5A623` (badge) | 8.33:1 | AAA |
| Sun Amber `#F5A623` on paper `#FAF8F4` | 1.91:1 | **Fail: never use** |

### Direction B: Paper and ink (Nordic monochrome)

This follows the Nordic majority pattern: an ink primary button on a deeper paper ground, the way Reaktor, Futurice, Netlight and Visma use black and Columbia Road and Gofore use navy. Helios Red is held back for the sun mark, the endorsement, small accents and the single team-builder conversion button. Navy is used for the footer and the "Part of Helios Group" band.

- **Departs from brand kit:** the kit's "Primary button: Helios Red, one per screen". Here, general primary actions are ink, and red is kept for the one main conversion (team-builder start).
- **Why:** none of the 18 Nordic peers uses red for primary buttons. A sparing red reads more Nordic and still keeps the Helios signal.
- **Risk:** two button styles (ink and red) need clear rules, or the hierarchy blurs.

| Token | Hex | Source |
|---|---|---|
| `color.surface.page` | `#F5F3EE` | Proposed (deeper paper) |
| `color.surface.raised` | `#FFFFFF` | Brand kit |
| `color.surface.deep` | `#0B1F2A` | Brand kit, Ink (hero band) |
| `color.surface.group` | `#00334C` | Brand kit, Helios Navy (footer, group band) |
| `color.text.primary` | `#0B1F2A` | Brand kit, Ink |
| `color.text.muted` | `#5A6B74` | Brand kit, Slate (body size and up) |
| `color.text.meta` | `#3E4F58` | Proposed (small meta text) |
| `color.text.onDeep` | `#F5F3EE` | Proposed |
| `color.text.mutedOnDeep` | `#A9BCC6` | Proposed |
| `color.action.primary` | `#0B1F2A` | Brand kit, Ink (Proposed role) |
| `color.action.primaryText` | `#FFFFFF` | Brand kit |
| `color.action.convert` | `#C8372A` | Brand kit, Helios Red (team-builder only) |
| `color.link` | `#0E6E8C` | Brand kit, Signal Teal |
| `color.highlight` | `#F5A623` | Brand kit, Sun Amber (on ink or navy only) |
| `color.focus.inner` / `outer` | `#0B1F2A` / `#F5A623` | Proposed two-part ring |

| Text pair | Ratio | WCAG |
|---|---|---|
| Ink `#0B1F2A` on paper `#F5F3EE` | 15.22:1 | AAA |
| Ink `#0B1F2A` on white `#FFFFFF` | 16.88:1 | AAA |
| Slate `#5A6B74` on paper `#F5F3EE` | 4.99:1 | AA |
| Strong slate `#3E4F58` on paper `#F5F3EE` | 7.68:1 | AAA |
| White `#FFFFFF` on Ink `#0B1F2A` (button) | 16.88:1 | AAA |
| Paper `#F5F3EE` on Ink `#0B1F2A` | 15.22:1 | AAA |
| Muted `#A9BCC6` on Ink `#0B1F2A` | 8.60:1 | AAA |
| Helios Red `#C8372A` on paper `#F5F3EE` (accent text) | 4.69:1 | AA |
| White `#FFFFFF` on Helios Red `#C8372A` (convert button) | 5.20:1 | AA |
| Signal Teal `#0E6E8C` on paper `#F5F3EE` (links) | 5.22:1 | AA |
| White `#FFFFFF` on Navy `#00334C` (footer) | 13.30:1 | AAA |
| Sun Amber `#F5A623` on Ink `#0B1F2A` | 8.33:1 | AAA |
| Sun Amber `#F5A623` on Navy `#00334C` | 6.56:1 | AA |
| Sun Amber `#F5A623` on paper `#F5F3EE` | 1.82:1 | **Fail: never use** |

Slate at 4.99:1 on this ground passes AA, but with little margin. Use strong slate `#3E4F58` for text below 16px.

### Direction C: Spruce and sun (furthest from brand kit)

A deep spruce field replaces navy as the hero and band colour, on a warm birch ground. The Helios layer is the red conversion button, the amber sun as a glow on spruce, and navy in the "Part of Helios Group" footer only.

- **Departs from brand kit:** the regional "locale of Helios" rule, because navy is no longer the dominant dark.
- **Why:** this gives the clearest separation from Helios Benelux. Deep green is a recognised Nordic family in the research (Futurice, Netcompany, Solita).
- **Risks:**
  - Visually close to Futurice (`#074a41`) and Netcompany (`#123836`).
  - Weakens group recognition.
  - The red button needs a border on spruce: the red-to-spruce edge is only 2.60:1.

| Token | Hex | Source |
|---|---|---|
| `color.surface.page` | `#F3F1EA` | Proposed (birch) |
| `color.surface.raised` | `#FFFFFF` | Brand kit |
| `color.surface.deep` | `#16332E` | Proposed (spruce) |
| `color.surface.group` | `#00334C` | Brand kit, Helios Navy (group footer only) |
| `color.text.primary` | `#0B1F2A` | Brand kit, Ink |
| `color.text.muted` | `#5A6B74` | Brand kit, Slate (body size and up) |
| `color.text.meta` | `#3E4F58` | Proposed |
| `color.text.onDeep` | `#F3F1EA` | Proposed |
| `color.text.mutedOnDeep` | `#A8BDB6` | Proposed |
| `color.action.primary` | `#C8372A` | Brand kit, Helios Red (paper border on spruce) |
| `color.action.primaryText` | `#FFFFFF` | Brand kit |
| `color.link` | `#0E6E8C` | Brand kit, Signal Teal |
| `color.highlight` | `#F5A623` | Brand kit, Sun Amber (on spruce or navy only) |
| `color.focus.inner` / `outer` | `#0B1F2A` / `#F5A623` | Proposed two-part ring |

| Text pair | Ratio | WCAG |
|---|---|---|
| Ink `#0B1F2A` on birch `#F3F1EA` | 14.94:1 | AAA |
| Slate `#5A6B74` on birch `#F3F1EA` | 4.90:1 | AA |
| Strong slate `#3E4F58` on birch `#F3F1EA` | 7.54:1 | AAA |
| Spruce `#16332E` on birch `#F3F1EA` (headings) | 12.01:1 | AAA |
| Navy `#00334C` on birch `#F3F1EA` | 11.77:1 | AAA |
| White `#FFFFFF` on spruce `#16332E` | 13.57:1 | AAA |
| Birch `#F3F1EA` on spruce `#16332E` | 12.01:1 | AAA |
| Muted `#A8BDB6` on spruce `#16332E` | 6.86:1 | AA |
| Sun Amber `#F5A623` on spruce `#16332E` | 6.69:1 | AA |
| White `#FFFFFF` on Helios Red `#C8372A` (button) | 5.20:1 | AA |
| Helios Red `#C8372A` on birch `#F3F1EA` (accent text) | 4.60:1 | AA |
| Signal Teal `#0E6E8C` on birch `#F3F1EA` (links) | 5.12:1 | AA |
| White `#FFFFFF` on Navy `#00334C` (group footer) | 13.30:1 | AAA |
| Helios Red `#C8372A` on spruce `#16332E` | 2.60:1 | **Fail: never as text** |
| Sun Amber `#F5A623` on birch `#F3F1EA` | 1.79:1 | **Fail: never use** |

### Comparing the three

| | A. Birch and navy | B. Paper and ink | C. Spruce and sun |
|---|---|---|---|
| Distance from brand kit | Smallest | Medium (button role) | Largest (dark field) |
| Reads as Nordic | Good | Strongest match to peers | Strong, but close to Futurice |
| Group recognition | Strongest | Strong (red, sun, navy footer) | Weakest |
| Distance from Helios Benelux | Smallest | Medium | Largest |
| Accessibility risk | Low | Low (two button rules) | Medium (red on spruce) |

Research view: Direction B best matches what the research shows while keeping every Helios colour. This is input for the PRD, not a decision. Conflict 2 in CLAUDE.md, how Nordic the palette should be, stays open for the PRD.

---

## Typography options

What the research shows:

- None of the 18 sites uses Montserrat.
- Nordic peers set large type in grotesques at light weights (300 to 500) with negative tracking, in sentence case.
- Brand kit v0.1 sets Montserrat 800 for H1 and Montserrat 600 to 800 for headings. It also requires sentence case, which matches the Nordic norm.
- Montserrat is a wide geometric face. At 800 it reads louder than any Nordic peer.

| Option | What it is | For | Against |
|---|---|---|---|
| **1. Keep Montserrat + Inter, adjust weights** (Proposed, extends brand kit) | Montserrat 500 to 600 for display, with -0.02em tracking on H1 and H2. Inter 400 and 600 for body and UI. Montserrat 800 only for the wordmark and short eyebrow numbers. | Keeps the group stack and the shared design system. No new font cost. The inspiration board already advised "Montserrat at lighter weights with more space". | Departs from the kit's "Montserrat 800" H1 spec. Montserrat stays wider and rounder than Nordic grotesques. |
| **2. Inter only, Montserrat in the logo** (Proposed, departs from brand kit) | Inter (or Inter Display where available `[Verify]`) at 500 to 600 for headings, Inter for body. Montserrat kept only in the logo lockup. | The closest match to the Nordic pattern, with Bouvet as a direct precedent. One family means fewer font files, which helps the LCP target of 2.5 s or less. | Weakens the shared group type signal on headings. Needs a group-level decision, because the kit names Montserrat as the display face. |
| **3. Inter + a different display face** | For example, Manrope (observed at Futurice and Digia) or another free grotesque. | A distinct Nordic voice. | Breaks the group pair. Manrope would echo Futurice and Digia directly. Not recommended. |

Notes that apply to every option:

- **Finnish characters:** both Montserrat and Inter cover Latin-1, so ä, ö and å are supported. Long Finnish compound words need `hyphens: auto` with `lang="fi"`, and headings need room to wrap. Test real Finnish headlines before fixing sizes.
- **Hosting:** self-host both families (both are open-licence). Subset them to Latin and Latin Extended. Preload only the display weight used above the fold.
- **Research view:** Option 1 is the lowest-risk start. Option 2 is the fallback if Montserrat at 500 to 600 still reads too geometric in wireframes. Either way, the PRD should raise this as a departure from brand kit v0.1.

---

## Other implications for the PRD

These are research inputs. They are not decisions.

- **Header:**
  - 5 or 6 items, logo left, sticky.
  - One CTA ("Build your team" or similar, wording `[Verify]` with copy) that can open the team-builder inline, following Reaktor's "How can we help?" panel.
  - An EN/FI switcher, visible in the header.
- **Hero:** about 6 words, one CTA, calm documentary photography of real Helios people, or the sun as a soft glow.
- **Proof:** a Futurice-style row of 3 or 4 outcome numbers, each linking to its reference card. Only numbers from the group facts sheet; otherwise `[Verify]`.
- **Reference cards:** client, industry, an outcome line and a link to the canonical story on heliossolutions.co. Add a language marker where a Finnish derivative exists, following Futurice's language filter.
- **Case detail (on the canonical site):** the converged structure above: in brief, challenge, solution, result, three metrics, quote, named contact.
- **Footer:**
  - Offices `[Verify]`, business ID, privacy, cookies, terms, accessibility statement and a whistleblowing link (if the group has a channel `[Verify]`).
  - A "Part of Helios Group" block, which has local precedent at Futurice, Columbia Road and Reaktor.
- **Accessibility:** follow Nitor:
  - a skip link;
  - a global `:focus-visible` two-part ring;
  - global `prefers-reduced-motion`;
  - an accessibility statement.

## Open points for the PRD

1. **Brand name:** "Nordic Helios" (delivery plan, architecture, domain) versus "Helios Nordic" (brand kit v0.1). Unresolved.
2. **Palette:** directions A, B and C above. Each departs from the brand kit "locale of Helios" rule by a different amount.
3. **Focus ring:** the brand kit's amber-only ring fails 3:1 on light grounds. The two-part ring is proposed.
4. **Red button on dark fields:** fails 3:1 as a shape on navy and spruce. Needs a border or an inverted variant.
5. **Display weight:** Montserrat 800 (kit) versus 500 to 600 (research).
6. **Positioning against Helios Benelux:** direction A gives the least visual separation. The Nordic offer must carry the difference.
7. **Office details:** not confirmed. `[Verify]`.

---

## Sources

All checked on 16 December 2026. CSS file paths for each hex value are listed in the raw files.

**Run A, Finland**
- Reaktor: https://www.reaktor.com/ , https://www.reaktor.com/work , https://www.reaktor.com/work/abb
- Futurice: https://www.futurice.com/ , https://www.futurice.com/case-studies , https://www.futurice.com/case-studies/bosch-pro360-data-driven-business
- Solita: https://www.solita.fi/ , https://www.solita.fi/work/ , https://www.solita.fi/work/breaking-new-ground-in-software-development-with-ai-powered-collaboration/
- Nitor: https://nitor.com/en , https://nitor.com/en/success-stories , https://nitor.com/en/success-stories/building-long-term-accessibility-competence-at-elisa
- Vincit: https://www.vincit.com/ , https://www.vincit.com/our-work , https://www.vincit.com/our-work/telinekataja
- Gofore: https://gofore.com/en/ (https://gofore.com/en/references/ returned 404)
- Siili: https://www.siili.com/ , https://www.siili.com/cases
- Eficode: https://www.eficode.com/ , https://www.eficode.com/client-stories , https://www.eficode.com/client-stories/daimler-trucks-devops-toolchain
- Columbia Road: https://www.columbiaroad.com/ , https://www.columbiaroad.com/work , https://www.columbiaroad.com/work/vr
- Tieto: https://www.tieto.com/en/ (redirect from https://www.tietoevry.com/)

**Run B, wider Nordic**
- Knowit: https://www.knowit.eu/ , https://www.knowit.eu/cases , https://www.knowit.eu/cases/arla-ai-translation/
- Netlight: https://www.netlight.com/ , https://www.netlight.com/stories , https://www.netlight.com/stories/spotify-2026-wrapped
- Visma: https://www.visma.com/ , https://www.visma.com/brands
- Bouvet: https://www.bouvet.no/ , https://www.bouvet.no/prosjekter , https://www.bouvet.no/prosjekter/moderniserer-forretningskritisk-system-med-ai
- Twoday: https://www.twoday.com/ , https://www.twoday.com/cases , https://www.twoday.com/cases/vy
- Netcompany: https://www.netcompany.com/ , https://www.netcompany.com/cases , https://netcompany.com/water-pollution-spreads-fast-we-built-a-system-that-moves-faster/
- Systematic: https://systematic.com/int/ , https://systematic.com/int/industries/healthcare/news/cases/ , https://systematic.com/int/industries/healthcare/news/cases/umc-utrecht-medical-equipment-tracking/
- Digia: https://digia.com/ , https://digia.com/asiakkaamme , https://digia.com/asiakkaamme/case-apetit
- Crayon (dropped, now SoftwareOne): https://www.crayon.com/
- Implement Consulting Group (checked and dropped): https://implementconsultinggroup.com/

**Award and search sources (no usable winners)**
- https://framna.com/insights/danish-digital-awards-2026
- https://oresundstartups.com/danish-e-commerce-excellence-celebrated-omhu-cph-wins-big-at-e-handelsprisen-2026/
- https://techbehemoths.com/awards-2026/web-design/sweden

**Tools used to read page source**
- W3C Nu HTML Checker source view: https://validator.w3.org/nu/
- Microlink API: https://api.microlink.io/

**Internal sources**
- `docs/reference/helios-inspiration-board.html` (checked 11 December 2026)
- `docs/reference/Helios brand kit v0.1.html`
- `CLAUDE.md`
