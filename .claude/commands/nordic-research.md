---
description: Research Nordic B2B tech website design (colours, fonts, hero, header, footer, case studies) into docs/research
argument-hint: [optional focus, e.g. "case studies only"]
---

Goal: build an evidence base for the Nordic Helios visual direction. Extra focus from the user, if any: $ARGUMENTS

Steps:

1. Read `CLAUDE.md` and `docs/reference/helios-inspiration-board.html`. Note which reference sites are already covered there (Reaktor, Futurice, Nortal and others) so you build on them, not repeat them.

2. Use the `nordic-design-researcher` subagent. Split the work into parallel runs if useful:
   - **Run A, Finnish tech and consultancy sites.** Start from: Reaktor, Futurice, Solita, Nitor, Vincit, Gofore, Siili, Eficode, Columbia Road, Tietoevry.
   - **Run B, wider Nordic B2B.** Start from: Knowit, Netlight, Visma, Bouvet, Twoday, Netcompany, Crayon, plus 2 or 3 strong examples found by search ("Nordic software consultancy website redesign 2026", "Finnish B2B website design award").
   - Replace any site that is down or not B2B. Aim for 12 to 15 sites in total.

3. For each site record:
   - URL, date checked, country, what they sell.
   - Colours: background, text, primary action, accent. Hex from CSS, or `[Verify]`.
   - Fonts: display and body families, weights, case style (sentence case or caps).
   - Header: logo placement, nav items count, CTA label and style, language switcher (FI/SV/EN), sticky or not.
   - Hero: headline length, imagery type (photo, abstract, product, none), CTA count.
   - Proof: logos, numbers, quotes, certifications.
   - Case studies: where they appear on the home page, card layout (image, client, industry, outcome metric), filters, detail page structure.
   - Footer: columns, offices, legal links, group or parent-company mention.
   - Accessibility signals: contrast, focus states, reduced motion.

4. Write `docs/research/nordic-b2b-design-research.md` with:
   - A summary table, one row per site.
   - One short section per site.
   - **Patterns**: the common Nordic palette families (with observed hex values), typefaces, header, hero, case-study and footer patterns, and what makes them read as "Nordic".
   - **Implications for Nordic Helios**: 3 candidate palette directions, each combining a Nordic primary with the Helios secondary layer from CLAUDE.md. For each, list token names, hex values, and WCAG contrast ratios for every text pair. Calculate the ratios, do not estimate them.
   - **Typography options**: whether to keep Montserrat + Inter or pair Inter with a different display face, and the trade-off against the group type stack.
   - **Sources** with URLs and dates.

5. Finish with a 5-line summary in chat and the file path. Do not start the PRD.
