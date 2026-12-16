import { useId, type ReactNode } from "react";
import { cx } from "./cx";
import { ErrorIcon } from "./icons";

/*
 * Shared parts of every form field (PRD 6.4.3, 9.1).
 *
 * - The label is a real <label for> (or a <legend> in a group).
 * - Hint and error are linked to the control with aria-describedby.
 * - The error sits in a polite live region that is always in the page,
 *   so an error added on blur is announced. The control gets
 *   aria-invalid="true". The error has an icon and text, never colour
 *   alone.
 * - Required: native `required` (screen readers say "required"), plus a
 *   visible asterisk. Forms set noValidate and validate on blur and on
 *   "Next" (6.4.3).
 * - Labels wrap and hyphenate; nothing truncates (4.4.3).
 */

export type FieldBaseProps = {
  label: ReactNode;
  hint?: ReactNode;
  /** Error message. When set, the control is marked invalid. */
  error?: ReactNode;
  required?: boolean;
  id?: string;
  /** Classes for the outer wrapper. */
  className?: string;
};

export function useFieldIds(id?: string) {
  const auto = useId();
  const controlId = id ?? auto;
  return {
    controlId,
    hintId: `${controlId}-hint`,
    errorId: `${controlId}-error`,
  };
}

export function describedBy(
  ids: { hintId: string; errorId: string },
  hint: unknown,
  error: unknown,
): string | undefined {
  const list = [hint ? ids.hintId : "", error ? ids.errorId : ""].filter(Boolean);
  return list.length ? list.join(" ") : undefined;
}

export function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-4 text-error">
      *
    </span>
  );
}

export const labelClass = "block text-ui text-ink wrap-break-word";

export function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required && <RequiredMark />}
    </label>
  );
}

export function FieldHint({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="text-ui font-regular wrap-break-word text-ink-meta">
      {children}
    </p>
  );
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <div aria-live="polite">
      {children ? (
        <p id={id} className="flex items-start gap-8 text-ui wrap-break-word text-error">
          <ErrorIcon className="size-16 shrink-0 translate-y-[0.15em]" />
          <span className="min-w-0">{children}</span>
        </p>
      ) : null}
    </div>
  );
}

/** Text-like controls: input, textarea, select. */
export const controlClass = cx(
  "block w-full min-h-control rounded-control border border-input bg-surface px-12 py-8 text-body text-ink",
  "placeholder:text-ink-meta",
  "aria-invalid:border-error aria-invalid:shadow-[inset_0_0_0_1px_var(--color-feedback-error)]",
  "disabled:cursor-not-allowed disabled:border-dashed disabled:bg-surface-subtle disabled:text-ink-meta",
);

/** Wraps label, control, hint and error with consistent spacing. */
export function FieldShell({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("grid min-w-0 gap-8", className)}>{children}</div>;
}
