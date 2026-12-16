# Nordic Helios prototype copy: home, team-builder and contact

> **Prototype copy. Will be replaced by the official Nordic SEO/GEO content file.**

| Field | Value |
|---|---|
| Date | 16 December 2026 |
| For | The Nordic Helios prototype (PRD v0.3, sections 2.4, 6 and 8) |
| Source text | `docs/content/_current-site-raw.md` (local working file, not in the repo) (nordichelios.com, fetched 16 December 2026) |
| Rules followed | Architecture section 20 (SEO, AEO, GEO); brand kit v0.1 voice ("an expert engineer explaining plainly to a busy buyer"); CLAUDE.md writing rules |
| Replaced by | The official Nordic SEO/GEO content file (PRD 8.6, D26) |

How to read this file:

- `[Verify]` marks a fact that the current site states but that is not confirmed by the group facts sheet, or that conflicts with another value.
- **In the prototype**, every `[Verify]` figure renders in the placeholder form from PRD 2.4 ("XX+", "X weeks"). The real wording is kept here so that the build can switch to it once the facts sheet confirms it.
- **FI** strings are marked *Draft, needs native review*. They use the informal "sinä" form, as in PRD 8.5.
- Character counts for meta text include spaces.

---

## 1. Facts and entities used

Only these facts appear in the copy. Nothing else is claimed.

| Fact | Where it comes from | Status |
|---|---|---|
| Nordic Helios sells dedicated software teams and tech consulting to Nordic companies | Current home page; delivery plan, Website 1 | Confirmed by both |
| A Finnish-Indian company | Current meta description, as recorded in architecture section 3 | Confirmed by source doc |
| Hybrid model: a Nordic technical architect and project manager, plus a remote team the client chooses ("Handpicked by you") | Current home page | Confirmed by site |
| The remote team is in India | Current Finnish home page ("Etätiimi Intiassa") | Confirmed by site |
| The model aims to close cultural, communication and quality gaps | Current home page | Site claim, kept as the company's stated aim |
| A start in as little as 3 weeks | Current home page | `[Verify]`: open conflict in the facts sheet (delivery plan; PRD 8.2) |
| 200+ developers | Current home page, team-builder | `[Verify]`: conflicts with 150+ on the same page |
| 150+ tech people | Current home page, numbers strip | `[Verify]`: conflicts with 200+ |
| Clients in 9 countries | Current home page | `[Verify]`: not on the facts sheet |
| Work across 10+ industries | Current home page | `[Verify]`: not on the facts sheet; no industries named |
| Nine roles: business analyst, UI/UX designer, technical architect, backend, frontend, full-stack and mobile developer, tester, DevOps engineer | Current team-builder | Confirmed by site |
| Consulting: help choosing technologies; faster go-to-market (backend-as-a-service, low-code and no-code, third-party integrations); IT cost optimisation (monolith to serverless or microservices, DevOps, CI/CD) | Current home page | Confirmed by site |
| Part of Helios Group, with Helios Benelux, Marici, SOL BI and Helios (heliossolutions.co) | CLAUDE.md; PRD 6.5; current "Our Partners" list | Group name is open decision D1. Swiss Helios and United Helios are on the current list: Swiss Helios `[Verify: still active]` (brand kit naming table); "United Helios" is on the brand kit's avoid list. |
| Nordic office in Tampere | Project brief | `[Verify]`: office details not confirmed (CLAUDE.md conflict 4). Group contact details are the default. |

**Entities to name clearly (GEO):**

- **Nordic Helios:** the company and brand. The brand name is open decision D1.
- **Helios Group:** the parent group. Use this only in the "Part of Helios Group" line and in structured data, if legally accurate (architecture 20.2).
- **The hybrid model:** Nordic technical lead plus a remote team in India. The Finnish-Indian delivery model is the Nordic-specific angle (delivery plan, Website 1 Phase 1).
- **Tampere `[Verify]`:** the Nordic office, named only once it is confirmed.

---

## 2. Home page

### 2.1 Meta and URL

