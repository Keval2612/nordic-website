# Raw research, Run A: Finnish technology and consultancy websites

Date checked: 16 December 2026 (all sites below).
Researcher: subagent, Run A.
Purpose: raw design evidence for the Nordic Helios revamp. Observation only, except for the final "Observed patterns" section.

## Method

- Page content: fetched each home page, one case listing page and one case detail page where possible.
- CSS: the page fetcher strips `<head>`, so stylesheet URLs were found in two ways:
  - Microlink API (`api.microlink.io`, `link[rel=stylesheet]` and `link[rel=preload]` selectors) for Reaktor, Futurice, Solita, Nitor, Vincit.
  - W3C Nu HTML Checker source view (`validator.w3.org/nu/?doc=...&showsource=yes`) for Eficode, Columbia Road, Siili, Gofore, Tieto.
- The linked CSS files were then fetched directly. Each hex below names the file and the selector or variable it came from.
- "Confirmed" means the hex value was read from CSS (file or inline `<style>`). Anything else is `[Verify]`.
- Sticky header is only marked "yes" where `position: sticky` or `position: fixed` was found on a header selector.
- Limits: long CSS files were read in parts (first 100,000 characters, sometimes a second part). A rule marked "not found" may exist in an unread part or in another file.

## Site list and replacements

| # | Site | Status |
|---|---|---|
| 1 | Reaktor | Covered |
| 2 | Futurice | Covered |
| 3 | Solita | Covered |
| 4 | Nitor | Covered |
| 5 | Vincit | Covered |
| 6 | Gofore | Covered (no case listing or detail page found) |
| 7 | Siili | Covered (listing only, no detail page fetched) |
| 8 | Eficode | Covered |
| 9 | Columbia Road | Covered |
| 10 | Tietoevry | `tietoevry.com` 301-redirects to `tieto.com/en/`. The company now trades as **Tieto**. Still Finnish B2B IT, so kept, not replaced. Lighter coverage (home page and CSS only). |

No site was replaced. Nortal (named in the inspiration board) was not part of Run A and was not checked.

## Inspiration board check (board dated 11 Dec 2026)

| Board value | What the CSS says | Source |
|---|---|---|
| Futurice ground `#0c5a45` | **Incorrect.** Home hero background is `var(--color-spruce)` = `#074a41`. Brand green `--color-green` is `#009f77`. | `futurice.com/_next/static/immutable/chunks/2mnc-pgvp32lx.css` (`:root`), `.../0qhwfj4zt1iht.css` (`.yabw5a_hero__home_page{background:var(--color-spruce)}`) |
| Reaktor `#000000` | **Confirmed for buttons and dark sections.** `.c-btn` background `#000`, `.h-scheme-light__bg` background `#000`. Default content scheme is black text on white (`.h-scheme-dark__bg{background:#fff}`). | `reaktor.com/hubfs/hub_generated/template_assets/1/196825663540/1797371502529/template_main.min.css` |

---

## 1. Reaktor

- URL: https://www.reaktor.com/ (checked 16 Dec 2026)
- Country: Finland (HQ Helsinki). Offices also in New York, Lisbon, Amsterdam, Tokyo.
- Sells: digital product design, software and AI consultancy, plus defence, aerospace and training lines.

### Colours
Source file for all: `template_main.min.css` (HubSpot theme, path above).
| Role | Value | Source |
|---|---|---|
| Background | `#fff` | `.h-scheme-dark__bg{background:#fff}` |
| Text | `#000` | `.h-scheme-dark` headings and paragraphs `color:#000` |
| Primary button | `#000` fill, `#fff` text, 1px `#000` border, radius `3.75rem` (pill) | `.c-btn` |
| Accent | `#5734e5` (violet) | `.c-btn.yellow{background-color:#5734e5}`. Note: the class is named "yellow" but the value is violet. |
| Other | Focus outline `#005eca`; text-button hover `#1eabd9`; inverse section `#000` | `.c-btn:focus-visible`, `.c-btn.text:hover`, `.h-scheme-light__bg` |

No CSS custom properties are used in this file.

### Fonts
- Display: **Larken Thin** (serif), weight 300 in use, @font-face weight 100. h1 `clamp(36px,4vw,76.8px)`, letter-spacing `-.02em`.
- Body: **Scto Grotesk A Light** (300). Sub-heads and badges: **Scto Grotesk A Medium** (500).
- No text-transform on h1/h2. Sentence case headlines on the page.
- Self-hosted (@font-face). No Google or Adobe Fonts link seen.

### Header
- Logo left (wordmark "Reaktor").
- Nav: 8 items (Industries, Services, AI, Our work, Insights, Careers, Inside Reaktor, Reaktor Group). Industries has a 10-item dropdown.
- CTA: "Let's talk". Opens a contact panel ("How can we help? Leave us a message...").
- Language switcher: none seen `[Verify]`.
- Sticky: no position rule on header in main CSS `[Verify]`.

### Hero
- Headline: "We're a global technology company that designs and builds category-defining digital solutions." 12 words.
- Imagery: `[Verify]`.
- CTAs: header "Let's talk" only seen. Hero CTA count `[Verify]`.

### Proof
- Logo grid: 32 logos (e.g. UN, Supercell, Netflix, Nokia, Airbus, ESA, Finnair, adidas, HBO, Kesko).
- No numbers, no quotes on home. No certifications.

