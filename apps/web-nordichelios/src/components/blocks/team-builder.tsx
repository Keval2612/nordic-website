"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { INTENT_EVENT } from "@/components/site/site-header";
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Input,
  RadioGroup,
  Select,
  TextLink,
  Textarea,
} from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { FieldError, RequiredMark } from "@/components/ui/field";
import { ErrorIcon } from "@/components/ui/icons";
import type { Intent } from "@/lib/copy";
import { teamBuilderStrings, type StepKey } from "@/lib/content/team-builder";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Team-builder (PRD 6.4). A client island on a static page.
 *
 * - Steps per intent (6.4.2a): team and consulting show 5 steps, general
 *   3, the contact variant 2. The step total updates when the intent
 *   changes and a polite live region announces it.
 * - Each step is a <fieldset> (or groups of them) under a step heading that
 *   takes focus when the step changes (6.4.6).
 * - Validation on blur and on Next or Send (6.4.3). Errors sit under each
 *   field and in an error summary at the top of the step; the summary
 *   takes focus and its links move focus to the field. Buttons are never
 *   disabled.
 * - Send shows "Sending…" for about one second, then an inline success
 *   state with focus on its heading (Proposed, PRD 11.1 P-S16; 6.4.4 has a
 *   thank-you page). Nothing leaves the browser and nothing is stored
 *   (PRD 2.4 rule 4).
 * - The header "How can we help?" chips preset the intent: through the
 *   INTENT_EVENT on the same page, or ?intent= in the URL from another page.
 */

type Values = {
  intent: Intent | "";
  size: string;
  roles: string[];
  topic: string;
  start: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  message: string;
  privacy: boolean;
  marketing: boolean;
};

type FieldKey =
  | "intent"
  | "size"
  | "topic"
  | "start"
  | "name"
  | "email"
  | "company"
  | "phone"
  | "country"
  | "message"
  | "privacy";

const stepFields: Record<StepKey, FieldKey[]> = {
  need: ["intent"],
  team: ["size"],
  consulting: ["topic"],
  timing: ["start"],
  about: ["name", "email", "company", "phone", "country", "message"],
  send: ["privacy"],
};

const MESSAGE_MAX = 2000;

function isIntent(value: unknown): value is Intent {
  return value === "team" || value === "consulting" || value === "general";
}

function stepsFor(variant: "home" | "contact", intent: Values["intent"]): StepKey[] {
  if (variant === "contact") return ["about", "send"];
  if (intent === "general") return ["need", "about", "send"];
  if (intent === "consulting") return ["need", "consulting", "timing", "about", "send"];
  return ["need", "team", "timing", "about", "send"];
}