| Item | EN | FI (*Draft, needs native review*) |
|---|---|---|
| URL slug | `/` | `/fi/` |
| Meta title | Software teams for Nordic companies \| Nordic Helios (51) | Ohjelmistotiimit pohjoismaisille yrityksille \| Nordic Helios (60) |
| Meta description | Dedicated software teams and tech consulting for Nordic companies: a Nordic architect and project manager, plus a remote team in India. (135) | Omat ohjelmistotiimit ja teknologiakonsultointi pohjoismaisille yrityksille: pohjoismainen arkkitehti ja projektipäällikkö sekä etätiimi Intiassa. (146) |
| Search intent | Commercial: a Nordic buyer comparing dedicated team and outsourcing partners | Same |

### 2.2 Outline and copy

**H1**
- EN: Software teams for Nordic companies, led by a Nordic architect
- FI: Ohjelmistotiimit pohjoismaisille yrityksille, pohjoismaisen arkkitehdin johdolla

**Direct answer (AEO, 51 words, sits under the H1)**

> Nordic Helios is a Finnish-Indian software company. We build dedicated software teams and give tech consulting to Nordic companies. Each team pairs a Nordic technical architect and project manager with a remote team in India that you choose. Nordic Helios is part of Helios Group, with a Nordic office in Tampere `[Verify]`.

If the office is not confirmed by the time of the build, end the answer at "Helios Group." (45 words).

**Buttons**

| Use | EN | FI |
|---|---|---|
| Primary (opens the team-builder) | Build your team | Kokoa tiimisi |
| Secondary | Book a call | Varaa puhelu |

**H2: What do you need?** (FI: Mitä tarvitset?)

- **H3: A dedicated software team** (FI: Oma ohjelmistotiimi)
  Choose the roles you need. We put together a remote team in India, led by a Nordic technical architect and project manager.
  Link: Build your team (FI: Kokoa tiimisi)
- **H3: Tech consulting** (FI: Teknologiakonsultointi)
  We help you choose technologies that fit your needs, whether you want to reach the market faster or lower your IT costs.
  Link: See consulting topics (FI: Katso konsultoinnin aiheet), an anchor link to the consulting section below

**H2: How the hybrid model works** (FI: Näin hybridimalli toimii)

Intro: The hybrid model is how we close the cultural, communication and quality gaps that often come with remote development.

- **H3: A Nordic technical architect and project manager** (FI: Pohjoismainen tekninen arkkitehti ja projektipäällikkö)
  Your Nordic lead plans the work with you and leads the remote team.
- **H3: A remote team in India that you choose** (FI: Valitsemasi etätiimi Intiassa)
  You pick the people for your team. They work with your Nordic lead from day one.
- **H3: A start in as little as 3 weeks `[Verify]`** (FI: Aloitus jopa kolmessa viikossa `[Verify]`)
  A team can be ready to start in as little as 3 weeks `[Verify]`.
  Prototype: "A start in as little as X weeks" (PRD 2.4).

**H2: Build your dedicated team** (FI: Kokoa oma kehitystiimisi)

This is the team-builder band. Its copy is in section 3.

**H2: Tech consulting: choosing the right technology** (FI: Teknologiakonsultointi: oikeat teknologiat tarpeeseesi)

Intro: We help you choose technologies that suit your needs.

- **H3: Reach the market faster** (FI: Nopeammin markkinoille)
  - Backend-as-a-service
  - Low-code and no-code development
  - Integration with third-party tools and platforms
- **H3: Lower your IT costs** (FI: Pienemmät IT-kustannukset)
  - Migration from a monolith to serverless or microservices
  - DevOps services
  - CI/CD for your platform or product

**Proof strip** (visually hidden H2: Nordic Helios in numbers; FI: Nordic Helios lukuina)

| Figure | Label EN | Label FI |
|---|---|---|
| 9 `[Verify]` | countries served | maata |
| 150+ or 200+ `[Verify: headcount conflict]` | developers | kehittäjää |
| 10+ `[Verify]` | industries | toimialaa |
| 3 weeks `[Verify]` | to start | aloitukseen |

Prototype: all four figures use the PRD 2.4 placeholders ("XX+", "X weeks"). Build: only facts-sheet values; with fewer than 3 approved figures the strip is hidden (PRD 6.2.2).

**H2: References** (FI: Referenssit)

No copy. The current site has no case studies or named clients. The prototype uses the anonymised demo cards from PRD 6.3.

**H2: Questions buyers ask** (FI: Usein kysyttyä)

See 2.3.