### Case studies
- Home: slideshow of 8 cards labelled "CASE STUDY" (client name plus one-line outcome, e.g. ABB "Increased sales productivity with AI"), then "See all cases".
- Listing: https://www.reaktor.com/work . Heading "Our work". Sections: Selected cases (3), Highlights (4, with image), All cases (58, name plus one line). Filters: All, Aero, Gaming, Health, Industrial, Public, Retail, Other. No metrics on cards.
- Detail: https://www.reaktor.com/work/abb . Order: hero (client name as H1, subtitle, image), summary, project highlights, narrative sections ("The discovery", "Magic happens between AI and human", "User feedback and future roadmap", "Next steps"), "Our contributions" list, ratings out of 5 (e.g. sales productivity 4.5), award jury quote, named contact (VP, Reaktor Industrial), CTA "Let's build your next innovation", related cases, final "Let's talk".

### Footer
- Sitemap column, Industries column, Offices (New York, Lisbon, Amsterdam, Helsinki, Turku, Tampere, Tokyo, Seinäjoki), other sites and social.
- Legal: Privacy policy, Responsible disclosure statement, cookie preferences.
- Group mention: yes. Links to Reaktor Group and Reaktor Ecosystem, plus an "About Reaktor Group" card.

### Accessibility signals
- Skip link: yes. `.skip-to-main-content-link` off-screen, centred on `:focus`. Visible on page as "Skip to main content".
- Focus: `:focus-visible` on buttons and switches (2px outline, `#005eca` or `#000`, 4px offset). No global focus-visible rule.
- Reduced motion: only `@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}`. No `reduce` rules. Carousels use Flickity.
- Contrast: black on white and white on black. No concern seen.

---

## 2. Futurice

- URL: https://www.futurice.com/ (checked 16 Dec 2026)
- Country: Finland. Offices in Germany, Sweden, UK, USA, Poland, Portugal.
- Sells: digital transformation consultancy (strategy, design, software, data and AI).

### Colours
Variables in `futurice.com/_next/static/immutable/chunks/2mnc-pgvp32lx.css` (`:root`). Component rules in `.../0qhwfj4zt1iht.css`.
| Role | Value | Source |
|---|---|---|
| Background | `#fff` | `#__next{background-color:var(--color-white)}`, `--color-white:#fff` |
| Home hero ground | `#074a41` | `.yabw5a_hero__home_page{background:var(--color-spruce)}`, `--color-spruce:#074a41` |
| Text | `#000` | `html,body{color:var(--color-black)}`, `--color-black:#000` |
| Primary button | `#000` fill, white text | `.OJPZRa_button__dark{background-color:var(--color-black)}`, radius `var(--border-radius-sm)` (value `[Verify]`) |
| Accent | `[Verify]` which one is the accent in use | Palette: `--color-green:#009f77`, `--color-cream:#e1dcd7`, `--color-stone:#c4b8ab`, `--color-orange:#ff8064`, `--color-rose:#ffbab6`, `--color-pitch-black:#0f0f0f` (dark mode ground), `--color-focus:#6360ff` |

### Fonts
- Single family: **Manrope** variable (`font-weight:100 1000`), self-hosted `/fonts/Manrope-Variable.woff2`. Fallback Arial, Helvetica.
- Heading weights 400 to 600 via `--font-weight-*`. No text-transform on headings. Uppercase only on `.overline` labels.
- Sentence case headlines.

### Header
- Logo left.
- Nav: 7 items (Services, Case studies, About, Careers, Industries, Insights, Contact).
- CTA: "Contact" is a nav item. Hero CTA "Contact us".
- Language: English, Suomi, Deutsch, Svenska.
- Sticky: yes, `.nrpHoW_header{position:fixed;top:0}` (absolute when viewport height under 500px).

### Hero
- Headline: "Digital transformation with measurable outcomes". 5 words.
- Subtext: "We talk business, write code, and shift behavior. We architect the future by challenging the convention."
- Imagery: abstract geometric graphic (pink shapes on green, thin white curves). Animated reveal (`hero__image_animation`).
- CTAs: 1 ("Contact us").

### Proof
- 16 client logos (e.g. Fortum, Kesko, BMW, KONE, Zalando, VR Group, City of Helsinki, SAS, Supercell, Bosch).
- 4 headline metrics, each linked to a case: "1.5M+" (K-Ruoka), "-60%" (VR Group), "4.9/5" (FC Bayern Basketball), "-20%" (EnBW).
- 3 named testimonials (Bosch, SAS EuroBonus, Sanoma Media Finland).
- No certifications.

### Case studies
- Home: 6 cards (image, client name, one-line summary), then "View all case studies".
- Listing: https://www.futurice.com/case-studies . Heading "Making a difference for 25 years (and counting)". 36 cards (6 featured, 30 filterable). Filters: Industry (12 options) and Language (English, Finnish, German, Swedish), "Clear all filters". Some cards carry a metric in the summary.
- Detail: https://www.futurice.com/case-studies/bosch-pro360-data-driven-business . Order: hero (headline with client, summary, product photo), "Technologies used", "The challenge", "Highlights" (bulleted outcomes, e.g. implementation times "up to over 30 %" shorter), "What we did", client quote with name and title, "Why it matters", "About Bosch", named Futurice contact card, "Related services", "Get in touch".

### Footer
- Columns: Sitemap, Contact, Follow us, Family companies.
- Offices by country: Finland, Germany, Sweden, UK, USA, Poland, Portugal.
- Legal: Privacy Policy, Impressum.
- Group mention: yes. "We are part of the Futurice family", listing Columbia Road, Fram Partners, Meltlake, Qlarify, Recordly, Thriv.

