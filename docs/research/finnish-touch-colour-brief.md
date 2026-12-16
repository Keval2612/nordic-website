# Finnish touch: colour and design brief

Checked: 16 December 2026. Written in Cowork alongside the `/nordic-research` runs. Use it with `nordic-b2b-design-research.md` when writing the PRD.

## Direction (as stated by the project owner)

- **Base theme: Helios**, exactly as in brand kit v0.1 (Navy, Red, Sun Amber, Ink, Slate, Mist, Signal Teal; Montserrat and Inter).
- **On top: a Finnish / Nordic touch.** A small set of extra tokens and design habits that make the site read as Nordic without leaving the Helios family.
- If the PRD's brand section does not carry this touch clearly, add it from this file.

## What we found

### 1. Finnish flag blue is already close to Helios Navy
- Official flag colours are PMS 294C blue, 186C red and 123C yellow (Government decision 827/93). The ministry page gives no hex. [Source 1]
- A common digital conversion of PMS 294 is `#002F6C`. [Source 2, third-party, treat as approximate]
- Helios Navy `#00334C` sits next to it. White on `#002F6C` is 12.94:1; white on `#00334C` is 13.31:1.
- **Implication:** we do not need a new "Finland blue". Helios Navy already carries the Finnish association. Do not put the flag itself or flag blue-and-white as a pattern on the site.