**H2: Let's meet and talk about your IT needs** (FI: Tavataan ja keskustellaan IT-tarpeistasi)

Text: Tell us what you need. We will get back to you to arrange a call or a meeting.
Button: Book a call (FI: Varaa puhelu)

### 2.3 FAQ (visible on the page; `FAQPage` markup only because it is visible, architecture 20.1)

Every answer comes from the current site.

1. **What is the hybrid model?**
   A Nordic technical architect and project manager leads a remote team in India that you choose. The model is how Nordic Helios closes the cultural, communication and quality gaps of remote development.
2. **How quickly can a team start?**
   In as little as 3 weeks `[Verify]`. Prototype: "In as little as X weeks."
3. **Which roles can I add to my team?**
   Business analysts, UI/UX designers, technical architects, backend, frontend, full-stack and mobile developers, testers and DevOps engineers.
4. **What does your tech consulting cover?**
   Choosing technologies that fit your needs. For a faster go-to-market: backend-as-a-service, low-code and no-code development, and third-party integrations. For lower IT costs: moving from a monolith to serverless or microservices, DevOps services and CI/CD.

FI questions (*Draft, needs native review*):

1. Mikä on hybridimalli?
2. Kuinka nopeasti tiimi voi aloittaa?
3. Mitä rooleja voin lisätä tiimiini?
4. Mitä teknologiakonsultointi kattaa?

Left out on purpose:

- **"How many developers do you have?"** The site gives two numbers (200+ and 150+). Add this question once the facts sheet settles it.
- **"Which industries do you work in?"** The site says 10+ but names none.

### 2.4 Old text, new text

| Old text (current site) | New text | What changed and why |
|---|---|---|
| Page title "Software development - Nordic Helios"; no meta description captured; no H1 | Meta title, meta description and H1 as in 2.1 and 2.2 | The audit found the H1 and meta text missing (delivery plan, Phase 4). The new title names the offer and the buyer; one H1 per page (architecture 20.1). |
| "Let's Talk. Click on the requirement that you wish to address and start the conversation..." | H1 plus the 51-word direct answer | Says what, for whom and where in the first lines (AEO). "Let's talk" as the only nav item is retired by the brand kit. |
| "Looking to build-up a tech team?" / "Looking for a tech consultant/partner?" | H2 "What do you need?" with H3 "A dedicated software team" and H3 "Tech consulting" | Same two intents, as plain headings that also match the team-builder's first question. |
| "Driven by the Hybrid Model. Our secret sauce to bridge the cultural, communication, and quality gaps." | H2 "How the hybrid model works", with the same three gaps | Same meaning. "Secret sauce" removed: brand kit voice is calm, no hype. Sentence case. |
| "Nordic Technical Architect & Project Manager" / "Remote team 'Handpicked by you'" | H3 "A Nordic technical architect and project manager" / H3 "A remote team in India that you choose" | Names the entity and the place (GEO). "In India" comes from the Finnish page. |
| "Ready-to-go with time as quick as 3 weeks and make an immediate impact!" | "A team can be ready to start in as little as 3 weeks `[Verify]`." | "Immediate impact" and the exclamation mark removed (brand kit). The 3-week claim is an open facts-sheet conflict. |
| "Build Your Dedicated IT Team. 200+ top-notch software developers ready to commit from day one." | H2 "Build your dedicated team" and the team-builder intro (section 3) | "Top-notch" is on the brand kit's avoid list. 200+ conflicts with 150+, so the figure moves to the proof strip as `[Verify]`. |
| "As your trusted tech partner, we help you select technologies that suit your specific needs" | "We help you choose technologies that suit your needs." | Same meaning, shorter. "Trusted tech partner" is a claim without proof. |
| "For your scalable yet faster go-to-market" / "For your IT cost optimization" | H3 "Reach the market faster" / H3 "Lower your IT costs" | Plain words, UK spelling. The bullet items are unchanged in meaning. |
| "Serving in 9 countries. Powered by 150+ tech minds. Impact across 10+ industries" | Proof strip with `[Verify]` on every figure | Kept as figures with labels. None is on the facts sheet; the headcount conflicts. |
| "We're just next door. Let's meet up and discuss your IT need." | H2 "Let's meet and talk about your IT needs" | "Just next door" implies a local office, which is unconfirmed (conflict 4). The offer of a meeting is kept. |
| "Let's Connect" | "Build your team" (primary), "Book a call" (secondary) | Brand kit CTA list; PRD D8. |
| No FAQ | Four FAQ items | Real buyer questions answered from the site's own content (AEO). No `FAQPage` schema without the visible FAQ. |