### Accessibility signals
- Skip link: yes. `.nrpHoW_header__skip_link`, black on white, shown on `:focus-visible`.
- Focus: global `:focus-visible` outline in `--color-focus` `#6360ff`.
- Reduced motion: yes, limited (`.smooth-scroll`, hero image animation).
- Contrast: white text on `#074a41` is high. No concern seen.

---

## 3. Solita

- URL: https://www.solita.fi/ (checked 16 Dec 2026)
- Country: Finland. Locations in Sweden, Denmark, Germany, Belgium, Poland, UK, Switzerland.
- Sells: data, AI and digital services consultancy. Page states founded 1996, 2200+ experts, 8 countries.

### Colours
Source: `solita.fi/wp-content/themes/solitafresh/css/tailwind.css?ver=1797405437` (variables on `html`).
| Role | Value | Source |
|---|---|---|
| Background | `#fff` | `--color-base-bg:var(--color-brand-white)`, `--color-brand-white:#fff` |
| Text | `#282828` | `--color-base-text:var(--color-brand-black)`, `--color-brand-black:#282828` |
| Primary button | Border `#282828`, white text, fill drawn by a `:before` gradient in `--color-component-border` (`#282828`). Rendered fill state `[Verify]`. | `.tw-button-primary` |
| Accent | `#dc1e32` | `--color-brand-red:#dc1e32` (where it is used on the page `[Verify]`) |
| Other | `--color-brand-grey:#e1e2e3`. Secondary set: pink `#eb5f8c`, orange `#eb8755`, green `#78aa69`, turquoise `#5fb4b4`, blue `#4664a0`, purple `#914187`, sand `#be9f87`, air `#8da4ba`, earth `#a76841`, forest `#2a413a`. Dark theme swaps to `#282828` ground. | same file |

### Fonts
- Display: **Sharp Sans Display No1** (700, 800), `.font-heading`.
- Body: **Sharp Sans** (500, 600, 700, italics), `.font-body`.
- Self-hosted woff2. Tailwind utility build.
- Case: sentence case headline on home.

### Header
- Logo left.
- Nav: Front page, Work, Services, Industries, Insights, About, Join us, Search, plus "Contact us" CTA (8 links plus search).
- Header background transparent (`--color-header-bg:hsla(0,0%,100%,0)`), glass-style buttons (`--color-button-glass-bg`).
- Language: no switcher on the home page. Only a "See news in English" link. Finnish/English handling `[Verify]`.
- Sticky: `.sticky{position:sticky}` utility exists. Applied to header `[Verify]`.

### Hero
- Headline: "In the era of AI, what should your ______ look like?" with a rotating word (way of working, decision-making processes, workflows, products). 10 words with the slot.
- Subtext: "A big change calls for a thoughtful partner. We are your guide on the AI journey."
- Imagery: `[Verify]`.
- CTAs: 2 ("Let's talk", "See our services").

### Proof
- Numbers: "30 years in critical systems. 500+ AI projects." Founded 1996, 2200+ experts, 8 countries.
- Partner logo marquee: AWS, Microsoft, Databricks, dbt, Nvidia, Google Cloud, Snowflake.
- No client logo wall named in text. No testimonials on home.
- "Sound familiar?" block: three pain-point links.

### Case studies
- Home: "How we've done it", 7 cards (ISS, Outokumpu, KONE, NATO, Fimea, Kela, YIT). Headline, optional metric ("100 x", "70 %"), "Learn how".
- Listing: https://www.solita.fi/work/ . Filters: 12 industries (All, Defence and security, Energy, Finance, Health, Industrial, Mobility, Public sector, Retail, Services, Telco & Media, Urban). Cards: image and headline with client in it. "Load more case stories".
- Detail: https://www.solita.fi/work/breaking-new-ground-in-software-development-with-ai-powered-collaboration/ . Order: client label "ISS", headline, image, summary; "Results" (4 bulleted metrics) placed first; narrative sections with client quotes (CIO, ISS Palvelut); video; "Want to hear more? – Contact us!" with named contact card; related cases "Take a Deep Dive"; newsletter.

### Footer
- Columns: Our locations, Get in touch, Partners ("Friends of Solita"), Media ("Newsroom"), Follow us.
- Offices listed by country.
- Legal: Privacy policy, Cookie settings.
- Group mention: none.

### Accessibility signals
- Skip link: yes in CSS (`a.skip-to-content`, shown on `:focus`).
- Focus: `:focus` (not `:focus-visible`), 4px solid outline, offset 4px, colour `--color-focus-outline` = sand `#be9f87`.
- Contrast concern: sand `#be9f87` on white is about 2.5:1 (calculated from the hex). This is below the 3:1 non-text contrast guide for focus indicators.
- Reduced motion: yes (logo marquee stops wrapping under `reduce`).

---

## 4. Nitor

- URL: https://nitor.com/en (checked 16 Dec 2026)
- Country: Finland (Helsinki and Tampere offices).
- Sells: digital engineering consultancy (strategy, design, build, run, AI).

### Colours
Source: `nitor.com/_next/static/immutable/chunks/343mz9rpk712j.css` (`@layer brand :root`).
| Role | Value | Source |
|---|---|---|
| Background | `#e6e6e6` (light grey) | `body{background-color:var(--color-nitor-grey)}`, `--color-nitor-grey:#e6e6e6` |
| Text | `#0b0b0b` | `body{color:var(--color-nitor-black)}` |
| Primary button | `[Verify]` | No button fill rule found in the two files read |
| Accent | `#f73928` (Nitor red) | `--color-nitor-red:#f73928`, also the focus outline colour |
| Other | Greys `#fff`, `#f5f5f5`, `#b5b5b5`, `#868686`, `#5a5a5a`, `#323232`; red ramp `#fff2e5`, `#fdd3b1`, `#fba070`, `#fa784e`, `#a6231e`, `#801313`; warning `#fec001`, error `#bc262b`; radius-sm `4px` | same file |

