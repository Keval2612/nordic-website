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

/* Multi-line text with label, hint, error and required marker.
   Resizes vertically only, so it never causes sideways scroll. */

export type TextareaProps = FieldBaseProps &
  Omit<ComponentPropsWithoutRef<"textarea">, keyof FieldBaseProps | "children">;

export function Textarea({
  label,
  hint,
  error,
  required,
  id,
  className,
  rows = 5,
  ...rest
}: TextareaProps) {
  const ids = useFieldIds(id);
  return (
    <FieldShell className={className}>
      <FieldLabel htmlFor={ids.controlId} required={required}>
        {label}
      </FieldLabel>
      {hint && <FieldHint id={ids.hintId}>{hint}</FieldHint>}
      <span className="focus-ring-wrap block">
        <textarea
          {...rest}
          rows={rows}
          id={ids.controlId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, hint, error)}
          className={cx(controlClass, "resize-y")}
        />
      </span>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </FieldShell>
  );
}
