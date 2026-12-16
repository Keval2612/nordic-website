# Raw research, Run B: wider Nordic B2B technology and consultancy sites

Date checked for every site: 16 December 2026.

## Method

- Page content was read with a fetch tool that returns rendered text, not raw HTML.
- To see the `<head>`, I passed each home page through the W3C Nu validator with source display on (`https://validator.w3.org/nu/?doc=<url>&showsource=yes`). This exposed stylesheet links, font links, inline `<style>` blocks and skip links.
- I then fetched the linked CSS files directly and read custom properties, `font-family`, `@font-face`, focus and motion rules.
- Long sources were truncated by the tool. Where a rule was not in the part I could read, I write "not seen" rather than "absent". Values I could not confirm are `[Verify]`.
- People named on case pages are given by role only.

## Sites covered and replaced

| Site | Status |
|---|---|
| Knowit (knowit.eu) | Covered |
| Netlight (netlight.com) | Covered |
| Visma (visma.com) | Covered. Group site, no case studies |
| Bouvet (bouvet.no) | Covered |
| Twoday (twoday.com) | Covered |
| Netcompany (netcompany.com) | Covered |
| Crayon (crayon.com) | **Replaced.** The page states "Crayon is now SoftwareOne" and links to softwareone.com. It is no longer updated. SoftwareOne is Swiss, so not used |
| Systematic (systematic.com) | Added. Danish software company |
| Digia (digia.com) | Added. Finnish IT services company |

Award searches did not produce usable B2B tech winners. Searches for Gulltaggen 2026, Svenska Designpriset 2026 and Danish Digital Awards 2026 returned agency, e-commerce and Swiss results only. Sources: https://framna.com/insights/danish-digital-awards-2026 (Danish Digital Awards, agency winners), https://oresundstartups.com/danish-e-commerce-excellence-celebrated-omhu-cph-wins-big-at-e-handelsprisen-2026/ (e-commerce award), https://techbehemoths.com/awards-2026/web-design/sweden (voting page, no winners). An Awwwards search also gave no confirmed Nordic B2B tech winner. Systematic and Digia were therefore chosen by judgement: Systematic for a Nordic software product company with a strong Finnish-relevant healthcare story, Digia as the only Finnish IT services site not excluded by the brief. I briefly checked Implement Consulting Group (implementconsultinggroup.com) and dropped it: management consulting, no hero headline or proof extracted, footer copyright still "2025".

---

## 1. Knowit

- **URL:** https://www.knowit.eu (case pages under https://www.knowit.eu/cases)
- **Checked:** 16 December 2026
- **Country:** Sweden (footer: Knowit AB, Stockholm). Operates across the Nordics.
- **Sells:** Digitalisation consulting: AI, data platforms, cloud, ERP, cybersecurity, design.
- **Stack signal:** Next.js (`/_next/image` paths) with Chakra UI (`--chakra-*` variables in inline `<style>`).

### Colours (all from inline `<style>`, `:host,:root,[data-theme]` block, seen via Nu validator source)

| Role | Value | Source |
|---|---|---|
| Page background | `#FEFBE6` | `--chakra-colors-pageBg` |
| Text | `#0B0B26` | `--chakra-colors-brand-text-primary` (also `--chakra-colors-brand-black`) |
| Hero background | `#0B0B26` | inline rule `background-color:#0B0B26` on hero; hero text uses `--chakra-colors-brand-primary` `#FEFBE6` |
| Accent | `#372BC5` | `--chakra-colors-brand-accent` and `--chakra-colors-brand-secondary` |
| Case section background | `#E9E9FF` | `--chakra-colors-brand-case` |
| Case hover | `#CFCEFF` | `--chakra-colors-brand-hover-case` |
| Warm secondary | `#FFD6B8` | `--chakra-colors-brand-start` |
| Button hover | `#313142` | `--chakra-colors-brand-btnHover` |
| Primary action fill | `[Verify]` | Primary-variant buttons seen use `background:var(--chakra-colors-transparent)`. No filled primary button rule seen |

### Fonts

- Display and body: **BagossStandard** (self-hosted, preloaded `/static/fonts/BagossStandard-Regular.woff2`). `--chakra-fonts-heading:BagossStandard,Arial;` and `--chakra-fonts-body:BagossStandard,Arial;`.
- Weights: Regular preloaded. Other weights `[Verify]`.
- Case: sentence case in headlines and case titles.

### Header

