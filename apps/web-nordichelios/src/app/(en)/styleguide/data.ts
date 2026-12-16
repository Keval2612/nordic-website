import type { PairUse } from "@/lib/contrast";

/*
 * What the style guide shows. Only names live here: every hex value and
 * every ratio is read from tokens.css and calculated at build time.
 */

/** Display names for Tier 1 variables, used to label contrast pairs. */
export const refNames: Record<string, string> = {
  "--color-ref-navy-900": "Navy",
  "--color-ref-red-600": "Red",
  "--color-ref-amber-400": "Amber",
  "--color-ref-ink-950": "Ink",
  "--color-ref-slate-600": "Slate",
  "--color-ref-slate-700": "Slate 700",
  "--color-ref-slate-200": "Slate 200",
  "--color-ref-mist-50": "Mist",
  "--color-ref-teal-700": "Teal",
  "--color-ref-white": "White",
  "--color-ref-nordic-paper": "Paper",
  "--color-ref-nordic-birch": "Birch",
  "--color-ref-nordic-frost": "Frost",
  "--color-ref-nordic-spruce": "Spruce",
  "--color-ref-nordic-aurora": "Aurora",
};

export type RefSwatch = { token: string; cssVar: string; label: string; note?: string };

export const heliosBase: RefSwatch[] = [
  { token: "color.ref.navy.900", cssVar: "--color-ref-navy-900", label: "Helios Navy" },
  { token: "color.ref.red.600", cssVar: "--color-ref-red-600", label: "Helios Red" },
  {
    token: "color.ref.amber.400",
    cssVar: "--color-ref-amber-400",
    label: "Sun Amber",
    note: "Highlight only. Never text on light grounds.",
  },
  { token: "color.ref.ink.950", cssVar: "--color-ref-ink-950", label: "Ink" },
  { token: "color.ref.slate.600", cssVar: "--color-ref-slate-600", label: "Slate" },
  { token: "color.ref.mist.50", cssVar: "--color-ref-mist-50", label: "Mist" },
  { token: "color.ref.teal.700", cssVar: "--color-ref-teal-700", label: "Signal Teal" },
  { token: "color.ref.white", cssVar: "--color-ref-white", label: "White" },
];

export const nordicTouch: RefSwatch[] = [
  { token: "color.ref.nordic.paper", cssVar: "--color-ref-nordic-paper", label: "Paper" },
  { token: "color.ref.nordic.birch", cssVar: "--color-ref-nordic-birch", label: "Birch" },
  { token: "color.ref.nordic.frost", cssVar: "--color-ref-nordic-frost", label: "Frost" },
  { token: "color.ref.nordic.spruce", cssVar: "--color-ref-nordic-spruce", label: "Spruce" },
  {
    token: "color.ref.nordic.aurora",
    cssVar: "--color-ref-nordic-aurora",
    label: "Aurora",
    note: "Decoration only, on dark grounds. Never text, never a fill behind text.",
  },
  {
    token: "color.ref.slate.700",
    cssVar: "--color-ref-slate-700",
    label: "Slate 700",
    note: "Darker Slate for text below 16px (research).",
  },
  {
    token: "color.ref.slate.200",
    cssVar: "--color-ref-slate-200",
    label: "Slate 200",
    note: "Secondary text on dark grounds (research).",
  },
];

export type Pair = { fg: string; bg: string; use: PairUse };

export type SemanticToken = {
  token: string;
  /** One variable, or two when the value depends on the surface. */
  cssVars: string[];
  className: string;
  use: string;
  pairs: Pair[];
  proposed?: boolean;
};

const page = "--color-bg-page";
const surface = "--color-bg-surface";
const warm = "--color-bg-section-warm";
const cool = "--color-bg-section-cool";
const subtle = "--color-bg-subtle";
const deep = "--color-bg-deep";
const band = "--color-bg-band-accent";
const ink = "--color-text-primary";
const slate = "--color-text-secondary";
const white = "--color-ref-white";
const paper = "--color-ref-nordic-paper";

const on = (fg: string, grounds: string[], use: PairUse = "text"): Pair[] =>
  grounds.map((bg) => ({ fg, bg, use }));
const under = (bg: string, fgs: string[], use: PairUse = "text"): Pair[] =>
  fgs.map((fg) => ({ fg, bg, use }));

