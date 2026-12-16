import type { ReactNode } from "react";
import {
  ArrowLink,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  Container,
  Input,
  RadioGroup,
  Section,
  Select,
  TagList,
  Textarea,
  TextLink,
  type Ground,
  type Tone,
} from "@/components/ui";

/*
 * Style guide, step 3: every component variant and state, in English and
 * Finnish, on light and dark grounds. Finnish strings are [FI review].
 * Hover, active and focus are shown as previews (inert, not focusable);
 * the live samples next to them respond to the mouse and the keyboard.
 */

type Lang = "en" | "fi";

const t = {
  en: {
    name: "English",
    button: "Build your team",
    sending: "Sending…",
    linkButton: "See references",
    arrow: "See all references",
    inlineBefore: "Read the ",
    inlineLink: "privacy notice",
    inlineAfter: " before you send your details.",
    tags: ["Healthcare", "Public sector", "Data and AI"],
    cardEyebrow: "Healthcare",
    cardTitle: "Patient records with Nordic e-ID login",
    cardText: "[Demo] Reference card. The full story lives once on heliossolutions.co.",
    cardLink: "Read the story",
    card2Title: "A second reference, without an image",
    card3Title: "A card without a link is not clickable",
  },
  fi: {
    name: "Suomi",
    button: "Ohjelmistokehityspalvelut",
    sending: "Lähetetään…",
    linkButton: "Katso referenssit",
    arrow: "Katso kaikki referenssit",
    inlineBefore: "Lue ",
    inlineLink: "tietosuojaseloste",
    inlineAfter: " ennen kuin lähetät tietosi.",
    tags: ["Terveydenhuolto", "Julkinen sektori", "Ohjelmistokehityspalvelut"],
    cardEyebrow: "Terveydenhuolto",
    cardTitle: "Potilastiedot ja pohjoismainen e-tunnistautuminen",
    cardText: "[Demo] Referenssikortti. Koko tarina on heliossolutions.co-sivustolla.",
    cardLink: "Lue tarina",
    card2Title: "Ohjelmistokehityspalvelut terveydenhuollon organisaatioille",
    card3Title: "Kortti ilman linkkiä ei ole klikattava",
  },
} as const;

/* ------------------------------------------------------------------ */

function metaClass(tone: Tone) {
  return tone === "dark" ? "text-ink-secondary-on-deep" : "text-ink-meta";
}

function Sample({
  caption,
  tone,
  preview = false,
  lang,
  children,
}: {
  caption: string;
  tone: Tone;
  preview?: boolean;
  lang?: Lang;
  children: ReactNode;
}) {
  return (
    <div className="grid min-w-0 content-start justify-items-start gap-8">
      <p className={`text-ui font-regular ${metaClass(tone)}`}>
        {caption}
        {preview && " (preview)"}
      </p>
      <div lang={lang} inert={preview} className="max-w-full min-w-0">
        {children}
      </div>
    </div>
  );
}

function SubHeading({ children, tone }: { children: ReactNode; tone: Tone }) {
  return (
    <h4 className={`mt-32 mb-16 text-ui ${tone === "dark" ? "text-ink-on-deep" : "text-ink"}`}>
      {children}
    </h4>
  );
}

const sampleGrid = "grid grid-cols-1 gap-24 sm:grid-cols-2 lg:grid-cols-3";
const sampleGrid2 = "grid grid-cols-1 gap-24 sm:grid-cols-2";

/* ------------------------------------------------------------------ */
/* Buttons                                                            */
/* ------------------------------------------------------------------ */

function ButtonStates({
  variant,
  tone,
  lang,
}: {
  variant: "primary" | "secondary";
  tone: Tone;
  lang: Lang;
}) {
  const s = t[lang];
  const common = { variant, tone } as const;
  return (
    <div className={sampleGrid}>
      <Sample caption="Default" tone={tone} lang={lang}>
        <Button {...common}>{s.button}</Button>
      </Sample>
      <Sample caption="Hover" tone={tone} lang={lang} preview>
        <Button {...common} data-preview="hover">
          {s.button}
        </Button>
      </Sample>
      <Sample caption="Active" tone={tone} lang={lang} preview>
        <Button {...common} data-preview="active">
          {s.button}
        </Button>
      </Sample>
      <Sample caption="Focus" tone={tone} lang={lang} preview>
        <Button {...common} data-focus-preview="">
          {s.button}
        </Button>
      </Sample>
      <Sample caption="Disabled" tone={tone} lang={lang}>
        <Button {...common} disabled>
          {s.button}
        </Button>
      </Sample>
      <Sample caption="Loading" tone={tone} lang={lang}>
        <Button {...common} loading loadingLabel={s.sending}>
          {s.button}
        </Button>
      </Sample>
      <Sample caption="As a link" tone={tone} lang={lang}>
        <Button {...common} href="#components">
          {s.linkButton}
        </Button>
      </Sample>
    </div>
  );
}