export function TeamBuilder({
  locale,
  variant = "home",
  messageLabel,
}: {
  locale: Locale;
  variant?: "home" | "contact";
  /** Contact variant label, "How can we help? (optional)" (copy file 4.2). */
  messageLabel?: string;
}) {
  const t = teamBuilderStrings[locale];
  const uid = useId();
  const fieldId = (f: FieldKey) => `${uid}-${f}`;

  const initial: Values = {
    intent: variant === "contact" ? "general" : "",
    size: "",
    roles: [],
    topic: "",
    start: "",
    name: "",
    email: "",
    company: "",
    phone: "",
    country: t.defaultCountry,
    message: "",
    privacy: false,
    marketing: false,
  };

  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [summary, setSummary] = useState<FieldKey[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [live, setLive] = useState("");
  const [focusTarget, setFocusTarget] = useState<"heading" | "summary" | "success" | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const steps = stepsFor(variant, values.intent);
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const isLast = stepIndex >= steps.length - 1;

  /* Move focus after a step change, an error summary or success. */
  useEffect(() => {
    if (!focusTarget) return;
    const el =
      focusTarget === "heading"
        ? headingRef.current
        : focusTarget === "summary"
          ? summaryRef.current
          : successRef.current;
    el?.focus();
    // Clear the request in the next frame (not synchronously in the effect).
    const frame = requestAnimationFrame(() => setFocusTarget(null));
    return () => cancelAnimationFrame(frame);
  }, [focusTarget, stepIndex, status]);

  /* Intent preset from the header chips or the URL. */
  useEffect(() => {
    if (variant === "contact") return;
    const apply = (intent: Intent) => {
      setValues((v) => ({ ...v, intent }));
      setErrors({});
      setSummary([]);
      setStatus("idle");
      setStepIndex(1);
      setLive(t.step(2, stepsFor("home", intent).length));
      setFocusTarget("heading");
    };
    const fromUrl = new URLSearchParams(window.location.search).get("intent");
    const frame = isIntent(fromUrl) ? requestAnimationFrame(() => apply(fromUrl)) : 0;
    const onIntent = (e: Event) => {
      const intent = (e as CustomEvent).detail;
      if (isIntent(intent)) apply(intent);
    };
    window.addEventListener(INTENT_EVENT, onIntent);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(INTENT_EVENT, onIntent);
    };
  }, [variant, t]);

  function validate(field: FieldKey, v: Values = values): string | undefined {
    const text = (s: string) => s.trim();
    switch (field) {
      case "intent":
        return v.intent ? undefined : t.err.required;
      case "size":
        return v.size ? undefined : t.err.required;
      case "topic":
        return v.topic ? undefined : t.err.required;
      case "start":
        return v.start ? undefined : t.err.required;
      case "name":
        return text(v.name).length >= 2 && text(v.name).length <= 100 ? undefined : t.err.name;
      case "email":
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text(v.email)) ? undefined : t.err.email;
      case "company":
        return text(v.company).length >= 2 && text(v.company).length <= 120
          ? undefined
          : t.err.company;
      case "phone":
        return !text(v.phone) || /^\+?[0-9 ]{5,20}$/.test(text(v.phone)) ? undefined : t.err.phone;
      case "country":
        return v.country ? undefined : t.err.country;
      case "message":
        return v.message.length <= MESSAGE_MAX ? undefined : t.err.message;
      case "privacy":
        return v.privacy ? undefined : t.err.privacy;
    }
  }

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // A field that already shows an error is re-checked as it is fixed.
    if (key in errors && errors[key as FieldKey]) {
      setErrors((e) => ({ ...e, [key]: validate(key as FieldKey, next) }));
    }
    if (key === "intent") {
      const before = stepsFor(variant, values.intent).length;
      const after = stepsFor(variant, value as Intent).length;
      if (before !== after) setLive(t.step(stepIndex + 1, after));
    }
  }

  function blur(field: FieldKey) {
    setErrors((e) => ({ ...e, [field]: validate(field) }));
  }

  /** Validates the current step. Returns true when it has no errors. */
  function checkStep(): boolean {
    const fields = stepFields[step];
    const found: Partial<Record<FieldKey, string>> = {};
    for (const f of fields) {
      const msg = validate(f);
      if (msg) found[f] = msg;
    }
    setErrors((e) => {
      const next = { ...e };
      for (const f of fields) next[f] = found[f];
      return next;
    });
    const list = fields.filter((f) => found[f]);
    setSummary(list);
    if (list.length) setFocusTarget("summary");
    return list.length === 0;
  }

  function goTo(index: number) {
    setSummary([]);
    setStepIndex(index);
    setLive(`${t.step(index + 1, steps.length)}: ${t.stepNames[steps[index]]}`);
    setFocusTarget("heading");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!checkStep()) return;
    if (!isLast) {
      goTo(stepIndex + 1);
      return;
    }
    // Prototype: no network request. Show "Sending…" then success.
    setStatus("sending");
    setLive(t.liveSending);
    window.setTimeout(() => {
      setStatus("done");
      setLive(t.successTitle);
      setFocusTarget("success");
    }, 1000);
  }

  function restart() {
    setValues(initial);
    setErrors({});
    setSummary([]);
    setStepIndex(0);
    setStatus("idle");
    setLive(t.step(1, stepsFor(variant, initial.intent).length));
    setFocusTarget("heading");
  }

  function focusField(field: FieldKey) {
    const el = document.getElementById(fieldId(field));
    const target = el?.matches("input, select, textarea")
      ? el
      : el?.querySelector<HTMLElement>("input, select, textarea");
    target?.focus();
  }

  const label = (list: { value: string; label: string }[], value: string) =>
    list.find((o) => o.value === value)?.label ?? t.notGiven;

  /* Read-only answers for the last step (WCAG 3.3.7). */
  function summaryRows(): { step: StepKey; term: string; value: ReactNode }[] {
    const rows: { step: StepKey; term: string; value: ReactNode }[] = [];
    for (const s of steps) {
      if (s === "need")
        rows.push({
          step: s,
          term: t.needLegend,
          value: values.intent ? t.intents[values.intent] : t.notGiven,
        });
      if (s === "team") {
        rows.push({ step: s, term: t.teamSize, value: label(t.sizes, values.size) });
        rows.push({
          step: s,
          term: t.roles,
          value: values.roles.length
            ? values.roles.map((r) => label(t.roleOptions, r)).join(", ")
            : t.notGiven,
        });
      }
      if (s === "consulting")
        rows.push({ step: s, term: t.topic, value: label(t.topics, values.topic) });
      if (s === "timing")
        rows.push({ step: s, term: t.start, value: label(t.starts, values.start) });
      if (s === "about") {
        rows.push({ step: s, term: t.name, value: values.name || t.notGiven });
        rows.push({ step: s, term: t.email, value: values.email || t.notGiven });
        rows.push({ step: s, term: t.company, value: values.company || t.notGiven });
        rows.push({ step: s, term: t.phone, value: values.phone || t.notGiven });
        rows.push({ step: s, term: t.country, value: label(t.countries, values.country) });
        rows.push({
          step: s,
          term: messageLabel ?? t.message,
          value: values.message || t.notGiven,
        });
      }
    }
    return rows;
  }

  const fieldLabels: Record<FieldKey, string> = {
    intent: t.needLegend,
    size: t.teamSize,
    topic: t.topic,
    start: t.start,
    name: t.name,
    email: t.email,
    company: t.company,
    phone: t.phone,
    country: t.country,
    message: messageLabel ?? t.message,
    privacy: t.privacyBefore + t.privacyLink,
  };

  const panelClass =
    "mx-auto w-full max-w-[calc(var(--space-96)*8+var(--space-64)+var(--space-8))] rounded-panel bg-panel-form p-24 text-ink sm:p-32";

  if (status === "done") {
    return (
      <div data-surface="light" className={panelClass}>
        <div aria-live="polite" className="sr-only">
          {live}
        </div>
        <div className="grid gap-16">
          <h3
            ref={successRef}
            tabIndex={-1}
            className="flex items-start gap-12 text-h2 text-success outline-offset-4"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="mt-4 size-32 shrink-0"
              style={{ strokeWidth: "var(--icon-stroke)" }}
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12.5l2.5 2.5L16 9.5" />
            </svg>
            {t.successTitle}
          </h3>
          <p className="text-body">{t.successText}</p>
          <p className="text-ui font-regular text-ink-meta">{t.successNote}</p>
          <div className="flex flex-wrap items-center gap-16">
            <TextLink href={pages.references[locale]}>{t.successLink}</TextLink>
            <Button variant="secondary" onClick={restart}>
              {t.startAgain}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const errorFor = (f: FieldKey) => errors[f];

  return (
    <div data-surface="light" className={panelClass}>
      <div aria-live="polite" className="sr-only">
        {live}
      </div>

      {/* Step indicator: names from sm, "2 / 5" below. */}
      <div className="mb-24">
        <p className="text-ui text-ink-meta sm:hidden" aria-hidden="true">
          {stepIndex + 1} / {steps.length}
        </p>
        <ol className="hidden gap-8 sm:flex">
          {steps.map((s, i) => (
            <li
              key={s}
              aria-current={i === stepIndex ? "step" : undefined}
              className={cx(
                "min-w-0 flex-1 border-t-4 pt-8 text-ui wrap-break-word",
                i === stepIndex
                  ? "border-action-primary text-ink"
                  : i < stepIndex
                    ? "border-action-secondary font-regular text-ink-meta"
                    : "border-input/40 font-regular text-ink-meta",
              )}
            >
              {s === step && <span className="sr-only">{t.step(i + 1, steps.length)}: </span>}
              {t.stepNames[s]}
            </li>
          ))}
        </ol>
      </div>

      <form noValidate onSubmit={onSubmit} className="grid gap-24">
        <h3 ref={headingRef} tabIndex={-1} className="text-h3 text-ink-brand outline-offset-4">
          <span className="block text-ui font-regular text-ink-meta">
            {t.step(stepIndex + 1, steps.length)}
          </span>
          {step === "need" && t.needLegend}
          {step === "team" && t.stepNames.team}
          {step === "consulting" && t.stepNames.consulting}
          {step === "timing" && t.stepNames.timing}
          {step === "about" && t.aboutLegend}
          {step === "send" && t.summary}
        </h3>

        {summary.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="group"
            aria-labelledby={`${uid}-summary`}
            className="rounded-control border-2 border-error p-16"
          >
            <p id={`${uid}-summary`} className="flex items-center gap-8 text-ui text-error">
              <ErrorIcon className="size-16 shrink-0" />
              {t.errSummary(summary.length)}
            </p>
            <ul className="mt-8 grid gap-4">
              {summary.map((f) => (
                <li key={f}>
                  <a
                    href={`#${fieldId(f)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      focusField(f);
                    }}
                    className="rounded-control text-body text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                  >
                    {errors[f] ?? fieldLabels[f]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === "need" && (
          <fieldset
            id={fieldId("intent")}
            aria-invalid={errorFor("intent") ? true : undefined}
            aria-describedby={errorFor("intent") ? `${fieldId("intent")}-error` : undefined}
            className="grid min-w-0 gap-12"
          >
            <legend className="mb-12 text-ui text-ink">
              {t.needLegend}
              <RequiredMark />
            </legend>
            <div className="grid gap-12 sm:grid-cols-3">
              {(Object.keys(t.intents) as Intent[]).map((intent) => (
                <label
                  key={intent}
                  className="flex min-h-control cursor-pointer items-start gap-12 rounded-control border border-input p-16 transition-colors duration-(--motion-duration-fast) hover:border-action-secondary has-checked:border-action-secondary has-checked:bg-surface-cool has-checked:shadow-[inset_0_0_0_1px_var(--color-action-secondary-border)]"
                >
                  <span className="focus-ring-wrap mt-[0.1em] shrink-0">
                    <input
                      type="radio"
                      name={`${uid}-intent`}
                      value={intent}
                      required
                      checked={values.intent === intent}
                      onChange={() => set("intent", intent)}
                      className="block size-24 cursor-pointer accent-(--color-text-heading-brand)"
                    />
                  </span>
                  <span className="min-w-0 text-body wrap-break-word">{t.intents[intent]}</span>
                </label>
              ))}
            </div>
            <FieldError id={`${fieldId("intent")}-error`}>{errorFor("intent")}</FieldError>
          </fieldset>
        )}

        {step === "team" && (
          <>
            <RadioGroup
              id={fieldId("size")}
              legend={t.teamSize}
              name={`${uid}-size`}
              required
              options={t.sizes}
              value={values.size}
              error={errorFor("size")}
              onChange={(e) => set("size", e.target.value)}
            />
            <CheckboxGroup
              legend={t.roles}
              name={`${uid}-roles`}
              options={t.roleOptions}
              value={values.roles}
              className="[&>div]:sm:grid-cols-2"
              onChange={(e) =>
                set(
                  "roles",
                  e.target.checked
                    ? [...values.roles, e.target.value]
                    : values.roles.filter((r) => r !== e.target.value),
                )
              }
            />
          </>
        )}

        {step === "consulting" && (
          <RadioGroup
            id={fieldId("topic")}
            legend={t.topic}
            name={`${uid}-topic`}
            required
            options={t.topics}
            value={values.topic}
            error={errorFor("topic")}
            onChange={(e) => set("topic", e.target.value)}
          />
        )}

        {step === "timing" && (
          <RadioGroup
            id={fieldId("start")}
            legend={t.start}
            name={`${uid}-start`}
            required
            options={t.starts}
            value={values.start}
            error={errorFor("start")}
            onChange={(e) => set("start", e.target.value)}
          />
        )}

        {step === "about" && (
          <fieldset className="grid min-w-0 gap-16">
            <legend className="sr-only">{t.aboutLegend}</legend>
            <div className="grid gap-16 sm:grid-cols-2">
              <Input
                id={fieldId("name")}
                label={t.name}
                required
                autoComplete="name"
                value={values.name}
                error={errorFor("name")}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => blur("name")}
              />
              <Input
                id={fieldId("email")}
                type="email"
                label={t.email}
                required
                autoComplete="email"
                value={values.email}
                error={errorFor("email")}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
              />
              <Input
                id={fieldId("company")}
                label={t.company}
                required
                autoComplete="organization"
                value={values.company}
                error={errorFor("company")}
                onChange={(e) => set("company", e.target.value)}
                onBlur={() => blur("company")}
              />
              <Input
                id={fieldId("phone")}
                type="tel"
                label={t.phone}
                autoComplete="tel"
                value={values.phone}
                error={errorFor("phone")}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={() => blur("phone")}
              />
              <Select
                id={fieldId("country")}
                label={t.country}
                required
                autoComplete="country"
                placeholder={t.countryPlaceholder}
                options={t.countries}
                value={values.country}
                error={errorFor("country")}
                onChange={(e) => set("country", e.target.value)}
                onBlur={() => blur("country")}
              />
            </div>
            <Textarea
              id={fieldId("message")}
              label={messageLabel ?? t.message}
              rows={5}
              hint={t.messageCount(values.message.length)}
              value={values.message}
              error={errorFor("message")}
              onChange={(e) => set("message", e.target.value)}
              onBlur={() => blur("message")}
            />
          </fieldset>
        )}

        {step === "send" && (
          <>
            <dl className="grid gap-12 rounded-control border border-input/40 p-16">
              {summaryRows().map((row, i) => (
                <div
                  key={i}
                  className="grid gap-4 border-b border-input/40 pb-12 last:border-0 last:pb-0 sm:grid-cols-[1fr_2fr_auto] sm:items-start sm:gap-16"
                >
                  <dt className="text-ui text-ink">{row.term}</dt>
                  <dd className="text-body wrap-anywhere text-ink-secondary">{row.value}</dd>
                  <dd>
                    <button
                      type="button"
                      onClick={() => goTo(steps.indexOf(row.step))}
                      className="inline-flex min-h-control items-center rounded-control text-ui text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                    >
                      {t.change}
                      <span className="sr-only">: {row.term}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <fieldset className="grid min-w-0 gap-8">
              <legend className="sr-only">{t.stepNames.send}</legend>
              <Checkbox
                id={fieldId("privacy")}
                required
                checked={values.privacy}
                error={errorFor("privacy")}
                onChange={(e) => set("privacy", e.target.checked)}
                label={
                  <>
                    {t.privacyBefore}
                    <TextLink href={pages.privacy[locale]}>{t.privacyLink}</TextLink>
                    {" [Copy, legal]"}
                  </>
                }
              />
              <Checkbox
                label={t.marketing}
                checked={values.marketing}
                onChange={(e) => set("marketing", e.target.checked)}
              />
            </fieldset>
          </>
        )}

        <div className="flex flex-col-reverse gap-12 border-t border-input/40 pt-24 min-[30rem]:flex-row min-[30rem]:justify-between">
          {stepIndex > 0 ? (
            <Button variant="secondary" onClick={() => goTo(stepIndex - 1)}>
              {t.back}
            </Button>
          ) : (
            <span aria-hidden="true" />
          )}
          <Button
            type="submit"
            arrow={!isLast}
            loading={status === "sending"}
            loadingLabel={t.sending}
          >
            {isLast ? t.send : t.next}
          </Button>
        </div>
      </form>
    </div>
  );
}