### Fonts
- Sans: **Roobert** (300, 400, 500, 700 plus italics) via `--font-sans`. Preloaded Regular and Medium.
- Mono: **Roobert Mono** (400, 600). Also **Fira Code**.
- Serif: **Reckless Neue** (400, 700, italics) loaded. Where used `[Verify]`.
- Headings use tightest letter-spacing token (`.heading-1{letter-spacing:var(--letter-spacing-tightest)}`) in `.../1_c1qm1vybgxp.css`. Base heading weight 400.
- Sentence case.

### Header
- Logo left.
- Nav: 5 items (Success stories, Services, Careers, Articles, Company).
- CTA: none in the header text. "Get in touch" near page end.
- Language: en, fi.
- Sticky: yes. `.zCemKG_header{position:sticky;top:0}` and mobile header sticky.

### Hero
- Headline: "Engineering digital success". 3 words.
- Subtext: "Hello friend. Let's get together and turn your ambition into lasting, high‑impact digital solutions for the AI era."
- Imagery: decorative "glow lines" image and a looping background video.
- CTAs: 0 in hero.

### Proof
- Client logos (18) in "Highlighted success stories": SOK, Kesko, OP, Elisa, DNA, Supercell, Marimekko, Posti, Finnair, Yle, Wolt, Wärtsilä and others.
- Partner badges: Claude Certified Services Partner, AWS Advanced Tier, Microsoft Solutions Partner, Google Cloud, Vercel, Contentful, Shopify, BigCommerce, Klaviyo.
- Certification: ISO 27001 (news headline).
- No metrics, no testimonials on home.

### Case studies
- Home: one featured story (ABC-mobiili agentic AI) plus cards with category tags (Elisa, OP Financial Group, Supercell, SOK).
- Listing: https://nitor.com/en/success-stories . Heading "Turning good stories great". Filters by discipline: All, Agile, AI, Business, Design, Strategy, Technology. 10 cards then "Show more". Cards: tags and headline.
- Detail: https://nitor.com/en/success-stories/building-long-term-accessibility-competence-at-elisa . Order: headline; "In brief" (Challenge, Results, Benefits); key figures (2.8 M customers, 10 channels, 14 months); narrative sections; four quotes (client Design Director, client VP, Nitor designer); CTA "Let's get together and engineer tomorrow's success" with "Get in touch".

### Footer
- Nav columns mirror header.
- Offices with street addresses: Helsinki (Aleksanterinkatu 46 A), Tampere (Hämeenkatu 15 A 10).
- Legal: Privacy notice, Accessibility statement.
- User control: a "Reduced motion" toggle.
- Group mention: none.

### Accessibility signals
- Skip link: yes (`.WeuPRG_skipLink`, on `:focus-visible`).
- Focus: global `:focus-visible{outline:2px solid var(--color-nitor-red);outline-offset:4px}`.
- Reduced motion: yes, global (`*` transitions and animations to .01ms), plus a visible toggle in the footer.
- Accessibility statement linked in footer.
- Contrast: red `#f73928` on grey `#e6e6e6` is about 3.0:1 (calculated). Fine for a focus ring, too low for body text.

---

## 5. Vincit

- URL: https://www.vincit.com/ (checked 16 Dec 2026)
- Country: Finland (listed company). Offices in California, Sweden, Poland.
- Sells: enterprise platforms (SAP, commerce, data), AI and digital product development.

### Colours
Sources: `vincit.com/hubfs/hub_generated/template_assets/1/128019751586/1793346295346/template_theme-overrides.min.css` (overrides) and `.../128019751575/1793346290128/template_main.min.css`.
| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` page ground. Header and footer `#fbfbf6`. | `.header`, `.footer` background-color in theme-overrides |
| Text | `#1d1d1d` | `body{color:#1d1d1d}` |
| Primary button | `#ffcaff` (pink) fill, `#1d1d1d` text, radius `53px` | `.button,.hs-button,button` |
| Accent | Link `#0270e0`, hover `#0048b8` | `a{color:#0270e0}` |
| Other | Button hover border `#1a334e`; form submit `#1d1d1d` with white text | theme-overrides |

### Fonts
- Custom family: **Studio Feixen Vincit** (Regular), **Studio Feixen Vincit Bold**, **Studio Feixen Vincit Display**. Self-hosted.
- Base heading weight 400. h1 class 48px (28px mobile).
- Case: hero classes `.hero_1`, `.hero_2` use `text-transform: uppercase`. Hero text is in caps.

### Header
- Logo left.
- Nav: 6 items (Our work, Services, Industries, Careers, Insights, About us), with dropdowns.
- CTA: contact opens a modal (`module_Contact_Modal.min.css`). Label `[Verify]`.
- Language: `[Verify]`.
- Sticky: `.header` has `top:0` but no position rule in main CSS `[Verify]`.

### Hero
- Headline: "DO YOU EXPECT EXTRAORDINARY BUSINESS RESULTS?" then "We Do." 6 plus 2 words. All caps.
- Imagery: page loads three.js and noisejs, and a "video-background-2-columns" module. Likely generative or video background `[Verify]`.
- CTAs: `[Verify]`.

