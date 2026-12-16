import type { ChangeEventHandler, ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "./cx";
import {
  describedBy,
  FieldError,
  FieldHint,
  RequiredMark,
  useFieldIds,
  type FieldBaseProps,
} from "./field";

/*
 * Radio group, checkbox group and single checkbox (PRD 6.4.2, 6.4.3).
 *
 * Native inputs, 24px, in a 44px tall clickable label row (9.1 target
 * size). Groups are a <fieldset> with a <legend>; hint and error are
 * linked to the group. The focus ring wraps the input itself.
 */

export type ChoiceOption = {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
};

const inputClass =
  "block size-24 cursor-pointer accent-(--color-text-heading-brand) disabled:cursor-not-allowed";

const rowClass =
  "flex min-h-control min-w-0 cursor-pointer items-start gap-12 py-8 has-disabled:cursor-not-allowed has-disabled:text-ink-meta";

function OptionText({
  label,
  hint,
  hintId,
}: {
  label: ReactNode;
  hint?: ReactNode;
  hintId: string;
}) {
  return (
    <span className="grid min-w-0 grid-cols-1 gap-4 pt-[0.1em]">
      <span className="text-body wrap-break-word">{label}</span>
      {hint && (
        <span id={hintId} className="text-ui font-regular wrap-break-word text-ink-meta">
          {hint}
        </span>
      )}
    </span>
  );
}

type GroupProps = Omit<FieldBaseProps, "label"> & {
  legend: ReactNode;
  name: string;
  options: ChoiceOption[];
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  /** Style guide only: show the focus ring on this option without focus. */
  focusPreviewValue?: string;
};

function Group({
  type,
  legend,
  hint,
  error,
  required,
  id,
  className,
  name,
  options,
  onChange,
  disabled,
  focusPreviewValue,
  isChecked,
  defaultChecked,
}: GroupProps & {
  type: "radio" | "checkbox";
  isChecked?: (value: string) => boolean;
  defaultChecked?: (value: string) => boolean;
}) {
  const ids = useFieldIds(id);
  return (
    <fieldset
      id={ids.controlId}
      disabled={disabled}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(ids, hint, error)}
      className={cx("grid min-w-0 gap-8", className)}
    >
      <legend className="mb-8 text-ui wrap-break-word text-ink">
        {legend}
        {required && <RequiredMark />}
      </legend>
      {hint && <FieldHint id={ids.hintId}>{hint}</FieldHint>}
      <div className="grid grid-cols-1">
        {options.map((o, i) => {
          const optionHintId = `${ids.controlId}-${i}-hint`;
          return (
            <label key={o.value} className={rowClass}>
              <span className="focus-ring-wrap mt-[0.1em] shrink-0">
                <input
                  type={type}
                  name={name}
                  value={o.value}
                  disabled={o.disabled}
                  required={type === "radio" ? required : undefined}
                  checked={isChecked?.(o.value)}
                  defaultChecked={defaultChecked?.(o.value)}
                  onChange={onChange}
                  aria-describedby={o.hint ? optionHintId : undefined}
                  data-focus-preview={focusPreviewValue === o.value ? "" : undefined}
                  className={inputClass}
                />
              </span>
              <OptionText label={o.label} hint={o.hint} hintId={optionHintId} />
            </label>
          );
        })}
      </div>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </fieldset>
  );
}

export type RadioGroupProps = GroupProps & {
  /** Controlled value. Pass onChange with it. */
  value?: string;
  defaultValue?: string;
};

export function RadioGroup({ value, defaultValue, ...props }: RadioGroupProps) {
  return (
    <Group
      {...props}
      type="radio"
      isChecked={value !== undefined ? (v) => v === value : undefined}
      defaultChecked={defaultValue !== undefined ? (v) => v === defaultValue : undefined}
    />
  );
}

export type CheckboxGroupProps = GroupProps & {
  value?: string[];
  defaultValue?: string[];
};

export function CheckboxGroup({ value, defaultValue, ...props }: CheckboxGroupProps) {
  return (
    <Group
      {...props}
      type="checkbox"
      isChecked={value ? (v) => value.includes(v) : undefined}
      defaultChecked={defaultValue ? (v) => defaultValue.includes(v) : undefined}
    />
  );
}

export type CheckboxProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"input">, keyof FieldBaseProps | "type" | "children">;

/** Single checkbox, for example the privacy notice consent (6.4.2). */
export function Checkbox({ label, hint, error, required, id, className, ...rest }: CheckboxProps) {
  const ids = useFieldIds(id);
  return (
    <div className={cx("grid min-w-0 gap-8", className)}>
      <label htmlFor={ids.controlId} className={rowClass}>
        <span className="focus-ring-wrap mt-[0.1em] shrink-0">
          <input
            {...rest}
            type="checkbox"
            id={ids.controlId}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(ids, hint, error)}
            className={inputClass}
          />
        </span>
        <span className="grid min-w-0 grid-cols-1 gap-4 pt-[0.1em]">
          <span className="text-body wrap-break-word">
            {label}
            {required && <RequiredMark />}
          </span>
          {hint && <FieldHint id={ids.hintId}>{hint}</FieldHint>}
        </span>
      </label>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </div>
  );
}
