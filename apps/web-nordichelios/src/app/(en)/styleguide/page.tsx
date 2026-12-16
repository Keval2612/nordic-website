import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contrastRatio, formatRatio, minimumFor, type PairUse } from "@/lib/contrast";
import { readTokens } from "@/lib/read-tokens";
import {
  componentTokens,
  heliosBase,
  nordicTouch,
  radiusScale,
  refNames,
  semanticTokens,
  spacingScale,
  type RefSwatch,
  type SemanticToken,
} from "./data";
import { ComponentsSection } from "./components-section";

/*
 * Style guide (steps 2 and 3). English, with Finnish samples. Noindex, not linked from any nav.
 * Every hex value is read from src/styles/tokens.css and every ratio is
 * calculated with the WCAG formula when the page is built.
 */

export const metadata: Metadata = {
  title: "Style guide · Nordic Helios (prototype)",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const tokens = readTokens();

function nameOf(cssVar: string): string {
  return refNames[tokens.ref(cssVar)] ?? cssVar;
}

function remToPx(value: string): string {
  const rem = /^([\d.]+)rem$/.exec(value);
  return rem ? `${Number(rem[1]) * 16}px` : value;
}

/* ------------------------------------------------------------------ */

function Verdict({ ratio, use }: { ratio: number; use: PairUse }) {
  const min = minimumFor[use];
  if (min === null) return <span className="text-ink-meta">decorative</span>;
  const pass = ratio >= min;
  return (
    <span className={`whitespace-nowrap ${pass ? "text-success" : "text-error"}`}>
      <span aria-hidden="true">{pass ? "✓ " : "✕ "}</span>
      {pass ? "pass" : "fails"} {use === "text" ? "4.5" : "3"}:1
    </span>
  );
}

function PairLine({ fg, bg, use }: { fg: string; bg: string; use: PairUse }) {
  const ratio = contrastRatio(tokens.hex(fg), tokens.hex(bg));
  return (
    <li className="flex flex-wrap gap-x-8">
      <span className="whitespace-nowrap">
        {nameOf(fg)} on {nameOf(bg)}
      </span>
      <span className="font-semibold whitespace-nowrap tabular-nums">{formatRatio(ratio)}</span>
      <Verdict ratio={ratio} use={use} />
    </li>
  );
}

function Section({
  id,
  title,
  ground = "paper",
  children,
}: {
  id: string;
  title: string;
  ground?: "paper" | "birch" | "frost" | "navy" | "spruce";
  children: ReactNode;
}) {
  return (
    <section id={id} data-ground={ground} aria-labelledby={`${id}-title`} className="py-48">
      <div className="mx-auto max-w-page px-gutter">
        <h2 id={`${id}-title`} className="mb-24">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Colour                                                             */
/* ------------------------------------------------------------------ */

function RefSwatchCard({ swatch, proposed }: { swatch: RefSwatch; proposed: boolean }) {
  const hex = tokens.hex(swatch.cssVar);
  const onWhite = contrastRatio(hex, tokens.hex("--color-ref-white"));
  const onInk = contrastRatio(hex, tokens.hex("--color-ref-ink-950"));
  return (
    <li data-surface="light" className="overflow-hidden rounded-panel border border-input bg-surface">
      <div
        className="h-96 border-b border-input"
        style={{ backgroundColor: `var(${swatch.cssVar})` }}
        aria-hidden="true"
      />
      <div className="p-16 text-ui">
        <p className="text-body font-semibold">
          {swatch.label}
          {proposed && <span className="ml-8 text-ui font-regular text-ink-meta">Proposed</span>}
        </p>
        <p className="font-regular tabular-nums">{hex}</p>
        <p className="font-regular text-ink-meta">
          <code>{swatch.token}</code>
        </p>
        <ul className="mt-8 font-regular">
          <li className="flex flex-wrap gap-x-8">
            <span>White text</span>
            <span className="font-semibold tabular-nums">{formatRatio(onWhite)}</span>
            <Verdict ratio={onWhite} use="text" />
          </li>
          <li className="flex flex-wrap gap-x-8">
            <span>Ink text</span>
            <span className="font-semibold tabular-nums">{formatRatio(onInk)}</span>
            <Verdict ratio={onInk} use="text" />
          </li>
        </ul>
        {swatch.note && <p className="mt-8 font-regular text-ink-meta">{swatch.note}</p>}
      </div>
    </li>
  );
}

function SwatchGrid({ swatches, proposed }: { swatches: RefSwatch[]; proposed: boolean }) {
  return (
    <ul className="grid gap-16 sm:grid-cols-2 lg:grid-cols-4">
      {swatches.map((s) => (
        <RefSwatchCard key={s.cssVar} swatch={s} proposed={proposed} />
      ))}
    </ul>
  );
}

/*
 * One grid per token row, so it reflows instead of scrolling sideways.
 *   below md: swatch, then token, hex, use and contrast stacked
 *   md:       swatch | token, hex, use | contrast
 *   lg:       swatch | token | hex | use | contrast, with a column header
 * Field labels are visible until lg, then screen-reader only, so every
 * value keeps its label at every width.
 */
const rowGrid =
  "grid grid-cols-[3rem_minmax(0,1fr)] gap-x-16 gap-y-8 md:grid-cols-[3rem_minmax(0,1fr)_18rem] lg:grid-cols-[3rem_14rem_5.5rem_minmax(0,1fr)_18rem]";

function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="block text-ink-meta lg:sr-only">{children}</span>;
}

function SemanticList({ rows, label }: { rows: SemanticToken[]; label: string }) {
  return (
    <div data-surface="light" className="rounded-panel border border-input bg-surface text-ui font-regular">
      <div aria-hidden="true" className={`hidden border-b border-input p-16 font-semibold lg:grid ${rowGrid}`}>
        <span>Swatch</span>
        <span>Token and class</span>
        <span>Hex</span>
        <span>Use</span>
        <span>Contrast (calculated)</span>
      </div>
      <ul aria-label={label}>
        {rows.map((row) => (
          <li key={row.token} className={`border-b border-input p-16 last:border-b-0 ${rowGrid}`}>
            <div
              aria-hidden="true"
              className="col-start-1 row-start-1 flex h-48 w-48 overflow-hidden rounded-control border border-input"
            >
              {row.cssVars.map((v) => (
                <span key={v} className="block flex-1" style={{ backgroundColor: `var(${v})` }} />
              ))}
            </div>
            <div className="col-start-2 wrap-anywhere">
              <code className="font-semibold">{row.token}</code>
              {row.proposed && <span className="ml-8 text-ink-meta">Proposed</span>}
              <code className="block text-ink-meta">{row.className}</code>
            </div>
            <div className="col-start-2 tabular-nums lg:col-start-3 lg:row-start-1">
              <FieldLabel>Hex</FieldLabel>
              {row.cssVars.map((v) => tokens.hex(v)).join(" / ")}
            </div>
            <div className="col-start-2 lg:col-start-4 lg:row-start-1">
              <FieldLabel>Use</FieldLabel>
              {row.use}
            </div>
            <div className="col-start-2 md:col-start-3 md:row-span-3 md:row-start-1 lg:col-start-5 lg:row-span-1">
              <FieldLabel>Contrast (calculated)</FieldLabel>
              <ul>
                {row.pairs.map((p) => (
                  <PairLine key={`${p.fg}${p.bg}`} {...p} />
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                         */
/* ------------------------------------------------------------------ */

type TypeRow = {
  name: string;
  className: string;
  spec: string;
  sample: string;
};

function typeSpec(size: string, lineHeight: string, tracking: string, weight: string): string {
  return `${remToPx(tokens.raw(size))} / ${tokens.raw(lineHeight)}, tracking ${tokens.raw(
    tracking,
  )}, weight ${tokens.raw(weight)}`;
}

const typeRows: TypeRow[] = [
  {
    name: "Display (H1), desktop",
    className: "font-display text-display",
    spec: typeSpec(
      "--type-display-size",
      "--type-display-line-height",
      "--tracking-tight",
      "--font-weight-semibold",
    ),
    sample: "One promise per page",
  },
  {
    name: "Display (H1), mobile",
    className: "font-display text-display-mobile",
    spec: typeSpec(
      "--type-display-mobile-size",
      "--type-display-line-height",
      "--tracking-tight",
      "--font-weight-semibold",
    ),
    sample: "One promise per page",
  },
  {
    name: "Heading (H2)",
    className: "font-display text-h2",
    spec: typeSpec("--type-h2-size", "--type-h2-line-height", "--tracking-tight", "--font-weight-semibold"),
    sample: "Big sentence-case type with space",
  },
  {
    name: "Heading (H3)",
    className: "font-display text-h3",
    spec: typeSpec("--type-h3-size", "--type-h3-line-height", "--tracking-snug", "--font-weight-semibold"),
    sample: "Real people and offices",
  },
  {
    name: "Body",
    className: "font-sans text-body max-w-measure",
    spec: `${typeSpec(
      "--type-body-size",
      "--type-body-line-height",
      "--tracking-normal",
      "--font-weight-regular",
    )}, max ${tokens.raw("--type-body-measure")}`,
    sample:
      "Body text is Inter at 17px with a line height of 1.6. Lines stop at about 70 characters, so a paragraph stays easy to read on a wide screen. This sentence runs long on purpose to show the measure.",
  },
  {
    name: "UI, labels",
    className: "font-sans text-ui",
    spec: typeSpec("--type-ui-size", "--type-ui-line-height", "--tracking-normal", "--font-weight-semibold"),
    sample: "Engagement type",
  },
  {
    name: "Buttons",
    className: "font-sans text-button",
    spec: typeSpec(
      "--type-button-size",
      "--type-button-line-height",
      "--tracking-normal",
      "--font-weight-semibold",
    ),
    sample: "Build your team",
  },
  {
    name: "Proof figures",
    className: "font-display text-proof",
    spec: typeSpec(
      "--type-proof-size",
      "--type-proof-line-height",
      "--tracking-tight",
      "--font-weight-semibold",
    ),
    sample: "XX+",
  },
];

const finnishHeading = "Ohjelmistokehityspalvelut pohjoismaisille yrityksille";

/* ------------------------------------------------------------------ */
/* Focus ring and buttons                                             */
/* ------------------------------------------------------------------ */

type Tone = "light" | "dark";

function Controls({ tone, preview }: { tone: Tone; preview: boolean }) {
  const focusProps = preview ? { "data-focus-preview": "" } : {};
  return (
    <div className="flex flex-wrap items-center gap-16" inert={preview}>
      <button
        type="button"
        {...focusProps}
        className="inline-flex min-h-control items-center rounded-control border border-action-primary-edge bg-action-primary px-24 text-button text-action-primary-fg [--focus-ring-edge:1px]"
      >
        Primary action
      </button>
      <a
        href="#focus"
        {...focusProps}
        className={`text-body underline ${tone === "dark" ? "text-link-on-deep" : "text-link"}`}
      >
        Inline link
      </a>
      <span className="focus-ring-wrap inline-block">
        <input
          type="text"
          aria-label="Sample input"
          placeholder="Input"
          readOnly={preview}
          {...focusProps}
          className="block min-h-control rounded-control border border-input bg-surface px-12 text-body text-ink placeholder:text-ink-meta"
        />
      </span>
    </div>
  );
}

function FocusDemo({
  title,
  tone,
  groundVar,
  className,
  attrs,
}: {
  title: string;
  tone: Tone;
  groundVar: string;
  className: string;
  attrs: Record<string, string>;
}) {
  const ground = tokens.hex(groundVar);
  const innerVar = tone === "dark" ? "--color-ref-nordic-paper" : "--color-ref-ink-950";
  const inner = contrastRatio(tokens.hex(innerVar), ground);
  const outer = contrastRatio(tokens.hex("--color-focus-outer"), ground);
  const edge =
    tone === "dark"
      ? contrastRatio(tokens.hex("--color-action-primary-border-on-deep"), ground)
      : contrastRatio(tokens.hex("--color-action-primary-bg"), ground);
  const text = tone === "dark" ? "text-ink-on-deep" : "text-ink";
  const meta = tone === "dark" ? "text-ink-secondary-on-deep" : "text-ink-meta";

  return (
    <div {...attrs} className={`rounded-panel ${className} ${text}`}>
      <h3 className="mb-8">{title}</h3>
      <ul className={`mb-16 text-ui font-regular ${meta}`}>
        <li>
          Inner ring {nameOf(innerVar)} {formatRatio(inner)} (<Verdict ratio={inner} use="non-text" />)
        </li>
        <li>
          Outer ring Amber {formatRatio(outer)}
          {tone === "light" ? " (decorative on light)" : ""}
        </li>
        <li>
          {tone === "dark"
            ? `Red button gets a 1px Paper border: ${formatRatio(edge)}`
            : `Red button edge, no border needed: ${formatRatio(edge)}`}
        </li>
      </ul>
      <p className={`mb-8 text-ui ${meta}`}>Live: press Tab</p>
      <Controls tone={tone} preview={false} />
      <p className={`mt-24 mb-8 text-ui ${meta}`}>Preview: ring always shown</p>
      <Controls tone={tone} preview />
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default function StyleGuidePage() {
  return (
    <main className="flex-1">
      <header data-ground="paper" className="pt-64 pb-24">
        <div className="mx-auto max-w-page px-gutter">
          <h1>Style guide</h1>
          <p className="mt-16 max-w-measure text-ink-secondary">
            Nordic Helios design tokens from PRD v0.3, sections 4.3 and 4.4. Every hex value is
            read from <code>src/styles/tokens.css</code> and every contrast ratio is calculated
            with the WCAG formula when the page is built. Ratios are rounded down.
          </p>
          <nav aria-label="Style guide sections" className="mt-24">
            <ul className="flex flex-wrap gap-x-24 gap-y-8 text-ui">
              {[
                ["colour", "Colour"],
                ["semantic", "Semantic tokens"],
                ["type", "Type"],
                ["spacing", "Spacing and radius"],
                ["focus", "Focus ring"],
                ["components", "Components"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-link underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <Section id="colour" title="Colour: Tier 1 reference tokens">
        <h3 className="mb-16">Helios base</h3>
        <SwatchGrid swatches={heliosBase} proposed={false} />
        <h3 className="mt-48 mb-16">Nordic touch</h3>
        <p className="mb-16 max-w-measure text-ink-secondary">
          Proposed tokens that stay in the Nordic Helios theme and never enter a shared package
          (PRD 2.4 rule 8). Components never use Tier 1 tokens directly.
        </p>
        <SwatchGrid swatches={nordicTouch} proposed />
      </Section>

      <Section id="semantic" title="Semantic tokens" ground="frost">
        <h3 className="mb-16">Tier 2</h3>
        <SemanticList rows={semanticTokens} label="Tier 2 semantic colour tokens" />
        <h3 className="mt-48 mb-16">Tier 3, component tokens</h3>
        <SemanticList rows={componentTokens} label="Tier 3 component colour tokens" />
      </Section>

      <Section id="type" title="Type">
        <ul className="grid gap-32">
          {typeRows.map((row) => (
            <li key={row.name} className="border-b border-input pb-24">
              <p className="mb-8 text-ui text-ink-meta">
                {row.name} · <code>{row.className}</code> · {row.spec}
              </p>
              <p className={`${row.className} text-balance`}>{row.sample}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-48 mb-8">Finnish heading wrap</h3>
        <p className="mb-24 max-w-measure text-ink-secondary">
          A long Finnish heading with <code>lang=&quot;fi&quot;</code>. The first word is 25
          characters, the longest single word the heading allowance plans for (PRD 4.4.3). It
          wraps with <code>hyphens: auto</code>, then <code>overflow-wrap: anywhere</code> as a last
          resort.
        </p>
        <div className="grid grid-cols-1 gap-32 lg:grid-cols-[21.4375rem_minmax(0,1fr)]">
          <div>
            <p className="mb-8 text-ui text-ink-meta">343px column (375px phone, 16px gutters)</p>
            <div lang="fi" className="grid max-w-[21.4375rem] grid-cols-1 gap-16 border border-dashed border-input">
              <p className="font-display text-display-mobile text-balance">{finnishHeading}</p>
              <p className="font-display text-h2 text-balance">{finnishHeading}</p>
            </div>
          </div>
          <div>
            <p className="mb-8 text-ui text-ink-meta">Full width</p>
            <div lang="fi" className="grid grid-cols-1 gap-16">
              <p className="font-display text-display text-balance">{finnishHeading}</p>
              <p className="font-display text-h2 text-balance">{finnishHeading}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="spacing" title="Spacing and radius" ground="frost">
        <h3 className="mb-16">Spacing scale</h3>
        <ul className="grid gap-12">
          {spacingScale.map((s) => {
            const value = tokens.raw(`--${s.token.replace(".", "-")}`);
            return (
              <li key={s.token} className="flex items-center gap-16 text-ui">
                <code className="w-96 shrink-0">{s.token}</code>
                <span className="w-64 shrink-0 font-regular tabular-nums">{remToPx(value)}</span>
                <span className={`block h-16 bg-surface-deep ${s.className}`} aria-hidden="true" />
              </li>
            );
          })}
        </ul>
        <p className="mt-16 max-w-measure text-ink-secondary">
          Class numbers match token names: <code>p-24</code> is <code>space.24</code>, 24px.
          Tailwind&apos;s default scale is switched off, so off-scale values have no class.
        </p>

        <h3 className="mt-48 mb-16">Radius</h3>
        <ul className="flex flex-wrap gap-24">
          {radiusScale.map((r) => (
            <li key={r.token} className="text-ui">
              <span
                className={`mb-8 block h-96 w-96 border-2 border-action-secondary bg-surface ${r.className}`}
                aria-hidden="true"
              />
              <code>{r.token}</code>
              <span className="block font-regular tabular-nums">{tokens.raw(r.cssVar)}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="focus" title="Focus ring and primary button">
        <p className="mb-24 max-w-measure text-ink-secondary">
          A 2px inner ring with a 2px gap, plus a 3px Sun Amber outer ring (PRD 4.3.3). The inner
          ring and the red button border follow the nearest surface behind the control (PRD
          4.3.4).
        </p>
        <div className="grid gap-24 lg:grid-cols-2">
          <FocusDemo
            title="Paper"
            tone="light"
            groundVar="--color-bg-page"
            className="border border-input bg-surface-page p-24"
            attrs={{ "data-surface": "light" }}
          />
          <FocusDemo
            title="White"
            tone="light"
            groundVar="--color-bg-surface"
            className="border border-input bg-surface p-24"
            attrs={{ "data-surface": "light" }}
          />
        </div>
      </Section>

      <section data-ground="navy" aria-label="Focus ring on Navy" className="bg-surface-deep py-48">
        <div className="mx-auto max-w-page px-gutter">
          <FocusDemo
            title="Navy"
            tone="dark"
            groundVar="--color-bg-deep"
            className=""
            attrs={{}}
          />
        </div>
      </section>

      <section
        data-ground="spruce"
        aria-label="Focus ring on Spruce"
        className="bg-surface-band-accent py-48"
      >
        <div className="mx-auto grid max-w-page gap-24 px-gutter lg:grid-cols-2">
          <FocusDemo
            title="Spruce"
            tone="dark"
            groundVar="--color-bg-band-accent"
            className=""
            attrs={{}}
          />
          <FocusDemo
            title="White panel inside Spruce"
            tone="light"
            groundVar="--panel-form-bg"
            className="bg-panel-form p-24"
            attrs={{ "data-surface": "light" }}
          />
        </div>
      </section>

      <ComponentsSection />
    </main>
  );
}