### Proof
- 16 client logos (e.g. Outokumpu, SSAB, Ruukki, Valio, Finnlines, Ahlstrom, Verkkokauppa.com).
- Number: "15 years of experience" (as shown).
- No testimonials. "ISO certificates" link in footer (not named).

### Case studies
- Home: 6 cards (image, client, headline, "Read more"). Mostly US consumer clients on the home page.
- Listing: https://www.vincit.com/our-work . Heading "Do you want solutions that cut through the hype and focus on results?" / "We Do." Filter by industry (10 options). About 123 cards, "Load more cases". Some headlines carry a metric (e.g. "New app boosts sales by 25%").
- Detail: https://www.vincit.com/our-work/telinekataja . Order: headline, client, photo of people; tags ("Data & Analytics", "Services"); client profile figures; "The challenge: ...", "The solution: ...", "Services:", "Expertise used" (Microsoft Fabric etc.), "The benefits: ..."; two client quotes; related cases; "Get in touch".

### Footer
- Office blocks with phone and email: Finland, California, Sweden, Poland.
- Links: Whistleblower, Privacy Policy, ISO certificates, Brand guidelines, Code of conduct, Cookie management, "We Do" blog.
- Group mention: none.

### Accessibility signals
- Skip link: yes in CSS (`.header__skip`, shown on `:focus`).
- Focus: no `:focus-visible`. `a:focus` with outline offset only.
- Reduced motion: none in main CSS. Scroll arrow bounce has no override.
- Contrast concern: pink button `#ffcaff` on white is about 1.4:1 (calculated). Text inside is fine, but the button edge is hard to see on light backgrounds.

---

## 6. Gofore

- URL: https://gofore.com/en/ (checked 16 Dec 2026)
- Country: Finland (Gofore Plc). Footer anchor mentions 19 offices around Europe.
- Sells: business transformation, digital services and software for public and industrial clients.

### Colours
Source: `gofore.com/content/themes/gofore/css/prod/global.css?ver=1796304898`. (WordPress default block presets in inline styles were ignored as non-brand.)
| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` (no body background in the part read) | |
| Text | `#0f3d51` (deep blue) | `--color-paragraph:var(--color-deep-blue)`, `--color-deep-blue:#0f3d51` |
| Primary button | `#0f3d51` fill, white text, radius `3px` | `--color-button-background:var(--color-deep-blue)`, `--color-button:var(--color-white)`, `--border-radius-input-field:3px` |
| Accent | `#f7673b` (orange) | colour variable listed in `:root` (exact variable name `[Verify]`) |
| Other | Digital blue `#007994`, pink `#ff73a4`, lighter deep blue `#174e66`, salmon `#ffa572`, light clay `#d3e3e5`, off-white `#f0f5f5`, black `#222` | same file |

### Fonts
- Display: **Messina Modern** (variable 100 to 900), `--font-heading`. Headings weight "book" (`--font-weight-headings`). h1 40px, h2 28px.
- Body: **Cadiz** (variable 100 to 900), `--font-sans`.
- Self-hosted. Sentence case, no text-transform on h1/h2.

### Header
- Logo left.
- Nav: 6 items (Industries, What we do, Explore, Join the crew, Invest, Company).
- CTA: none seen in header.
- Language: EN, FI, DE.
- Sticky: no. `.site-header{position:relative}` and later `header.site-header{position:static}`.

### Hero
- Headline: "Business transformation requires the ability to turn plans into action". 10 words.
- Subtext begins: "Gofore helps organisations lead business transformation at every stage."
- Imagery: photograph, alt text "Person operating an industrial forklift."
- CTAs: 1 ("Read more about the strategy & advisory services").

### Proof
- Client names as text list: Rexroth, BMW, Ponsse, Metso-outotec, Voith, ABB, Helsinki, Elisa, KEHA-keskus, Digital and Population Data Services Agency, Vero, CSC, Kela, Deutsche Bahn.
- No numbers, no quotes on home. ISO 27001 certificate linked in footer.

### Case studies
- Home: 2 cards (City of Helsinki, Lindner Traktoren). Image, client, headline.
- Listing and detail: `/en/references/` returned 404. Correct listing URL `[Verify]`.

### Footer
- Columns: Explore, Culture & People, Social media, Company (incl. Offices anchor "19 offices around Europe").
- Legal: Cookie settings, Whistleblowing, Privacy notice, Information security policy, ISO 27001 certificate, Brandbook.
- Group mention: none. "Gofore Plc" in copyright.

### Accessibility signals
- Skip link: yes ("Skip to content", `.screen-reader-text.skip-link`).
- Focus: keyboard-only focus via `[data-whatinput=keyboard] ... :focus` (4px outline, 5px offset). Mouse focus outline removed. No `:focus-visible`.
- Reduced motion: yes, global (animations and transitions near zero, view transitions off).
- Contrast: deep blue on light grounds is high. No concern seen.

---

## 7. Siili

- URL: https://www.siili.com/ (checked 16 Dec 2026)
- Country: Finland (listed, Siili Solutions). Offices in UK, Hungary, Germany, Netherlands, Poland, USA.
- Sells: AI, data and software development services.

### Colours
Sources: `siili.com/hubfs/hub_generated/template_assets/1/352464434368/1796817861042/template_styles-2026.min.css`, `.../369052860614/1796817858862/template_main-2026.min.css`, inline `<style>` on home.
| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` (inline styles use `var(--white)`, definition not found) | |
| Text | `#000` | `body{color:#000}` in styles-2026 |
| Primary button | Outline style: transparent fill, `.8px solid #000` border, `#000` text, radius `32px` | `.c-button` in styles-2026 |
| Accent | `[Verify]` | |

