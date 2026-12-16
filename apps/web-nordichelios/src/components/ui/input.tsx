import type { ComponentPropsWithoutRef } from "react";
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

/* Text input with label, hint, error and required marker. Set `type` and
   `autoComplete` per field (PRD 6.4.2). */

export type InputProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"input">, keyof FieldBaseProps | "children">;

export function Input({ label, hint, error, required, id, className, ...rest }: InputProps) {
  const ids = useFieldIds(id);
  return (
    <FieldShell className={className}>
      <FieldLabel htmlFor={ids.controlId} required={required}>
        {label}
      </FieldLabel>
      {hint && <FieldHint id={ids.hintId}>{hint}</FieldHint>}
      <span className="focus-ring-wrap block">
        <input
          type="text"
          {...rest}
          id={ids.controlId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, hint, error)}
          className={controlClass}
        />
      </span>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </FieldShell>
  );
}
