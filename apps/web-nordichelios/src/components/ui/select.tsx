import type { ComponentPropsWithoutRef } from "react";
import { cx } from "./cx";
import {
  controlClass,
  describedBy,
  FieldError,
  FieldHint,
  FieldLabel,
  FieldShell,
  useFieldIds,
  type FieldBaseProps,
} from "./field";
import { ChevronDownIcon } from "./icons";

/* Native <select> with label, hint, error and required marker. Only the
   closed control is restyled; the option list stays native. */

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type SelectProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"select">, keyof FieldBaseProps | "children"> & {
    options: SelectOption[];
    /** Text of an empty first option, for example "Choose a country". */
    placeholder?: string;
  };

export function Select({
  label,
  hint,
  error,
  required,
  id,
  className,
  options,
  placeholder,
  ...rest
}: SelectProps) {
  const ids = useFieldIds(id);
  return (
    <FieldShell className={className}>
      <FieldLabel htmlFor={ids.controlId} required={required}>
        {label}
      </FieldLabel>
      {hint && <FieldHint id={ids.hintId}>{hint}</FieldHint>}
      <span className="focus-ring-wrap block">
        <select
          {...rest}
          id={ids.controlId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, hint, error)}
          className={cx(controlClass, "cursor-pointer appearance-none pr-48")}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-12 size-24 -translate-y-1/2 text-ink" />
      </span>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </FieldShell>
  );
}