---

## 3. Team-builder (home page section, `#build-your-team` / `#kokoa-tiimisi`)

The team-builder is a section, not a page, so it has no meta title or slug. The steps follow PRD 6.4.2 and 6.4.2a.

### 3.1 Section copy

| Item | EN | FI (*Draft, needs native review*) |
|---|---|---|
| H2 | Build your dedicated team | Kokoa oma kehitystiimisi |
| Intro | Tell us what you need in a few short steps. We will get back to you. | Kerro tarpeistasi muutamassa lyhyessä vaiheessa. Palaamme asiaan pian. |

### 3.2 Steps, fields and options

| Key | EN | FI (*Draft, needs native review*) |
|---|---|---|
| Step 1 question | What do you need? | Mitä tarvitset? |
| Option | A dedicated team | Oma kehitystiimi |
| Option | Tech consulting | Teknologiakonsultointi |
| Option | Something else | Jotain muuta |
| Step 2 (team) question | Which roles do you need? | Mitä rooleja tarvitset? |
| Role | Business analyst | Liiketoiminta-analyytikko |
| Role | UI/UX designer | UI/UX-suunnittelija |
| Role | Technical architect | Tekninen arkkitehti |
| Role | Backend developer | Backend-kehittäjä |
| Role | Frontend developer | Frontend-kehittäjä |
| Role | Full-stack developer | Full-stack-kehittäjä |
| Role | Mobile developer | Mobiilikehittäjä |
| Role | Tester | Testaaja |
| Role | DevOps engineer | DevOps-insinööri |
| Team size question | How many people do you need? | Montako henkeä tarvitset? |
| Team size options | 1 to 2, 3 to 5, 6 to 10, more than 10 `[Verify bands with sales]` | 1-2, 3-5, 6-10, yli 10 |
| Step 2 (consulting) question | What would you like help with? | Missä tarvitset apua? |
| Topic | Choosing technologies | Teknologiavalinnat |
| Topic | Reaching the market faster | Nopeammin markkinoille |
| Topic | Lowering IT costs | IT-kustannusten pienentäminen |
| Topic | Something else | Jotain muuta |
| Step 3 question | When would you like to start? | Milloin haluaisit aloittaa? |
| Timing | Within 3 weeks `[Verify]` (prototype: Within X weeks) | Kolmen viikon sisällä `[Verify]` (prototyyppi: X viikon sisällä) |
| Timing | In 1 to 3 months | 1-3 kuukauden kuluttua |
| Timing | Later | Myöhemmin |
| Timing | Not sure yet | En ole vielä varma |
| Step 4 heading | About you | Tietoa sinusta |
| Field | Full name | Koko nimi |
| Field | Work email | Työsähköposti |
| Field | Company | Yritys |
| Field | Website (optional) | Verkkosivusto (vapaaehtoinen) |
| Field | Phone (optional) | Puhelin (vapaaehtoinen) |
| Field | Country | Maa |
| Field | Message (optional) | Viesti (vapaaehtoinen) |
| Step 5 heading | Check and send | Tarkista ja lähetä |
| Privacy checkbox | I have read the privacy notice `[Copy, legal]` | Olen lukenut tietosuojaselosteen `[Copy, legal]` |
| Marketing opt-in | Send me news and event invitations from Nordic Helios (optional) | Haluan saada tietoa Nordic Helios -uutisista ja -tapahtumista (vapaaehtoinen) |
| Buttons | Next / Back / Send | Seuraava / Takaisin / Lähetä |
| Success heading | Thank you. We have your request. | Kiitos. Saimme pyyntösi. |
| Success text | We will get back to you `[Verify: response time]`. | Olemme sinuun yhteydessä `[Verify: vastausaika]`. |

### 3.3 Old text, new text