### Fonts
- **Everett** (Light, Regular, Medium, Bold) and **Everett Mono**, self-hosted, preloaded from `/hubfs/Siili fonts/`.
- Headings weight 500. h1 3rem, h2 2.125rem.
- main-2026 also imports **DM Sans** from Google Fonts. Where used `[Verify]`.
- Case: hero "MAKE AI REAL" in caps (an `.uppercase` utility exists). Body sentence case.

### Header
- Logo left.
- Nav: 7 items (About Us, Services, Industries, Cases, News & Insights, Join Us, Contact Us).
- CTA: `[Verify]`.
- Language: none seen.
- Sticky: no evidence. Header wrapper is `absolute`, becomes `fixed` only when the nav is open.

### Hero
- Headline: "MAKE AI REAL". 3 words. Caps.
- Subtext: "We transform organizations and create new business opportunities with elite talent trained in AI"
- Imagery: wide banner image (file `SIILI-Hero-2560x1440px-2026`). Content `[Verify]`. Background video blur rules exist in CSS.
- CTAs: 2 ("Let's talk", "Join the team").

### Proof
- Numbers: "6,000+" Finavia users; "1st" listed company in Finland certified to ISO/IEC 42001; "37.5%" faster tasks; "40%" code quality.
- 8 client logos (Alma Media, Aalto University, Elisa, Finavia, Fintraffic, Teosto, University of Oulu, Wärtsilä). Partner logos: AWS, Microsoft Azure, Nvidia, GitHub.
- No testimonials.

### Case studies
- Home: "Success stories", 6 cards plus a featured LähiTapiola card, "Show more".
- Listing: https://www.siili.com/cases . Heading "Highlighted cases". 30 cards (image, client, headline). No filters.
- Detail: not fetched `[Verify]`.

### Footer
- Columns: "Get to know us", "Offices", "Portfolio companies" (Siili Auto, Siili One, Supercharge, VALA, Integrations group).
- Legal: Data Protection, Cookie Statement, Quality Policy, Whistleblowing.
- Group mention: Siili presents its own portfolio companies. No parent.
- An investor AI chat widget is loaded (`siili-chatbot.css`).

### Accessibility signals
- Skip link: not found.
- Focus: `:focus{box-shadow:0 0 4px 4px rgba(50,50,255,.5)}`. No `:focus-visible`.
- Reduced motion: yes (background videos hidden).
- Contrast: black on white. No concern seen.

---

## 8. Eficode

- URL: https://www.eficode.com/ (checked 16 Dec 2026)
- Country: Finland (founded in Finland, page states 10 countries, 600 professionals, 20+ years, 1800+ customers).
- Sells: DevOps, platform engineering, AI in the software lifecycle, Atlassian/GitHub/GitLab services and training.

### Colours
Source: `eficode.com/_next/static/chunks/4fbedf0cea13361a.css` (`:root`, second part of file) and `.../3fb9395481b490f7.css` (`.snav-root`). Tailwind v4 build.
| Role | Value | Source |
|---|---|---|
| Background | `#fff` | `--background:var(--background-primary)`, `--background-primary:var(--white)`, `--white:#fff` |
| Text | `#101820` ("nordic-black") | `--foreground:var(--text-primary)`, `--text-primary:var(--nordic-black)`, `--nordic-black:#101820` |
| Primary button | `#ffd100` fill, `#101820` text, pill radius | `.snav-root .btn-primary`, `--primary:#ffd100`; form button `border-radius:9999px` |
| Accent | `#ffd100` (same as primary, `--accent:var(--primary)`) | |
| Other | Indigo `#003e51`, off-white `#fefaf6`, canvas `#f7fafc`, primary hover `#ffc800`, `--radius:.65rem`, ring = primary | same files |

### Fonts
- Body: **Source Sans 3** (400, 600).
- Serif: **Source Serif 4** (400, 600, italic). Used for emphasis (hero word "operationalizing" is set apart) `[Verify]` which family.
- Mono: **Geist Mono** (100 to 900).
- Loaded via Next.js font loader (self-hosted woff2). Sentence case.

### Header
- Logo left.
- Nav: 5 items (Transform with AI, Build your platform, Our approach, Client stories, Insights) plus "Menu" toggle.
- CTA: "Contact".
- Language: none seen `[Verify]`.
- Sticky: `--header-h:72px` and a tab bar at `top:var(--header-h)`. Header position rule `[Verify]`.

### Hero
- Headline: "Stop experimenting with AI, start operationalizing it". 7 words. One word emphasised.
- Subtext: "We embed AI across the software development lifecycle, with the governance and capability to scale."
- Imagery: photograph (solo canoe with a yellow line).
- CTAs: 2 ("See our approach", "Get in touch").

### Proof
- Logo carousel: Daimler Truck, Air France-KLM, Vestas, The Very Group, Visma, Sennheiser, Cobham Satcom, Supercell, Hermes.
- Numbers: 1800+ customers, 20+ years, 600 professionals, 10 countries.
- Quote from own CTO (not a client).
- No certifications on home.

