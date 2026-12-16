---
description: Write the Nordic Helios frontend PRD into docs/prd from the source docs and research
argument-hint: [optional version, e.g. v0.2]
---

Write the Nordic Helios frontend PRD. Version: $ARGUMENTS (default v0.1).

## Before writing

1. Read `CLAUDE.md`, all four source documents in `docs/reference/`, and everything in `docs/research/`.
2. If `docs/research/` is empty, stop and tell me to run `/nordic-research` first.
3. Use the template at `docs/templates/PRD_TEMPLATE.md`. Keep every section. Write "Not applicable" with a reason rather than deleting one.
4. Show me the outline, the palette direction you recommend (and why) and the list of open decisions. Wait for my approval before writing the file.

## What the PRD must cover in depth

- **Brand direction.** Nordic primary layer plus Helios secondary layer. A token table (Tier 1 reference and Tier 2 semantic names, as in the architecture doc section 11.2) with hex values and contrast ratios. Say exactly where the Helios layer appears: sun mark, endorsement line, group footer, focus ring, a specific accent use.
- **Header.** Desktop and mobile. Logo lockup, nav items, language switcher (EN / FI), primary CTA, sticky behaviour, states, keyboard and screen-reader behaviour.
- **Hero.** One promise, sub-line, primary and secondary CTA, visual treatment (how the Helios sun appears as light), proof strip under it. Copy placeholders marked `[Copy]`. Finnish text-length allowance.
- **Case-study section (new).** Home-page section and a reference list page. Card anatomy (industry, challenge, outcome metric, tech, link to canonical on heliossolutions.co), empty state, loading, 3 to 5 proposed stories from the shared library with fit reasons, consent and disclosure rules, how a Finnish derivative would work later.
- **Footer.** Columns, Nordic office details `[Verify]`, legal links, language switcher, "Part of Helios Group" block with sister brands, Nordic-specific wording.
- **Team-builder flow.** Steps, fields, validation, consent, success and error states, lead-service intents.
- **Pages and URLs.** EN and FI URL plan, redirect map for all 5 old URLs, 404 and 410.
- **Non-functional.** WCAG 2.2 AA, performance budgets, SEO (meta, hreflang, structured data with the Nordic office), consent, analytics events.
- **Wireframes.** ASCII wireframes for header, hero, case-study section and footer at desktop and mobile widths.
- **Acceptance criteria.** Testable, one list per component.
- **Open decisions.** The four conflicts from CLAUDE.md plus anything new, each with a default if nobody decides.
- **Traceability.** For each major requirement, the source file and section it comes from.

## Output

- Save to `docs/prd/nordic-helios-frontend-PRD-<version>.md`.
- Then run the `prd-reviewer` subagent on it and append its table as an "Internal review" appendix.
- In chat: file path, the top 5 open decisions, and nothing else.