| Old text (current site) | New text | What changed and why |
|---|---|---|
| "Build Your Dedicated IT Team" | "Build your dedicated team" | Sentence case. "IT" dropped as redundant. |
| "200+ top-notch software developers ready to commit from day one." | "Tell us what you need in a few short steps. We will get back to you." | Removes the conflicting figure and "top-notch" (brand kit avoid list). Says what happens next. |
| "Role / What skills do you need? / Select Skills / Add Skill" with a role dropdown | "Which roles do you need?" with nine checkboxes | The same nine roles, in sentence case. One plain question instead of four labels. |
| "No. of resources" with a +/- counter | "How many people do you need?" with four bands | Plain words. "Resources" for people is avoided. Bands follow PRD 6.4.2. |
| No engagement type step | Step 1 "What do you need?" | PRD 6.4 and the delivery plan: engagement type comes first. |
| Start timing not shown in the capture (the architecture records it on the Benelux form) | Step 3 with four options | Delivery plan, Website 1 Phase 2: start timing is a step. |
| "Looking for?*" / "0 of 1000 max characters" | "Message (optional)" with a live character count | Plain label. The PRD sets 2,000 characters and makes the message optional (6.4.2). |
| "I would like to receive information about Nordic Helios news and events." | "Send me news and event invitations from Nordic Helios (optional)" | Same meaning, shorter, clearly optional. |
| "By submitting this form, you agree to our Privacy Policy." | An unticked, required "I have read the privacy notice" checkbox | PRD 6.4.2: consent is an explicit action. Final wording is a legal decision. |
| "Awesome! We can't wait to connect with you" | "Thank you. We have your request." | Brand kit voice: calm, no exclamation marks. |

Note: the nine roles above come from the current site. PRD v0.3 now uses the same list (6.4.2, 8.5; change V10).

---

## 4. Contact page

### 4.1 Meta and URL

| Item | EN | FI (*Draft, needs native review*) |
|---|---|---|
| URL slug | `/contact-us/` (kept, PRD 5.1) | `/fi/ota-yhteytta/` (PRD 5.1) |
| Meta title | Contact Nordic Helios: talk about your software team (52) | Ota yhteyttä Nordic Heliosiin \| Ohjelmistotiimit (48) |
| Meta description | Talk to Nordic Helios about a dedicated software team or tech consulting. Send the form or book a call, and we will get back to you. (132) | Kerro meille ohjelmistotiimi- tai konsultointitarpeestasi. Lähetä lomake tai varaa puhelu, niin palaamme asiaan pian. (117) |
| Search intent | Navigational and transactional: a buyer ready to make contact | Same |

### 4.2 Outline and copy

**H1**
- EN: Contact Nordic Helios
- FI: Ota yhteyttä Nordic Heliosiin

**Direct answer (AEO, 50 words)**

> Contact Nordic Helios to talk about a dedicated software team or tech consulting for your company. Send the form or book a call, and we will get back to you. Nordic Helios is part of Helios Group. Until the Nordic office details are confirmed, the details below are the group's `[Verify]`.

**H2: Send us a message** (FI: Lähetä viesti)

Intro: Share a few details and we will get back to you to arrange a call or a meeting.
FI: Kerro muutama tieto, niin sovimme kanssasi puhelun tai tapaamisen.

| Field | EN | FI (*Draft, needs native review*) |
|---|---|---|
| Name | Full name | Koko nimi |
| Email | Work email | Työsähköposti |
| Company | Company | Yritys |
| Website | Website (optional) | Verkkosivusto (vapaaehtoinen) |
| Phone | Phone (optional) | Puhelin (vapaaehtoinen) |
| Country | Country | Maa |
| Message | How can we help? (optional) | Miten voimme auttaa? (vapaaehtoinen) |
| Privacy | I have read the privacy notice `[Copy, legal]` | Olen lukenut tietosuojaselosteen `[Copy, legal]` |
| Opt-in | Send me news and event invitations from Nordic Helios (optional) | Haluan saada tietoa Nordic Helios -uutisista ja -tapahtumista (vapaaehtoinen) |
| Button | Send | Lähetä |

**H2: Contact details** (FI: Yhteystiedot)

- Group contact details `[Verify]` (PRD 6.4.5, D4). The prototype shows a demo block `[Demo]`.
- Nordic office, Tampere `[Verify]`: address, phone, email and business ID replace the group details once confirmed.
- "Open in maps" link (FI: Avaa kartalla), not an embedded map.