export const semanticTokens: SemanticToken[] = [
  // Grounds and surfaces
  {
    token: "color.bg.page",
    cssVars: [page],
    className: "bg-surface-page",
    use: "Default page ground",
    pairs: under(page, [ink, slate]),
  },
  {
    token: "color.bg.surface",
    cssVars: [surface],
    className: "bg-surface",
    use: "Cards, form panels",
    pairs: under(surface, [ink, slate]),
  },
  {
    token: "color.bg.section.warm",
    cssVars: [warm],
    className: "bg-surface-warm",
    use: "Alternate sections: people, offices, references",
    pairs: under(warm, [ink, slate]),
  },
  {
    token: "color.bg.section.cool",
    cssVars: [cool],
    className: "bg-surface-cool",
    use: "Alternate sections: process, how we work",
    pairs: under(cool, [ink, slate]),
  },
  {
    token: "color.bg.subtle",
    cssVars: [subtle],
    className: "bg-surface-subtle",
    use: "Input fills, table stripes",
    pairs: under(subtle, [ink, slate]),
  },
  {
    token: "color.bg.deep",
    cssVars: [deep],
    className: "bg-surface-deep",
    use: "Hero band, footer, group block",
    pairs: under(deep, [white]),
  },
  {
    token: "color.bg.band.accent",
    cssVars: [band],
    className: "bg-surface-band-accent",
    use: "At most one band per page: the team-builder band on Home",
    pairs: under(band, [white]),
  },
  // Text
  {
    token: "color.text.primary",
    cssVars: [ink],
    className: "text-ink",
    use: "Body and headings on light grounds",
    pairs: on(ink, [page, surface, warm, cool, subtle]),
  },
  {
    token: "color.text.heading.brand",
    cssVars: ["--color-text-heading-brand"],
    className: "text-ink-brand",
    use: "Optional heading colour on light grounds",
    pairs: on("--color-text-heading-brand", [page, warm, cool]),
  },
  {
    token: "color.text.secondary",
    cssVars: [slate],
    className: "text-ink-secondary",
    use: "Secondary text at 16px or larger",
    pairs: on(slate, [page, surface, warm, cool]),
  },
  {
    token: "color.text.meta",
    cssVars: ["--color-text-meta"],
    className: "text-ink-meta",
    use: "Text below 16px: captions, labels, legal",
    pairs: on("--color-text-meta", [page, surface, warm, cool]),
  },
  {
    token: "color.text.onDeep",
    cssVars: ["--color-text-on-deep"],
    className: "text-ink-on-deep",
    use: "Text on Navy or Spruce",
    pairs: on("--color-text-on-deep", [deep, band]),
  },
  {
    token: "color.text.secondaryOnDeep",
    cssVars: ["--color-text-secondary-on-deep"],
    className: "text-ink-secondary-on-deep",
    use: "Secondary text on dark grounds",
    pairs: on("--color-text-secondary-on-deep", [deep, band]),
  },
  {
    token: "color.text.highlightOnDeep",
    cssVars: ["--color-text-highlight-on-deep"],
    className: "text-ink-highlight-on-deep",
    use: "One key figure per page, on dark grounds only",
    pairs: on("--color-text-highlight-on-deep", [deep, band, "--color-ref-ink-950"]),
  },
  {
    token: "color.link",
    cssVars: ["--color-link"],
    className: "text-link",
    use: "Inline links on light grounds, always underlined",
    pairs: on("--color-link", [page, surface, warm, cool, subtle]),
  },
  {
    token: "color.link.onDeep",
    cssVars: ["--color-link-on-deep"],
    className: "text-link-on-deep",
    use: "Links on dark grounds, underlined",
    pairs: on("--color-link-on-deep", [deep]),
  },
  // Actions
  {
    token: "color.action.primary.bg",
    cssVars: ["--color-action-primary-bg"],
    className: "bg-action-primary",
    use: "Primary button fill",
    pairs: [
      { fg: "--color-action-primary-fg", bg: "--color-action-primary-bg", use: "text" },
      { fg: "--color-action-primary-bg", bg: page, use: "non-text" },
    ],
  },
  {
    token: "color.action.primary.fg",
    cssVars: ["--color-action-primary-fg"],
    className: "text-action-primary-fg",
    use: "Primary button label",
    pairs: on("--color-action-primary-fg", ["--color-action-primary-bg"]),
  },
  {
    token: "color.action.primary.borderOnDeep",
    cssVars: ["--color-action-primary-border-on-deep"],
    className: "border-action-primary-edge",
    use: "1px border on the red button over Navy or Spruce (P5). The class resolves to transparent on light surfaces.",
    pairs: on("--color-action-primary-border-on-deep", [deep, band], "non-text"),
    proposed: true,
  },
  {
    token: "color.action.secondary.border",
    cssVars: ["--color-action-secondary-border"],
    className: "border-action-secondary",
    use: "2px outline button on light grounds",
    pairs: on("--color-action-secondary-border", [page], "non-text"),
  },
  {
    token: "color.action.secondary.borderOnDeep",
    cssVars: ["--color-action-secondary-border-on-deep"],
    className: "border-action-secondary-on-deep",
    use: "2px outline button on dark grounds",
    pairs: on("--color-action-secondary-border-on-deep", [deep], "non-text"),
  },
  // Borders, focus, feedback, decoration
  {
    token: "color.border.input",
    cssVars: ["--color-border-input"],
    className: "border-input",
    use: "Input and checkbox borders (3:1 non-text)",
    pairs: on("--color-border-input", [surface, subtle], "non-text"),
  },
  {
    token: "color.focus.inner",
    cssVars: ["--color-ref-ink-950", paper],
    className: "(base style, per surface)",
    use: "Inner ring, 2px (P4). Ink on light, Paper on dark.",
    pairs: [
      { fg: "--color-ref-ink-950", bg: page, use: "non-text" },
      { fg: paper, bg: deep, use: "non-text" },
    ],
    proposed: true,
  },
  {
    token: "color.focus.outer",
    cssVars: ["--color-focus-outer"],
    className: "(base style)",
    use: "Outer ring, 3px (P4). On light grounds amber is decorative only; the inner ring carries the contrast.",
    pairs: [
      ...on("--color-focus-outer", [deep, band], "non-text"),
      ...on("--color-focus-outer", [page, surface], "decorative"),
    ],
    proposed: true,
  },
  {
    token: "color.feedback.error",
    cssVars: ["--color-feedback-error"],
    className: "text-error",
    use: "Error text and icons, always with an icon and text",
    pairs: on("--color-feedback-error", [page, surface]),
  },
  {
    token: "color.feedback.success",
    cssVars: ["--color-feedback-success"],
    className: "text-success",
    use: "Success text and icons, with an icon and text",
    pairs: on("--color-feedback-success", [page, cool]),
  },
  {
    token: "color.decor.aurora",
    cssVars: ["--color-decor-aurora"],
    className: "border-decor-aurora",
    use: "Decoration only: thin rules, the edge of the sun glow on dark grounds. Never text, never on light grounds.",
    pairs: on("--color-decor-aurora", [band, deep, page], "decorative"),
  },
  {
    token: "color.border.accent",
    cssVars: ["--color-border-accent"],
    className: "border-rule-accent",
    use: "3px left rule on KeyTakeaways and pull quotes",
    pairs: on("--color-border-accent", [page, surface], "non-text"),
    proposed: true,
  },
];