### 2. Finnish public brands use few colours, full strength, lots of space
- City of Helsinki: 14 fixed colours, used only at 100%. No tints, gradients or transparency. Empty space is used to direct attention, and the guide prefers "too few visual elements rather than too many". [Source 3]
- Helsinki palette names come from the city itself: Brick `#BD2719`, Tram `#008741`, Copper `#00D7A7`, Metro `#FD4F00`, Fog `#9FC9EB`, Bus `#0000BF`, Coat of Arms `#0072C6`, Summer `#FFC61E`, Engel `#FFE977`, Suomenlinna `#F5A3C7`, Silver `#DEDFE1`, Gold `#C2A251`. Typeface: Helsinki Grotesk Pro. [Source 3]
- Tampere (Nordic Helios's home city per group info) uses six named brand colours; its logotype pairs brick red with blue. Hex values are only in a PDF we could not open. `[Verify]` [Source 4]
- Suomi.fi (national public service design system) uses Source Sans 3 and a mid blue, `hsl(212, 63%, 45%)`, for interaction. [Source 5]
- **Implication:** the Finnish look is restraint. Flat colour, clear blocks, one accent at a time, generous white space. That matches the inspiration board's "calm, confident" direction.

### 3. Colours Finns associate with their everyday life
- The 2021 "True Colors of Finland" palette (OnePlus with the Pantone Color Institute) was built from more than 4,000 everyday photos by Finns. It came out as calm pastels, warm and cool greys, peaceful blues, nature greens, a mineral black and a soft rose peach. No hex values were published on the page we read. [Source 6]
- **Implication:** the touch should come from nature neutrals (birch, frost, pine), not from bright accents.

### 4. How Finnish buyers want to be spoken to
- Buyers weigh price, quality, delivery and service much like US buyers. Honesty, punctuality and equality are valued. Communication is often informal and direct: "Finns usually speak out, which is not considered impolite." [Source 7]
- **Implication for design:** no hype visuals, no stock handshakes. Show facts, named people, offices, certifications and delivery times. This supports the brand kit's voice rules.

### 5. Finnish text needs room
- Finnish builds long compound words, like German and Dutch. Short UI strings can expand 200 to 300% from English; long text about 130%. Long single words may not wrap. [Source 8]
- **Implication:** buttons, nav items, tabs and form labels must allow wrapping or growth. Test every component with Finnish strings. Use `hyphens: auto` with `lang="fi"` on body text. Fonts must cover ä, ö, å (Montserrat and Inter both do).

## Proposed Finnish touch tokens (all **Proposed**, not from the brand kit)

Reconciled on 16 December 2026 with `nordic-b2b-design-research.md`. Where both files proposed a similar colour, the research value wins, because it is derived from observed CSS. This leaves one set of names for the PRD.

| Token | Hex | Idea | Use | Checked pairs (WCAG, truncated) |
|---|---|---|---|---|
| `nordic.paper` | `#FAF8F4` | Warm off-white seen on Bouvet, Visma, Vincit | Default page ground (research Direction A) | Ink 15.91:1, Slate 5.22:1, Signal Teal 5.45:1, Helios Red 4.90:1 |
| `nordic.birch` | `#F3F1EA` | Birch bark, light wood | Warm section ground for people, offices, case studies | Ink 14.94:1, Slate 4.90:1, Signal Teal 5.12:1, Helios Red 4.60:1 |
| `nordic.frost` | `#EAF1F5` | Winter light, snow shade | Cool section ground, alternative to Mist | Ink 14.79:1, Slate 4.85:1, Signal Teal 5.07:1 |
| `nordic.spruce` | `#16332E` | Spruce forest; deep green family seen on Futurice, Netcompany, Solita | One accent band per page (for example the proof strip or the team-builder band). Not the hero, not the footer | White 13.57:1, Birch 12.01:1, Sun Amber 6.69:1 |
| `nordic.aurora` | `#3FB59B` | Northern lights | Decoration only: thin rules, chart highlights, a tint at the edge of the sun glow on dark grounds | 5.36:1 on Spruce, 5.25:1 on Navy |

Replaced: my earlier `#F2EEE7` birch (Helios Red on it was 4.49:1, a fail) and `#1E4D45` pine.

Ratios were calculated with the WCAG 2.x relative-luminance formula, not estimated.

## How this fits the research directions

- The owner's direction (Helios theme as base, Nordic touch on top) matches **research Direction A: Birch and navy**. Navy stays the main dark field, Helios Red stays the primary button, amber and the sun stay.
- The Nordic touch on top of Direction A comes from: the paper ground, Birch and Frost sections, one Spruce band, Aurora as decoration, lighter Montserrat weights (500 to 600, research Typography Option 1), sentence case, about 6-word heroes, calm documentary photography.
- Direction B (ink buttons) and Direction C (spruce as the main dark) go further from the documents than the owner asked. Keep them in the PRD only as considered alternatives.
- Two research findings apply whatever direction is chosen:
  1. The brand kit's amber-only focus ring fails 3:1 on light grounds (2.02:1 on white). Use the two-part ring: 2px Ink inner, 3px Sun Amber outer, 2px offset.
  2. On Navy or Spruce fields, give the Helios Red button a 1px paper border, so the shape stands out (red on navy is 2.55:1).

## Rules for the touch

1. Helios Red stays the only action colour. Nordic tokens never become buttons.
2. One Nordic accent per page section. Spruce or Aurora, not both in the same section.
3. Full-strength colour blocks, no new gradients. The only gradient is the Helios sun light from the brand kit. Aurora may tint its edge on dark sections.
4. Grounds: Paper by default, Birch or Frost for alternate sections, Navy for the hero band and the group footer, Spruce for one band at most. No more than three ground colours on one page.
5. Imagery: real Finnish light and seasons (winter daylight, summer evening light, lakes, wood interiors, the Tampere office, real team). No flags, no reindeer clichés, no stock.
6. Typography stays Montserrat plus Inter, sentence case. Display at 500 to 600 with -0.02em tracking.
7. Every Finnish string is tested in each component before sign-off.

## Open questions for the PRD

- Approve the five proposed tokens, or keep the site to Helios tokens only and get the Finnish feel from imagery and layout.
- Confirm Tampere office details and whether a Tampere city reference (brick red and blue) is wanted. `[Verify]`
- Swedish (`/sv/`) is not in scope. Finland is officially bilingual; confirm English and Finnish are enough.

## Sources

1. Ministry, "Describing the Finnish flag": https://stm.fi/en/web/intermin/flag-and-arms/about-the-flag
2. Flag Color Codes, Finland: https://www.flagcolorcodes.com/finland
3. City of Helsinki, "Use basic elements" visual identity guide: https://www.hel.fi/en/decision-making/information-on-helsinki/design-and-digitalisation/helsinki-brand-and-visual-identity/visual-identity-guidelines/use-basic-elements
4. City of Tampere, brand visuals: https://www.tampere.fi/en/tampere-brand/brand-visuals
5. Suomi.fi design system summary: https://open-design.ai/design-system/suomi-fi/
6. Slanted, "True Colors of Finland" (1 Aug 2022): https://www.slanted.de/?p=668498
7. US Commercial Service, Finland selling factors: https://www.trade.gov/country-commercial-guides/finland-selling-factors-and-techniques
8. W3C, "Text size in translation": https://w3.org/International/articles/article-text-size