**H2: Prefer to build a team first?** (FI: Haluatko koota tiimin ensin?)

Text: Use the team-builder to tell us which roles you need and when you want to start.
FI: Kerro tiiminrakentajalla, mitä rooleja tarvitset ja milloin haluat aloittaa.
Button: Build your team (FI: Kokoa tiimisi)

### 4.3 Old text, new text

| Old text (current site) | New text | What changed and why |
|---|---|---|
| Page title "Contact Us - Nordic Helios"; no H1 or meta description captured | Meta title, meta description and H1 as in 4.1 and 4.2 | One H1 and full meta text (architecture 20.1; delivery plan, Phase 4). The title names the brand and the reason to contact. |
| "Thanks for showing interest! Please share your email to arrange a coffee/call meeting with you" | Direct answer, plus "Share a few details and we will get back to you to arrange a call or a meeting." | Same offer of a call or meeting. No exclamation mark. Says what, for whom and what happens next (AEO). |
| "Get in touch. We'd love to get in touch with you! Just provide a few details and we'll get back to you asap" | H2 "Send us a message" with the same promise | Same meaning. "Asap" is not a measurable promise, so the response time stays `[Verify]` (delivery plan, Phase 4). |
| "Neme" / "email" | "Full name" / "Work email" | Typo fixed, sentence case, clearer labels. |
| "Looking for?*" (required) | "How can we help? (optional)" | A plain question. Optional per the PRD contact variant (6.4.5). |
| "Preferred time to connect: 8AM, 9AM, 9AM, 10AM" | Removed | The duplicate option shows it is unmaintained, and the PRD contact form has no time field. If the owner wants it back, it needs a decision and a time zone. |
| Duplicated form blocks | One form | The architecture lists repeated form blocks as an issue. |
| "Error: Contact form not found." (Finnish page) | A working Finnish form with Finnish labels | The current Finnish contact form does not render. |
| No address, phone or email | "Contact details" section: group details by default, Tampere office `[Verify]` | Delivery plan, Website 1: rebuild with the Nordic office details. CLAUDE.md conflict 4: group details until confirmed. |
| "Our Partners" (English on Finnish pages) | The "Part of Helios Group" footer block (PRD 6.5) | Group block with Nordic wording and correct names. "United Helios" is on the brand kit's avoid list. |

---

## 5. Shared copy

| Item | EN | FI (*Draft, needs native review*) |
|---|---|---|
| Nav | Dedicated teams · Tech consulting · How we work · References · Insights · Contact | Omat tiimit · Teknologiakonsultointi · Näin työskentelemme · Referenssit · Artikkelit · Yhteystiedot |
| Header button | Build your team | Kokoa tiimisi |
| Footer group line | Nordic Helios is part of Helios Group. | Nordic Helios on osa Helios Groupia. |
| Endorsement line | a Helios company | a Helios company (kept in English as a brand line, `[FI review]`) |

Note: "Omat tiimit" here differs from PRD 8.5 ("Omistautuneet tiimit"). This is an open item for the native Finnish reviewer, logged in PRD 8.5: "omistautunut" is a literal translation of "dedicated" and may read oddly in Finnish B2B copy.

---

## 6. Structured data notes (architecture 20.2)

- **Home:**
  - `Organization` for Nordic Helios, with `parentOrganization` Helios Group only if legally accurate `[Verify]`.
  - No `address` until the office is confirmed (PRD C.2).
  - `FAQPage` for the four visible FAQ items.
- **Contact:** `ContactPage`, with the same `Organization` reference. No `FAQPage`.
- **Generation:** structured data is generated from content fields, never from free text (architecture 20.2).

## 7. Gaps this file does not fill

These are left to the official SEO/GEO content file and the facts sheet:

1. **AI-assisted engineering and data angle.** The delivery plan wants it on the home page (Website 1, Phase 4). The current site has no content for it, so no copy is written here.
2. **Industry names.** The site says "10+ industries" but names none.
3. **References.** The current site has no case studies or named clients.
4. **Response-time promise.** Required by the delivery plan (Phase 4). No source states one.
5. **Confirmed figures.** Headcount, the 3-week start, countries and industries all need the facts sheet.
6. **Search data.** No Search Console data was available. The search intent and keywords above come from the current page content, not query data (architecture 20.1 allows editor input when data is missing).