export const componentTokens: SemanticToken[] = [
  {
    token: "panel.form.bg",
    cssVars: ["--panel-form-bg"],
    className: "bg-panel-form",
    use: "The team-builder panel inside the Spruce band",
    pairs: [
      ...under("--panel-form-bg", [ink, "--color-text-meta"]),
      ...under("--panel-form-bg", ["--color-border-input", "--color-action-primary-bg"], "non-text"),
    ],
    proposed: true,
  },
  {
    token: "panel.attribution.bg",
    cssVars: ["--panel-attribution-bg"],
    className: "bg-panel-attribution",
    use: "The “Adapted from Helios Solutions” panel on articles",
    pairs: under("--panel-attribution-bg", [ink, "--color-link"]),
    proposed: true,
  },
  {
    token: "panel.takeaways.bg",
    cssVars: ["--panel-takeaways-bg"],
    className: "bg-panel-takeaways",
    use: "The KeyTakeaways panel",
    pairs: under("--panel-takeaways-bg", [ink]),
    proposed: true,
  },
  {
    token: "strip.prototype.bg",
    cssVars: ["--strip-prototype-bg"],
    className: "bg-strip-prototype",
    use: "The “Prototype with demo content” strip",
    pairs: under("--strip-prototype-bg", ["--color-text-meta"]),
    proposed: true,
  },
];

/* Literal class names, so Tailwind finds them when it scans this file. */
export const spacingScale = [
  { token: "space.4", className: "w-4" },
  { token: "space.8", className: "w-8" },
  { token: "space.12", className: "w-12" },
  { token: "space.16", className: "w-16" },
  { token: "space.24", className: "w-24" },
  { token: "space.32", className: "w-32" },
  { token: "space.48", className: "w-48" },
  { token: "space.64", className: "w-64" },
  { token: "space.96", className: "w-96" },
] as const;

export const radiusScale = [
  { token: "radius.tag", cssVar: "--radius-tag", className: "rounded-tag" },
  { token: "radius.control", cssVar: "--radius-control", className: "rounded-control" },
  { token: "radius.panel", cssVar: "--radius-panel", className: "rounded-panel" },
] as const;