### Case studies
- Home: "Leading software organizations are already pulling ahead." 4 cards, each with headline and 3 outcome bullets (e.g. "$600,000 annual savings").
- Listing: https://www.eficode.com/client-stories . Filters: Topic, Category, Industry, Search. Featured carousel (5) plus grid (about 47). Cards: "Case" label, headline, summary, sometimes a metric.
- Detail: https://www.eficode.com/client-stories/daimler-trucks-devops-toolchain . Order: "Client Story" label and date, metric-led headline ("...cut app portfolio by 40%"), tags; "In a nutshell" (Company, Challenge, Solution); "The Challenge", "The Solution", "The Result"; three quotes from client Head of CTO Office; video "Watch the full talk"; "Related client stories" (4); CTA "Talk to our experts to start your own transformation".

### Footer
- Columns: Solutions, Resources, Company, Newsletter.
- Offices: none listed.
- Legal: Privacy Policy, Trust center, Modern slavery statement.
- Group mention: none.

### Accessibility signals
- Skip link: not found.
- Focus: Tailwind `focus-visible:ring-2` utilities; nav `:focus-visible{outline:2px solid #101820}`.
- Reduced motion: Tailwind `motion-reduce` utility present.
- Contrast concern: yellow `#ffd100` button on white is about 1.5:1 as a shape (calculated). Text `#101820` on yellow is high.

---

## 9. Columbia Road

- URL: https://www.columbiaroad.com/ (checked 16 Dec 2026)
- Country: Finland and Sweden (offices Stockholm, Helsinki, Munich, Tampere, London, Jyväskylä).
- Sells: digital sales consultancy (commerce, CRM, martech, data). Subsidiary of Futurice.

### Colours
Sources: `columbiaroad.com/hubfs/hub_generated/template_assets/1/80955048527/1796913423661/template_swiss-main.min.css` and inline `<style>` on home.
| Role | Value | Source |
|---|---|---|
| Background | `#f2f2f2` | `body{background:#f2f2f2}` |
| Hero ground | `#002A3A` (deep teal-navy) | inline `<style>`, hero module |
| Text | `[Verify]` (no body colour; `#161616` used for skip link text and teaser ground) | |
| Primary button | `#002a3a` fill, `#fff` text, radius `0` (square) | `.c-btn` |
| Accent | `#988873` (warm taupe, small caps labels) | inline `<style>` |

### Fonts
- Display/body: **Chap** (Chap-Regular, Chap-Medium, Chap-Regular-Italic), self-hosted.
- Also **Work Sans** and **Source Serif 4** via Google Fonts `@import`. Roles `[Verify]`.
- h1 48 to 70px, weight 400, letter-spacing `-.035em`, line-height 100%. h2 36 to 48px. No text-transform.
- Sentence case. Small caps used for labels.

### Header
- Logo left.
- Nav: 6 items (Services, Work, Careers, Resources, Blog, About).
- CTA: "Get in touch".
- Language: none seen.
- Sticky: body has `padding-top:56px`, which suggests a fixed header. The rule itself was not in main CSS (likely `module_Header_V2.min.css`) `[Verify]`.

### Hero
- Headline: "The Nordic digital sales consultancy". 5 words.
- Hero carries an event banner: "Digital Commerce Forum 2026: Electrolux, Suitsupply and LEGO on stage!"
- Imagery: `[Verify]` (dark `#002A3A` ground).
- CTAs: 1 main ("Get in touch") plus "See more" on banner.

### Proof
- Numbers: 150 "Roadies", 20+ nationalities, 3 countries, 4.7 Glassdoor, team mix percentages, "family of 700" (Futurice).
- 5 named client quotes (Nordic Finance, SAS, Fortum, Oura).
- "Trusted by" logo cards that link to cases. Tech partner logos (Optimizely, Meta, Google Marketing Platform, Adobe, Salesforce, HubSpot).

### Case studies
- Home: featured Nordic Finance ("10x lead generation growth for B2B leasing services") and Framery. Logo cards link to more cases.
- Listing: https://www.columbiaroad.com/work . Heading "Our work speaks volumes". Filters: Industries (16) and Topics (22). Cards: client, headline, topic tags. 71 cards, "Load more cases".
- Detail: https://www.columbiaroad.com/work/vr . Order: headline, client, "5 min read", share links; topics; narrative sections; "Key Achievements" list; three client quotes with names and titles; handbook promo; related cases (4); newsletter.

### Footer
- Offices (6 cities) with sales, careers, invoicing and press contacts per office. Generic email.
- Business IDs and VAT IDs for Swedish and Finnish entities.
- Legal: Privacy Policy, Contact, Cookie Settings.
- Parent mention: yes, part of the Futurice family (stated in page body).

### Accessibility signals
- Skip link: yes (`clip-path` hidden, 3px `#161616` outline on focus).
- Focus: `.c-btn:focus{outline:3px solid #1a73e8}`. No global `:focus-visible`.
- Reduced motion: none in main CSS. `html{scroll-behavior:smooth}` without override.
- Contrast: white on `#002a3a` is high. `#988873` label contrast depends on ground `[Verify]`.

---

## 10. Tieto (formerly Tietoevry)

- URL: https://www.tieto.com/en/ (redirected from https://www.tietoevry.com/, checked 16 Dec 2026)
- Country: Finland (Nordic presence plus DACH, Iberia, US sites).
- Sells: IT services and software (banking, care, industry, tech consulting).

### Colours
Source: `tieto.com/build/styles/main-CzEh6WM4.css` (Tailwind v4 `@layer theme`).
| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` hex (`body{background-color:var(--color-white)}`) | |
| Text | `#021e57` (impact blue 900) | `html{color:var(--color-textcolor)}`, `--color-impact-blue-900:#021e57` |
| Primary button | `#021e57` fill, white text, radius `var(--radius-3xl)` (value `[Verify]`) | `.btn-blue-900` |
| Accent | `[Verify]` in use. Palette has `--color-blue-700:#251cb0`, `--color-grey-100:#f3f0ef`. | |