function ButtonMatrix({ tone }: { tone: Tone }) {
  return (
    <>
      {(["en", "fi"] as const).map((lang) => (
        <div key={lang}>
          <SubHeading tone={tone}>Primary, {t[lang].name}</SubHeading>
          <ButtonStates variant="primary" tone={tone} lang={lang} />
          <SubHeading tone={tone}>Secondary, {t[lang].name}</SubHeading>
          <ButtonStates variant="secondary" tone={tone} lang={lang} />
        </div>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Links and tags                                                     */
/* ------------------------------------------------------------------ */

function LinksAndTags({ tone }: { tone: Tone }) {
  return (
    <>
      {(["en", "fi"] as const).map((lang) => {
        const s = t[lang];
        return (
          <div key={lang}>
            <SubHeading tone={tone}>Links and tags, {s.name}</SubHeading>
            <div className={sampleGrid}>
              <Sample caption="Inline link" tone={tone} lang={lang}>
                <p className="text-body">
                  {s.inlineBefore}
                  <TextLink href="#links" tone={tone}>
                    {s.inlineLink}
                  </TextLink>
                  {s.inlineAfter}
                </p>
              </Sample>
              <Sample caption="Inline link, hover" tone={tone} lang={lang} preview>
                <TextLink href="#links" tone={tone} data-preview="hover">
                  {s.inlineLink}
                </TextLink>
              </Sample>
              <Sample caption="Inline link, focus" tone={tone} lang={lang} preview>
                <TextLink href="#links" tone={tone} data-focus-preview="">
                  {s.inlineLink}
                </TextLink>
              </Sample>
              <Sample caption="Tags" tone={tone} lang={lang}>
                <TagList tags={[...s.tags]} tone={tone} label="Industries" />
              </Sample>
              <Sample caption="Arrow link" tone={tone} lang={lang}>
                <ArrowLink href="#links" tone={tone}>
                  {s.arrow}
                </ArrowLink>
              </Sample>
              <Sample caption="Arrow link, hover" tone={tone} lang={lang} preview>
                <ArrowLink href="#links" tone={tone} data-preview="hover">
                  {s.arrow}
                </ArrowLink>
              </Sample>
              <Sample caption="Arrow link, focus" tone={tone} lang={lang} preview>
                <ArrowLink href="#links" tone={tone} data-focus-preview="">
                  {s.arrow}
                </ArrowLink>
              </Sample>
            </div>
          </div>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Cards                                                              */
/* ------------------------------------------------------------------ */

function MediaPlaceholder() {
  return <div aria-hidden="true" className="aspect-video bg-surface-cool" />;
}

function CardRow({ lang, tone }: { lang: Lang; tone: Tone }) {
  const s = t[lang];
  const link = { href: "#cards", label: s.cardLink };
  return (
    <>
      <SubHeading tone={tone}>Cards, {s.name}</SubHeading>
      <ul className="grid grid-cols-1 gap-24 md:grid-cols-2 lg:grid-cols-4">
        <li>
          <Card
            lang={lang}
            titleAs="h5"
            media={<MediaPlaceholder />}
            eyebrow={s.cardEyebrow}
            title={s.cardTitle}
            link={link}
            footer={<TagList tags={s.tags.slice(0, 2)} label="Industries" />}
          >
            {s.cardText}
          </Card>
        </li>
        <li>
          <Card lang={lang} titleAs="h5" eyebrow={s.cardEyebrow} title={s.card2Title} link={link}>
            {s.cardText}
          </Card>
        </li>
        <li inert>
          <Card
            lang={lang}
            titleAs="h5"
            eyebrow={`${s.cardEyebrow} · focus (preview)`}
            title={s.cardTitle}
            link={link}
            focusPreview
          >
            {s.cardText}
          </Card>
        </li>
        <li>
          <Card lang={lang} titleAs="h5" eyebrow={s.cardEyebrow} title={s.card3Title}>
            {s.cardText}
          </Card>
        </li>
      </ul>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Form fields                                                        */
/* ------------------------------------------------------------------ */

const f = {
  en: {
    title: "Form fields, English",
    name: "Full name",
    email: "Work email",
    emailError: "Enter a work email, like name@company.fi",
    phone: "Phone",
    phoneHint: "Include the country code.",
    company: "Company",
    disabled: "Reference number",
    country: "Country",
    countryPlaceholder: "Choose a country",
    countries: ["Finland", "Sweden", "Norway", "Denmark", "Other"],
    message: "Message",
    messageHint: "Up to 2,000 characters.",
    size: "Team size",
    sizeError: "Choose a team size",
    sizes: ["1 to 2", "3 to 5", "6 to 10", "More than 10"],
    roles: "Roles",
    roleList: ["Business analyst", "Backend developer", "Tester"],
    privacyBefore: "I have read the ",
    privacy: "privacy notice",
    privacyError: "Confirm that you have read the privacy notice",
    marketing: "Send me news from Nordic Helios",
    marketingHint: "Optional. You can unsubscribe at any time.",
    long: "Ohjelmistokehityspalvelut",
    send: "Send",
  },
  fi: {
    title: "Form fields, Suomi",
    name: "Koko nimi",
    email: "Työsähköposti",
    emailError: "Anna työsähköposti, esimerkiksi nimi@yritys.fi",
    phone: "Puhelin",
    phoneHint: "Lisää maatunnus.",
    company: "Yritys",
    disabled: "Viitenumero",
    country: "Maa",
    countryPlaceholder: "Valitse maa",
    countries: ["Suomi", "Ruotsi", "Norja", "Tanska", "Muu"],
    message: "Viesti",
    messageHint: "Enintään 2 000 merkkiä.",
    size: "Tiimin koko",
    sizeError: "Valitse tiimin koko",
    sizes: ["1–2", "3–5", "6–10", "Yli 10"],
    roles: "Roolit",
    roleList: ["Liiketoiminta-analyytikko", "Taustajärjestelmäkehittäjä", "Testaaja"],
    privacyBefore: "Olen lukenut ",
    privacy: "tietosuojaselosteen",
    privacyError: "Vahvista, että olet lukenut tietosuojaselosteen",
    marketing: "Lähettäkää minulle Nordic Heliosin uutisia",
    marketingHint: "Vapaaehtoinen. Voit perua tilauksen milloin tahansa.",
    long: "Ohjelmistokehityspalvelut",
    send: "Lähetä",
  },
} as const;

function options(values: readonly string[]) {
  return values.map((v) => ({ value: v, label: v }));
}

function FormPanel({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const s = f[lang];
  const p = `${lang}${compact ? "-c" : ""}`;
  return (
    <div
      lang={lang}
      data-surface="light"
      className="grid min-w-0 gap-24 rounded-panel bg-panel-form p-24 text-ink"
    >
      <h4 className="text-h3 text-ink-brand">
        {compact ? `${s.title}, white panel on Navy` : s.title}
      </h4>
      <p className="text-ui font-regular text-ink-meta">
        <span aria-hidden="true">* </span>
        {lang === "fi" ? "Pakollinen tieto" : "Required"}
      </p>
      <Input id={`${p}-name`} label={s.name} required autoComplete="name" />
      <Input
        id={`${p}-email`}
        label={s.email}
        type="email"
        required
        autoComplete="email"
        defaultValue={lang === "fi" ? "nimi@yritys" : "name@company"}
        error={s.emailError}
      />
      {!compact && (
        <>
          <Input
            id={`${p}-phone`}
            label={s.phone}
            type="tel"
            autoComplete="tel"
            hint={s.phoneHint}
          />
          <Input id={`${p}-disabled`} label={s.disabled} disabled defaultValue="XX-0000" />
          <Select
            id={`${p}-country`}
            label={s.country}
            required
            placeholder={s.countryPlaceholder}
            options={options(s.countries)}
            defaultValue=""
          />
          <Textarea id={`${p}-message`} label={s.message} hint={s.messageHint} maxLength={2000} />
          <RadioGroup
            id={`${p}-size`}
            name={`${p}-size`}
            legend={s.size}
            required
            options={options(s.sizes)}
            error={s.sizeError}
          />
          <CheckboxGroup
            id={`${p}-roles`}
            name={`${p}-roles`}
            legend={s.roles}
            options={options(s.roleList)}
            defaultValue={[s.roleList[1]]}
          />
          <Checkbox
            id={`${p}-privacy`}
            required
            label={
              <>
                {s.privacyBefore}
                <TextLink href="#forms">{s.privacy}</TextLink>
              </>
            }
            error={s.privacyError}
          />
          <Checkbox id={`${p}-marketing`} label={s.marketing} hint={s.marketingHint} />
          <div className="grid gap-16 border-t border-input pt-24">
            <p className="text-ui font-regular text-ink-meta">Focus (preview)</p>
            <div inert className="grid gap-16">
              <Input id={`${p}-focus`} label={s.company} data-focus-preview="" readOnly />
              <RadioGroup
                id={`${p}-focus-size`}
                name={`${p}-focus-size`}
                legend={s.size}
                options={options(s.sizes.slice(0, 2))}
                focusPreviewValue={s.sizes[0]}
              />
            </div>
          </div>
        </>
      )}
      <div>
        <Button>{s.send}</Button>
      </div>
    </div>
  );
}

function NarrowColumn() {
  return (
    <div lang="fi" className="grid max-w-[18rem] gap-16 border border-dashed border-input">
      <Button>{t.fi.button}</Button>
      <Button variant="secondary">{t.fi.button}</Button>
      <ArrowLink href="#components">{t.fi.arrow}</ArrowLink>
      <TagList tags={[t.fi.button]} label="Industries" />
      <div data-surface="light" className="rounded-panel bg-panel-form p-16">
        <Input id="narrow-long" label={f.fi.long} required hint={f.fi.long} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

const grounds: { ground: Ground; label: string; className: string }[] = [
  { ground: "paper", label: "Paper", className: "bg-surface-page" },
  { ground: "birch", label: "Birch", className: "bg-surface-warm" },
  { ground: "frost", label: "Frost", className: "bg-surface-cool" },
  { ground: "navy", label: "Navy", className: "bg-surface-deep" },
  { ground: "spruce", label: "Spruce (one band per page)", className: "bg-surface-band-accent" },
];

function Intro({ children }: { children: ReactNode }) {
  return <p className="mb-24 max-w-measure text-ink-secondary">{children}</p>;
}

export function ComponentsSection() {
  return (
    <>
      <Section id="components" ground="paper" aria-labelledby="components-title">
        <Container>
          <h2 id="components-title" className="mb-24">
            Components
          </h2>
          <Intro>
            Step 3 components from <code>src/components/ui/</code>, built on Tier 2 tokens only.
            Each state is shown in English and Finnish. Hover, active and focus samples are
            previews; the other samples are live. Finnish strings are <code>[FI review]</code>.
          </Intro>

          <h3 id="buttons" className="mt-48 mb-8">
            Buttons on Paper
          </h3>
          <Intro>
            Primary is Helios Red, secondary is a Navy outline. Hover underlines the label: the
            darker red hover token and the pressed style are <code>[Verify]</code> in PRD 4.3.4.
            Disabled is not used by the team-builder, which validates on press (6.4.3).
          </Intro>
          <ButtonMatrix tone="light" />

          <h3 className="mt-48 mb-8">Narrow column, 288px</h3>
          <Intro>
            A 320px screen minus two 16px gutters. &ldquo;Ohjelmistokehityspalvelut&rdquo; in a
            button, an arrow link, a tag and a label wraps or hyphenates and never truncates (PRD
            4.4.3).
          </Intro>
          <NarrowColumn />
        </Container>
      </Section>

      <Section ground="navy" aria-labelledby="buttons-navy">
        <Container>
          <h3 id="buttons-navy" className="mb-8">
            Buttons on Navy
          </h3>
          <p className="mb-8 max-w-measure text-ink-secondary-on-deep">
            With <code>tone=&quot;dark&quot;</code> the primary button gets the 1px Paper border
            (P5) and the focus ring turns Paper and Amber.
          </p>
          <ButtonMatrix tone="dark" />
        </Container>
      </Section>

      <Section ground="spruce" aria-labelledby="buttons-spruce">
        <Container>
          <h3 id="buttons-spruce" className="mb-8">
            Buttons on Spruce, and on a White panel inside Spruce
          </h3>
          <div className="grid gap-24 lg:grid-cols-2">
            <div className={sampleGrid2}>
              <Sample caption="Primary" tone="dark">
                <Button tone="dark">{t.en.button}</Button>
              </Sample>
              <Sample caption="Secondary" tone="dark" lang="fi">
                <Button tone="dark" variant="secondary">
                  {t.fi.button}
                </Button>
              </Sample>
              <Sample caption="Primary, focus" tone="dark" preview>
                <Button tone="dark" data-focus-preview="">
                  {t.en.button}
                </Button>
              </Sample>
            </div>
            <div data-surface="light" className="rounded-panel bg-panel-form p-24 text-ink">
              <div className={sampleGrid2}>
                <Sample caption="Primary, no border" tone="light">
                  <Button>{t.en.button}</Button>
                </Sample>
                <Sample caption="Secondary" tone="light" lang="fi">
                  <Button variant="secondary">{t.fi.button}</Button>
                </Sample>
                <Sample caption="Primary, focus" tone="light" preview>
                  <Button data-focus-preview="">{t.en.button}</Button>
                </Sample>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="links" ground="paper" aria-labelledby="links-title">
        <Container>
          <h3 id="links-title" className="mb-8">
            Links and tags on Paper
          </h3>
          <Intro>Links are always underlined: Signal Teal on light grounds, Paper on dark.</Intro>
          <LinksAndTags tone="light" />
        </Container>
      </Section>

      <Section ground="navy" aria-labelledby="links-navy">
        <Container>
          <h3 id="links-navy" className="mb-8">
            Links and tags on Navy
          </h3>
          <LinksAndTags tone="dark" />
        </Container>
      </Section>

      <Section id="cards" ground="birch" aria-labelledby="cards-title">
        <Container>
          <h3 id="cards-title" className="mb-8">
            Cards on Birch
          </h3>
          <Intro>
            White surface, 8px radius. A linked card has one link, and the whole card takes the
            click. The focus ring goes around the card. A card without a link is static.
          </Intro>
          <CardRow lang="en" tone="light" />
          <CardRow lang="fi" tone="light" />
        </Container>
      </Section>

      <Section ground="navy" aria-labelledby="cards-navy">
        <Container>
          <h3 id="cards-navy" className="mb-8">
            Cards on Navy
          </h3>
          <p className="max-w-measure text-ink-secondary-on-deep">
            A card is a light surface, so its focus ring stays Ink and Amber on a dark ground.
          </p>
          <CardRow lang="en" tone="dark" />
          <CardRow lang="fi" tone="dark" />
        </Container>
      </Section>

      <Section
        id="layout"
        ground="paper"
        aria-labelledby="layout-title"
        spacing="none"
        className="pt-64 lg:pt-96"
      >
        <Container>
          <h3 id="layout-title" className="mb-8">
            Container and Section
          </h3>
          <Intro>
            Container: 1200px max width with a <code>max(5vw, 16px)</code> gutter. Section: ground
            colour and section spacing, <code>space.64</code> below lg and <code>space.96</code>{" "}
            from lg. The dashed box is the container&apos;s content area.
          </Intro>
        </Container>
      </Section>
      {grounds.map((g) => (
        <Section key={g.ground} ground={g.ground} aria-label={`Section, ${g.label}`}>
          <Container>
            <div className="border border-dashed border-current p-16 text-ui">
              <p>{g.label}</p>
              <p className="font-regular">
                <code>{`<Section ground="${g.ground}">`}</code> · <code>{g.className}</code>
              </p>
            </div>
          </Container>
        </Section>
      ))}

      <Section id="forms" ground="frost" aria-labelledby="forms-title">
        <Container>
          <h3 id="forms-title" className="mb-8">
            Form fields on a White panel
          </h3>
          <Intro>
            Labels are linked to their controls, hints and errors are linked with{" "}
            <code>aria-describedby</code>, and errors sit in a polite live region with an icon and
            text. Fields always sit on a White panel (PRD 4.3.3 surface rule).
          </Intro>
          <div className="grid gap-24 lg:grid-cols-2">
            <FormPanel lang="en" />
            <FormPanel lang="fi" />
          </div>
        </Container>
      </Section>

      <Section ground="navy" aria-labelledby="forms-navy">
        <Container>
          <h3 id="forms-navy" className="mb-24">
            Form fields inside a Navy band
          </h3>
          <div className="grid gap-24 lg:grid-cols-2">
            <FormPanel lang="en" compact />
            <FormPanel lang="fi" compact />
          </div>
        </Container>
      </Section>
    </>
  );
}