- Logo first (link "To the homepage of Knowit").
- Nav: 3 items, "What we offer", "Cases", "Career". Plus "Search" and "Menu" buttons.
- CTA: none in the header.
- Language switcher: not seen on knowit.eu. Country sites exist (favicon served from knowit.se).
- Sticky: `[Verify]`. Header rule not seen.

### Hero

- Headline: "Building the future takes a whole set of digitalization skills. Welcome to our world." (14 words)
- Dark navy band (`#0B0B26`) with a two-slide carousel. Slide images include a 2026 trend report graphic and an "eye" image (illustrative, not office photography).
- CTAs: no buttons. The two slides link to stories ("Ready for the unexpected?", "Changing the world as we know it").

### Proof

- No logo wall. Client names appear in case cards (examples: Swedish Air Force, OKQ8, Arla, Valmet, Kappahl Group, Pluxee).
- Numbers only inside case titles. No quotes or certifications on the home page.

### Case studies

- Home: a case carousel high on the page, about 14 to 15 slides. Card: image, client name, linked headline. Link "More cases".
- Listing (https://www.knowit.eu/cases): headline "Proudly presenting some of our cases". No visible filters. Card: image, "CASE" label, client, headline.
- Detail (https://www.knowit.eu/cases/arla-ai-translation/): hero with client and headline "How Arla Uses AI to Scale Global Food Inspiration – Without Losing the Local Flavour". Metadata: industry ("Retail & Services"), services ("AI", "Business systems"), partners. Sections: challenge, solution, "Technology & process", results with three outcome metrics (for example "Localization costs reduced by up to 60%"), client quote with role, "The future", then a named contact with photo and role, then a recruitment block. No related cases.

### Footer

- Contact column: phone, email, Stockholm postal and visiting address.
- "About Knowit" column: About us, Sustainability, News and press, Our Partners, Blog.
- Legal: Cookie policy, Whistleblower, Handling of Personal Data. "© Knowit AB 2026".
- Social: LinkedIn, Facebook, Instagram. No parent group (Knowit is the parent).

### Accessibility signals

- Skip link: yes, "Skip to main content" to `#main-content`.
- `:focus-visible`: yes, Chakra rules, for example `.css-1vf93pm:focus-visible{box-shadow:var(--chakra-shadows-outline);}`.
- `prefers-reduced-motion`: not seen. The hero animation runs in JavaScript.
- Contrast: cream on navy and navy on cream are high contrast. `#C4C4C4` is used for a pager label on light background, which is likely low contrast `[Verify]`.

---

## 2. Netlight

- **URL:** https://www.netlight.com
- **Checked:** 16 December 2026
- **Country:** Sweden (founded in Stockholm, 1999 per site). 11 countries, 16 offices per site.
- **Sells:** IT and digital transformation consulting, "from strategy to implementation".
- **Stack signal:** Next.js with Tailwind v4 (`--color-*` theme tokens, `@supports (color:lab(...))`), Sanity CMS images.

### Colours (from `/_next/static/chunks/1p2rdodkh9j6y.css` theme block unless noted)

| Role | Value | Source |
|---|---|---|
| Page background | `#f7f7f7` | `--color-page` |
| Hero background | `#f5f5f5` | inline class `bg-[#f5f5f5]` on hero section (Nu source) |
| Text | `[Verify]` | `body` sets no colour. Palette has `--color-ash-700:#000` and `--color-ash-600:#262626` |
| Primary button fill | `#000` | `--color-btn-primary-bg:var(--color-ash-700)`, and `--color-ash-700:#000` |
| Accent candidates | `#a29aff`, `#785af2`, `#fff400` | `--color-unicorn-500`, `--color-unicorn-650`, `--color-sunny-500`. Where each is used: `[Verify]` |

The palette uses named families: snow, ash, unicorn (lilac), sunny (yellow), beach (orange), grass (green).

### Fonts

- Body: **Proxima Nova** (`body{font-family:var(--font-nova)}`, `--font-nova:"Proxima Nova",sans-serif`). Weights 100 to 900 declared.
- Hero type: `.md\:typo-hero{font-family:var(--font-nova);font-size:3rem;font-weight:800;line-height:1}`.
- Secondary: **Video** and **Video Cond** (`--font-video`, weights 300 to 700), and **utopia** serif (400, 600, 900). Video SemiBold loading face is preloaded.
- Case: sentence case. No uppercase heading utility seen.

### Header

- Logo left (assumed from order) `[Verify]`.
- Nav: 4 items, "Services", "Career", "Stories", "Contact".
- CTA: none separate from nav. "Contact" is a nav item.
- Language switcher: not seen. `lang="en"`, no hreflang seen.
- Sticky: `[Verify]`. Only generic `.sticky` utilities seen.

### Hero

- Headline: "Together, beyond what's possible." (4 words)
- Light grey hero (`#f5f5f5`), full fold height (`--hero-fold-height:calc(100svh - 57px)`). Imagery type `[Verify]`.
- CTAs in hero: `[Verify]`. Page-level CTAs are "Join us", "contact us", newsletter.

### Proof

- Numbers on home: founded 1999, 2.2k consultants, 360+ active clients, 39% women, 11 countries, 16 offices.
- Stories with named clients (Spotify, Wolt). No logo wall or certifications seen.

### Case studies

- Home: "Stories" cards mixing impact stories, articles and webinars.
- Listing (https://www.netlight.com/stories): headline "Stories". Filters: 74 topic tags plus tabs "Impact Stories", "Blogs", "Articles", "Videos". Card: type label, 3 tags, image, headline, summary. Metrics sit in the summary text (for example "65%").
- Detail (https://www.netlight.com/stories/spotify-2026-wrapped): headline "How we helped Spotify bring Wrapped to millions of listeners". Metadata: client, industry, technology list. Sections "Challenge", "Solution", "About the client". Quote carousel (client product director and Netlight delivery lead). Metrics block: "225M+ users reached in the first 24 hours", "635M+ shares", "26 Netlighters". Three related stories. Closing CTA "We don't predict the future. / We build it with the right people." with "Contact us".

### Footer

- Columns: Company, Links (World Food Programme, Go Climate), Legal (Code of Conduct, Data & Privacy, Transparency Act, Whistleblowing), social (LinkedIn, Instagram). Offices not listed in the footer. No parent group.

### Accessibility signals

- Skip link: yes, "Skip to main content" to `#main`.
- `:focus-visible`: utility classes only (`focus-visible:underline`, `focus-visible:outline-none`). A visible focus ring rule not seen.
- `prefers-reduced-motion`: yes, `@media (prefers-reduced-motion:reduce){[data-scroll-cue]{animation:none!important}}`. Also `prefers-reduced-transparency` handled.
- Contrast: `--color-ash-100:#a6a6a6` exists. If used for text on `#f7f7f7` it would fail AA `[Verify]`.

---

## 3. Visma

- **URL:** https://www.visma.com
- **Checked:** 16 December 2026
- **Country:** Norway (Visma Software International AS, Oslo).
- **Sells:** Group site for a portfolio of 150+ business software companies (accounting, payroll, ERP SaaS).
- **Stack signal:** Webflow (`cdn.prod.website-files.com`).

### Colours (from `visma-com.shared.78a7e3540.min.css` unless noted)

| Role | Value | Source |
|---|---|---|
| Background | `#fff` base, `#faf6f1` warm sections | base `body{...background-color:#fff}`; `--creme:#faf6f1`; `--grey-10:#f7f6f3` |
| Text | `#131313` | `body{color:var(--visma-black)}`, `--visma-black:#131313` |
| Primary button | `#131313` fill, white text, pill | `.main-button-hero{background-color:var(--visma-black);border-radius:3rem}`; `.main-button{color:#fff}` |
| Accent | `#7f56fa` | `--visma-purple:#7f56fa` (also used as a button variant background) |
| Secondary accents | `#efdf00`, `#ffab65`, `#003253` | `--business-yellow`, `--orange-amplify-balanced`, `--prussian-blue` |

### Fonts

- Display: **Vismadisplay** (400 to 700). All h1 to h6 use `font-family:Vismadisplay,Arial,sans-serif;font-weight:600`.
- Body: **Vismatext** (400 to 700, with italics).
- Case: sentence case headlines. One `.title` class uses `text-transform:uppercase` (eyebrow style).

### Header

- Logo first (`aria-label="Visma"`). Search field "Search visma.com". Top-level labels truncated in source `[Verify]`. Dropdowns link to growth, newsroom and "Become a Visma company".
- CTA: `[Verify]`.
- Language switcher: none seen. `lang="en"`.
- Sticky: `.navbar{position:fixed}` in CSS (evidenced).

### Hero

- Two stacked statements: "We don't localise. We belong." (4 words) and "We think in decades." (4 words).
- Imagery: two large AVIF photographs (`frontpage-1.avif`, `frontpage-2.avif`), no alt text seen.
- CTAs: 3 text links, "How we grow", "Our companies", "Innovation and AI".

### Proof

- Big numbers: "150+" companies, "2.9M" customers, "3,059" labelled "LTM H1 2026".
- No logos, quotes or certifications on the home page. Brands page shows 21 brand logos (e-conomic, Tripletex, Netvisor and others).

### Case studies

- None on visma.com. https://www.visma.com/brands is a grid of 21 brand cards linking out, plus four "Behind the growth" insight cards (image, title, type, category, date). Customer stories live on the brand sites.

### Footer

- Not captured in the extracted content `[Verify]`. JSON-LD lists each brand with Visma as parent organisation.

### Accessibility signals

- Skip link: not seen in visible source.
- `:focus-visible`: one rule seen, `.fs-reset-3:focus-visible{outline:2px solid #9b9b9b}`. Grey on white focus ring is weak.
- `prefers-reduced-motion`: not seen.
- Contrast: `--grey-40:#7a7a78` on white is about AA for large text only `[Verify]`.

---

## 4. Bouvet

- **URL:** https://www.bouvet.no
- **Checked:** 16 December 2026
- **Country:** Norway. Also operates in Sweden.
- **Sells:** IT, advisory, design and communication consulting. Also training (Bouvet Kurs).
- **Stack signal:** Enonic XP (`/_/asset/no.bouvet.bouvet:.../css/main.css`).

### Colours (from `/_/asset/no.bouvet.bouvet:000001a18d4bf5c0/css/main.css`)

| Role | Value | Source |
|---|---|---|
| Background | `#fcf8f3` | `body{background-color:#fcf8f3}` |
| Text | `#010203` | `.body-styling,body{color:#010203}` |
| Primary button | transparent with `2px solid #010203` border, square corners | `.button-primary{background-color:transparent;border:2px solid #010203;color:#010203}`. No border-radius |
| Filled button / link colour | `#11133c` | `.mfn-loader-list-container button{background:#11133c}`; `#container a{color:#11133c}` |
| Accent | `#1d43c6` | used for social icons, focus borders, investor link |

### Fonts

- Display and body: **Inter**, Google Fonts, weights 400, 600, 700. `font-family:Inter,Helvetica Neue,helvetica,arial,sans-serif` on body and h1.
- Body letter-spacing `.02em`, line-height 1.33.
- Case: sentence case.

### Header

- Nav: 6 items plus external link: "Vi jobber med", "Bli en av oss", "Bouvet deler", "Investor", "Kurs", "Om oss", "Min Side" (external), and "Søk".
- CTA: none.
- Language switcher: none seen. Norwegian only on bouvet.no.
- Sticky: `.main-header{position:fixed;top:0;height:4rem}` (evidenced).

### Hero

- Headline: "Vi går foran og bygger fremtidens samfunn" (6 words). Subhead names the company and its four disciplines.
- Imagery: one photo (empty alt).
- CTAs: none in the hero itself. First body CTA "Se hvordan vi skaper verdi med AI".

### Proof

- No logos, numbers, quotes or certifications on the home page. Client names appear on project cards.

### Case studies

- Home: five project cards after the AI section. Card: image, client name, h3 headline (for example Equinor, "Moderniserer forretningskritisk system med AI"). Link "Se flere prosjekter".
- Listing (https://www.bouvet.no/prosjekter): "Våre prosjekter". No filters seen. 30 cards per page, numbered pagination "1 / 10". Card: image, client, headline.
- Detail (https://www.bouvet.no/prosjekter/moderniserer-forretningskritisk-system-med-ai): opens with "Kort oppsummert". Tags give industry and services. Narrative sections, a "Verdi og effekt" results section, numbers in text (over 10 000 users, over 40 years of development). Client and Bouvet quotes as pull headings. Named key account manager (Stavanger) as contact. CTA "Lyst til å modernisere eldre systemer med AI?". Long related list mixing projects and articles.

### Footer

- Not captured in extracted content `[Verify]`.

### Accessibility signals

- Skip link: yes, "Til hovedinnhold" to `#main-container`, `accesskey="s"`. `.skip-link:focus{background-color:#11133c}`.
- Focus: `:focus{outline:2px solid #11133c;outline-offset:2px}` on all elements. `:focus-visible` only on `.reset-button`.
- `prefers-reduced-motion`: not seen in the parts read.
- Contrast: near-black on warm off-white is strong.

---

## 5. Twoday

- **URL:** https://www.twoday.com
- **Checked:** 16 December 2026
- **Country:** Nordic group (Denmark, Finland, Norway, Sweden links). HQ country not stated on page `[Verify]`.
- **Sells:** AI, data, cloud, software engineering, business applications and products for enterprises and public sector.
- **Stack signal:** HubSpot CMS (theme folder "Twoday Website 2027"), Adobe Fonts, Cookiebot.

### Colours (from `globals.css` in the theme)

| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` | No body background set. `--color-white:#fff` defined |
| Text | `#1b1b1b` | `body{color:var(--color-black)}`, `--color-black:#1b1b1b` |
| Primary button | `#ffbf00` fill, `#1b1b1b` text | `.button--primary{background-color:var(--color-primary,#ffbf00);color:var(--color-black,#1b1b1b)}`. Radius `var(--border-radius-small)`, value `[Verify]` |
| Accent | `#ffbf00` amber, `#abb07a` olive | `--color-amber`, `--color-olive` |

### Fonts

- Body: **neue-haas-grotesk-text** (Adobe Fonts kit `uoq3uvb`, weights 400 and 500 with italics). Fallback "Inter".
- Headings: `font-weight:var(--font-weight-normal)`. No separate display family. Large, light-weight headlines.
- Case: sentence case. `.tag` is uppercase.

### Header

- Nav: 6 items, "Services", "Industries", "Career", "Partners", "Insights", "About".
- CTA: "Contact us".
- Language switcher: none seen. `lang="en"`.
- Sticky: not evidenced. Only a `--z-sticky` variable.

### Hero

- Headline: "We turn AI and technology into lasting value for Nordic enterprises" (11 words).
- Imagery: no photo. A client logo strip sits in the hero under "Trusted by industry leaders across the Nordics."
- CTAs: 2, "Talk to an expert" and "See customer stories".

### Proof

- Logos in hero (9): HUS, Istekki, Vy, Sandvik, Danish Crown, Valmet, Ambu, Finnish Ministry of Defence, STAR.
- Numbers: 2,400+ experts, and outcome numbers from cases.
- Awards: Databricks BeNo Growth Partner of the Year 2026, Microsoft Partner of the Year in Denmark 2026.
- Partner logos: Microsoft, Databricks, Anthropic, dbt Labs, AWS, Snowflake and others.

### Case studies

- Home: 11 cards, each with logo, client, industry, and an outcome headline as the hook (for example "SEGES Innovation (Agriculture): 80% decrease in training costs", "Brønnøysund Register Centre: D-number in 1 minute instead of 4 weeks").
- Listing (https://www.twoday.com/cases): "Customer stories". 53 cards, no filters, no pagination. Card: photo, uppercase category tag, client, summary.
- Detail (https://www.twoday.com/cases/vy): label "Customer story - Vy", headline "Using data to power smarter decisions and sustainable growth", hero photo. Sections "A trusted Nordic partnership", "Keeping travelers on track", "Improving public transportation with machine learning", "A dedicated AI team". Numbers in text. Pull quote without named speaker. Closing CTA "Get in touch". No contact person, no related cases.

### Footer

- Columns mirror the nav: Services, Industries, Career, Partners, Insights, About.
- Legal: Trust Center, Privacy, Cookie Policy, My Subscriptions, Whistleblowing Channel. "© 2026 Twoday".
- Offices not listed. No parent mention.

### Accessibility signals

- Skip link: yes, "Skip to content" to `#main-content`.
- `:focus-visible`: not seen. `.button:focus{outline:2px solid var(--color-primary)}`. Amber outline on white would be low contrast.
- `prefers-reduced-motion`: not seen.
- Contrast: dark text on amber buttons is strong. Amber is not used as text.

---

## 6. Netcompany

- **URL:** https://www.netcompany.com
- **Checked:** 16 December 2026
- **Country:** Denmark (Netcompany Group A/S).
- **Sells:** IT consulting and delivery for public and private sector, plus platforms (PULSE, AMPLIO, AMI, Feniks AI).
- **Stack signal:** Nuxt (`/_nuxt/`), Tailwind utilities, self-hosted fonts.

### Colours (inline `<style>` in page source, via Nu validator)

| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` | body rule not seen. Inline `background-color:#141e1e` seen on a dark component |
| Text | `[Verify]` | not seen |
| Primary button | `[Verify]` | hero button class `fkh-btn`, rule not seen. `btn light` and `btn dark` variants exist |
| Brand dark | `#123836` | `:root{--dark-green:#123836}` |
| Accent | `#ff6359` | `:root{--orange:#ff6359}`, also `--input-outline-keyboard:#ff6359` |
| Focus ring | `#ff6359` | `:focus-visible{outline:2px auto #ff6359}` |

### Fonts

- Display and body: custom **Netcompany** family (Netcompany-Regular, -Bold, -Italic, -BoldItalic, self-hosted woff2). `html{font-family:Netcompany-Regular,sans-serif}`.
- Case: sentence case.

### Header

- Nav: 5 items, "Offerings", "Cases", "Careers", "Stories", "Investor".
- CTA: none in header.
- Switchers: "Select a language" (English only) and a locations selector (Europe, Asia). `lang="en-GB"`.
- Sticky: `header.site-header{position:fixed}` in the "smooth" mega-menu variant (evidenced for that variant).

### Hero

- Eyebrow "Feniks AI". Headline: "Europe's battle-tested, industrial-grade full AI stack" (6 words). Subhead "Go agentic without worrying about security, compliance or cost."
- Imagery: none extracted (text-led) `[Verify]`.
- CTAs: 1, "Start exploring".

### Proof

- Logos (8): European Commission, Ministry of Defence, DSV, Norwegian Medical Products Agency, Heathrow, NHS, Danish Ministry of Taxation, and one more.
- Number: "up to 45%" faster development (Feniks Build).
- Employee quote with name, role and country.

### Case studies

- Home: 3 cards (DSB, EYDAP, Nesodden). Card: image, client, title. No metric.
- Listing (https://www.netcompany.com/cases): "Cases". Filters: Sector (Private, Public), Industries (about 26), Offerings (6 platforms). 19 cards, then "Load more cases". Card: image, client, headline.
- Detail (https://netcompany.com/water-pollution-spreads-fast-we-built-a-system-that-moves-faster/): headline "Water pollution spreads fast. We built a system that moves faster." No metadata block. "Overview", client quote with role, product mockup, three big numbers ("8000 km", "50%", "24/7"), platform explainer, "More references" (4 related cases), contact block "Want to learn more? / Reach out to" with a named director, email and LinkedIn. CTA "Explore platform".

### Footer

- "Pages" column (About us, Management, Contact, Newsroom, Press, Sustainability, Services, cycling team, Netcompany Institute). Locations Europe, Asia.
- Legal: Privacy policy, Cookie policy, Whistleblower. "© Netcompany Group A/S and/or its subsidiaries", CVR shown.

### Accessibility signals

- Skip link: yes, "Skip to main content" to `#main-content`, visually hidden until focus (`.skip-to-main:not(:focus-visible)`).
- `:focus-visible`: yes, global coral outline.
- `prefers-reduced-motion`: yes, for the mega menu (transitions cut to `.1s`, `will-change:auto`).
- Contrast: `#ff6359` coral on white is about 3:1, fine for a focus ring, not for body text `[Verify]`.

---

## 7. Systematic (added)

- **URL:** https://systematic.com/int/
- **Checked:** 16 December 2026
- **Found by:** own judgement after award searches failed (see top).
- **Country:** Denmark.
- **Sells:** Software for defence, healthcare, national security and libraries.

### Colours

| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` | `--theming-bg: transparent`, body sets none |
| Text | `black` (keyword) | `--theming-text: black` in `styles-Cu29z6NJ.css` |
| Primary button | `#193cbe` | `.btn.btn--solid{background-color:rgb(var(--button-primary-color))}` with `--button-primary-color: 25 60 190` (RGB triplet). Same value as hex `#193cbe` in `.textHubSpotFormRibbon ... .actions{background-color:#193cbe}` |
| Accent | `#009BE6` | inline Tailwind class `bg-[#009BE6]` on progress bar |
| Dark navy | `#141446` | inline `style=color:#141446` on stats ribbon |

### Fonts

- Display and body: **Roboto** (Google Fonts, 300, 400, 500, 700 with italics). `html{font-family:Roboto,sans-serif}`.
- Case: sentence case.

### Header

- Nav: 5 items, "Industries", "Our Company", "Newsroom", "Careers", "Contact". Plus Search and Menu.
- CTA: none.
- Market switcher: INT, Danmark, Deutschland, Norge, Sverige, United States. hreflang `en` for `/int/`.
- Header hides on scroll down (`header.scroll-down{transform:translateY(-50px)}`). Sticky `[Verify]`.

### Hero

- Headline: "European software empowering those who help us all" (8 words).
- Imagery: video.
- CTAs: 1, "Find your industry".

### Proof

- Counters for countries, colleagues, offices and users (values did not extract `[Verify]`).
- CMMI ML5 linked in nav. Healthcare page: 10 "Select customers" logos (for example Helse Sør-Øst, Karolinska University Hospital, NHS Scotland).

### Case studies

- Home: no cases. Four industry cards and eight news cards.
- Listing (https://systematic.com/int/industries/healthcare/news/cases/): "Healthcare Cases". No filters. 16 cards per page, numbered pagination. Card: photo, title, summary, "Read more".
- Detail (https://systematic.com/int/industries/healthcare/news/cases/umc-utrecht-medical-equipment-tracking/): headline "A transformation journey – not a tracking project." Breadcrumb, organisation, product. Long story with many numbers (for example 5,500 tagged devices, 2 hospitals). Quotes from client roles. Sales director contact. CTA "Get an introduction to Columna Flow".

### Footer

- Columns: Industries, Our Company, Careers, Contact, Follow us.
- Legal: Privacy policy, Legal notice, Social media policy, Whistleblower policy, Modern Slavery Act Statement, Carbon Reduction Plan.

### Accessibility signals

- Skip links: two, "Go to primary content" and "Go to footer".
- `:focus-visible`: not seen. Tailwind `focus:` utilities only.
- `prefers-reduced-motion`: not seen.
- Contrast: menu links `#616060` on white is about 6:1, passes.

---

## 8. Digia (added)

- **URL:** https://digia.com/ (Finnish default, EN available)
- **Checked:** 16 December 2026
- **Found by:** own judgement. Only Finnish IT services company in scope after exclusions.
- **Country:** Finland (Digia Oyj).
- **Sells:** Consulting, software and services in AI, data, integration, ERP, CRM, cloud, cybersecurity.
- **Stack signal:** HubSpot CMS, Owl Carousel, animate.css.

### Colours (from `template_digia-theme.min.css` and inline styles)

| Role | Value | Source |
|---|---|---|
| Background | `[Verify]` | body sets none. Inline `#0d0d0d` and `#e8e8e8` seen without confirmed role |
| Text | `#000` on light, `#f3efec` on dark | `.text-dark{color:#000}`, `.text-light{color:#f3efec}` |
| Primary button | `[Verify]` | `.button` rule sets type only |
| Brand red | `#ff1c45` | `.digia-red{background-color:#ff1c45}`, link hover colour |
| Brand purple | `#2b0648` | `.digia-purple{background-color:#2b0648}` |

### Fonts

- Display and body: **Manrope** (Google Fonts `@import`, weights 200 to 800).
- `.digia-title{font-weight:500;letter-spacing:-.01em;line-height:110%}`, `.digia-desc{font-weight:300}`.
- Case: sentence case.

### Header

- Nav: 6 items, "Palvelumme", "Asiakkaamme", "Inspiroidu", "Digia yrityksenä", "Sijoittajille", "Meille töihin".
- CTA: none separate.
- Language switcher: FI and EN. No SV. `lang="fi"`. hreflang not seen.
- Sticky: `[Verify]`.

### Hero

- Headline: "Luomme älykästä liiketoimintaa" ("We create intelligent business", 3 words).
- Imagery: photo-style images, footer states "Images created in assistance with AI."
- CTAs: 1, "Lähetä meille viesti".

### Proof

- No logos, numbers, quotes or certifications on the home page. Client names on case cards (Cloetta, Finavia, Asfalttikallio).

### Case studies

- Home: 3 cards (image, client, headline). No metrics.
- Listing (https://digia.com/asiakkaamme): featured case on top, then one "Aiheet" tag filter (about 33 mixed industry, service and technology tags) with "Tyhjennä" reset. About 151 cards, no pagination. Card: image, tags, client, one-line summary.
- Detail (https://digia.com/asiakkaamme/case-apetit): headline is client plus outcome. Audio "Kuuntele case" and video. Metadata: services, technology (Microsoft Dynamics 365), tags. AI-generated, human-checked summary ("Lue tiivistelmä"). Sections: starting point, "Tärkeimmät hyödyt", solution, partnership. Client and Digia quotes by role. No metrics. Form "Haluatko kuulla lisää?". Related cases and "Katso kaikki".

### Footer

- Links: Yhteystiedot, Digia Hub, Blogi, newsletter, Whistleblowing-kanava. Social including IteWiki. Legal: Tietosuoja. "© Digia Oyj 2026". No offices listed.

### Accessibility signals

- Skip link: yes, "Skip to content" to `#main-content` (English label on a Finnish page).
- `:focus-visible`: not seen.
- `prefers-reduced-motion`: not seen, while animate.css is loaded.
- Contrast: `#989898` timestamp text on white is about 2.9:1, fails AA for small text.

---

## Hex values: confirmed versus [Verify]

Counted across the background, text, primary action and accent roles in the tables above, plus extra brand tokens listed.

- Confirmed from CSS (stylesheet, CSS variable or inline style): 43 distinct hex values across the eight sites (Knowit 8, Netlight 6, Visma 8, Bouvet 5, Twoday 4, Netcompany 3, Systematic 3, Digia 6). Two Digia values (`#0d0d0d`, `#e8e8e8`) are confirmed as present but their role is not.
- Colour roles left as `[Verify]`: 9 (Knowit primary fill; Netlight text; Twoday background; Netcompany background, text and primary button; Systematic background; Digia background and primary button).
- Non-colour items also left `[Verify]` include Twoday button radius, several sticky headers, and the Visma and Bouvet footers.

---

## Observed patterns across Run B

These are conclusions drawn from the observations above.

1. **Warm off-white grounds, not pure white.** Knowit `#FEFBE6`, Bouvet `#fcf8f3`, Visma creme `#faf6f1`, Netlight `#f7f7f7`. Four of eight use a warm or soft ground. It reads calmer than white.
2. **Near-black text, rarely pure black.** `#0B0B26`, `#010203`, `#131313`, `#1b1b1b`. Dark navy or soft black is the norm.
3. **One saturated accent, used sparingly.** Knowit violet `#372BC5`, Visma purple `#7f56fa`, Twoday amber `#ffbf00`, Netcompany coral `#ff6359`, Digia red `#ff1c45`. Several have a deep dark brand tone as well (Netcompany `#123836`, Digia `#2b0648`, Bouvet `#11133c`).
4. **Dark or black primary buttons.** Visma and Netlight use black fills, Bouvet a black outline with square corners. Twoday is the exception with amber fill and dark text. Pill shapes (Visma) and square (Bouvet) both appear. No site used red as the main button.
5. **Custom or premium grotesques.** Knowit (BagossStandard), Visma (Vismadisplay/Vismatext), Netcompany (own family), Netlight (Proxima Nova), Twoday (Neue Haas Grotesk Text). Free fonts: Bouvet (Inter), Digia (Manrope), Systematic (Roboto). Inter is a credible Nordic choice, as Bouvet shows.
6. **Sentence case everywhere.** Uppercase only on small tags and eyebrows (Twoday `.tag`, Visma `.title`).
7. **Short, plain hero lines.** Most are 3 to 11 words. Netlight 4, Visma two 4-word statements, Digia 3, Netcompany 6, Bouvet 6, Twoday 11. Knowit is longest at 14.
8. **Lean navigation.** 3 to 6 main items. Header CTAs are rare: only Twoday has "Contact us". Most rely on a "Contact" nav item.
9. **Proof as numbers and outcomes, not logo walls.** Visma and Netlight show company numbers. Twoday puts the outcome metric in the case card title. Netcompany and Systematic show big numbers inside the case detail. Only Twoday and Netcompany show a logo strip on the home page.
10. **Case detail pattern converges.** Headline (often client plus outcome), short metadata (client, industry, services or technology), challenge, solution, results with 3 metrics, client quote by role, named contact person, CTA. Knowit, Netlight, Netcompany, Bouvet and Systematic all name a contact person. Twoday and Digia use a form instead.
11. **Filters are uncommon.** Netcompany (sector, industry, offering) and Netlight (topic, type) filter. Digia uses one mixed tag filter. Knowit, Bouvet, Twoday and Systematic do not filter.
12. **Language handling is weak.** Only Systematic exposes a market switcher with hreflang. Digia has FI/EN without visible hreflang. Others are single-language per domain.
13. **Accessibility is uneven.** Skip links on 6 of 8. A visible `:focus-visible` ring only on Netcompany and Knowit. `prefers-reduced-motion` only on Netlight and Netcompany. This is a clear chance for Nordic Helios to do better than peers.
14. **Footers are practical.** Legal and whistleblower links are standard in the Nordics (Knowit, Netlight, Twoday, Netcompany, Systematic, Digia all link a whistleblower channel). Group mention appears only as a legal line (Netcompany "and/or its subsidiaries") or in JSON-LD (Visma brands). None has a visible "part of" endorsement block.