### Fonts
- **Tieto Sans** (200, 300, 400, 500, 700, italics) and **Tieto Numerals** (for figures). Proprietary, self-hosted.
- Case: sentence case.

### Header
- Logo left. Nav: 7 items (What we do, Industries, About us, Careers, Investors, Newsroom, Trending) plus Search, Contact us, AI Search.
- Language/region: Global (English), DACH, Spain/Iberia, Sweden, Norway, Denmark, Finland, United States.
- Sticky: `[Verify]`.

### Hero
- Headline: "We are unlocking lasting impact". 5 words.
- Imagery: looping video with pause/play controls.
- CTAs: 1 ("Read more about us").

### Proof and cases
- Logos: ABB, Volvo, SAP, Polestar, Orange, Bose. No numbers or quotes.
- Home: 6 case stories with industry labels (e.g. Geldmaat, Porsgrunn Municipality). Listing and detail not fetched.

### Footer
- Columns: What we do, Industries, About Tieto, Business Units, Information, Legal. "Office locations" link only.

### Accessibility signals
- Skip link: yes. Global `:focus-visible` dotted 2px outline. Reduced motion for hero poster spinner. Video pause control.

---

## Colour count

Core slots per site: background, text, primary button, accent (40 slots across 10 sites).
- Confirmed from CSS: **31**.
- `[Verify]`: **9** (Futurice accent, Nitor button, Vincit background, Gofore background, Siili background and accent, Columbia Road text, Tieto background and accent).
- A further 60+ palette values were read from CSS and are listed per site.

## Observed patterns across Run A

These are conclusions drawn from the observations above.

1. **Dark ink, not pure black, on white or warm grey.** Most text colours are near-black or deep blue: `#282828`, `#0b0b0b`, `#1d1d1d`, `#101820`, `#0f3d51`, `#021e57`. Only Reaktor, Futurice and Siili use `#000`. Grounds are white, `#e6e6e6`, `#f2f2f2` or warm off-white (`#fbfbf6`, `#fefaf6`).
2. **One deep, cool brand colour for depth.** Futurice spruce `#074a41`, Columbia Road `#002a3a`, Gofore `#0f3d51`, Eficode indigo `#003e51`, Tieto `#021e57`. These sit close to Helios Navy `#00334C` in feel.
3. **One saturated accent, used sparingly.** Red (Solita `#dc1e32`, Nitor `#f73928`), orange (Gofore `#f7673b`), yellow (Eficode `#ffd100`), violet (Reaktor `#5734e5`), pink (Vincit `#ffcaff`). Eficode's yellow primary button with dark text is the closest precedent for Sun Amber as a highlight.
4. **Proprietary or premium grotesques, one family.** Roobert, Manrope, Sharp Sans, Everett, Messina Modern plus Cadiz, Chap, Tieto Sans, Studio Feixen. None uses Montserrat or Inter. Two use a serif for contrast (Reaktor Larken, Nitor Reckless Neue). Eficode and Columbia Road load Source Serif 4.
5. **Light heading weights and tight tracking.** Reaktor 300, Gofore "book", Nitor and Columbia Road 400, Siili 500. Letter-spacing is negative (-0.02em to -0.035em). Sentence case is the norm. Caps heroes appear only at Vincit and Siili.
6. **Short hero promises.** Median about 5 to 7 words ("Engineering digital success", "The Nordic digital sales consultancy"). One CTA is most common. Imagery splits between abstract or generative art (Futurice, Nitor, Vincit) and documentary photos (Gofore, Eficode).
7. **Lean navigation.** 5 to 8 top-level items. "Let's talk", "Contact" or "Get in touch" is the CTA wording. Bilingual switchers (EN/FI, sometimes DE/SV) appear on Futurice, Nitor, Gofore and Tieto. Several sites run English-only home pages.
8. **Proof as logo walls, then numbers that link.** Every site shows client logos. Futurice is the strongest model: four metrics, each linking to its case. Named client quotes appear on Futurice and Columbia Road. Certifications are rare and textual (ISO 27001, ISO/IEC 42001, partner tiers).
9. **Case pages share one structure.** Client label, outcome headline, results or "in brief" block near the top, challenge, solution, result, named client quotes, a named consultant contact card, related cases, closing CTA. Listings filter by industry. Futurice adds a language filter. Cards rarely show a separate metric field; metrics sit inside headlines.
10. **Group and family footers exist.** Futurice ("We are part of the Futurice family", lists family companies), Columbia Road (part of Futurice), Reaktor (Reaktor Group) and Siili (portfolio companies). This is a direct precedent for a "Part of Helios Group" footer.
11. **Footers give addresses or cities.** Nitor shows street addresses. Columbia Road shows contacts per office and business IDs. Reaktor and Solita list cities or countries.
12. **Accessibility is uneven.** Skip links on 8 of 10. A global `:focus-visible` rule on only Futurice, Nitor and Tieto. Full reduced-motion handling on Nitor and Gofore; Nitor also has a user-facing toggle and an accessibility statement. Contrast gaps: Solita's sand focus ring (about 2.5:1), and pale button shapes on white at Vincit (about 1.4:1) and Eficode (about 1.5:1).
13. **Rounded pill buttons dominate.** Reaktor, Vincit, Siili, Eficode and Tieto use large radii. Gofore (3px) and Columbia Road (0) are the exceptions. The Helios 8px control radius would sit between the two groups.
