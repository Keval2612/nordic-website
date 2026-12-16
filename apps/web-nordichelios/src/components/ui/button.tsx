import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, surfaceAttr, type Tone } from "./cx";
import { SpinnerIcon } from "./icons";

/*
 * Button (PRD 4.3.3, 4.3.4, 6.4.4).
 *
 * Variants: primary (Helios Red, the only action colour) and secondary
 * (Navy outline). On Navy or Spruce pass tone="dark": the primary button
 * then gets the 1px Paper border (P5) and the secondary turns Paper.
 *
 * States
 *   hover    label underline. The darker red hover token is [Verify] (4.3.4).
 *   active   thicker underline. The pressed inset style is [Verify] (4.3.4).
 *   focus    two-part ring from globals.css.
 *   disabled native `disabled`, dashed and muted. Not used by the
 *            team-builder, which validates on press instead (4.3.4, 6.4.3).
 *   loading  aria-disabled, spinner and loading label (6.4.4). The form
 *            announces "Sending" in its own live region.
 *
 * Renders a <button>, or a next/link <a> when `href` is given.
 * No fixed width: a long Finnish label wraps to more lines (4.4.3).
 */

type Variant = "primary" | "secondary";

type CommonProps = {
  variant?: Variant;
  tone?: Tone;
  children: ReactNode;
  className?: string;
};

export type ButtonAsButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
    loading?: boolean;
    /** Label while loading, for example "Sending…". Defaults to children. */
    loadingLabel?: ReactNode;
  };

export type ButtonAsLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const base =
  "relative inline-flex min-h-control max-w-full cursor-pointer items-center justify-center gap-8 rounded-control border px-24 py-8 text-center text-button wrap-break-word underline-offset-[0.15em] [--focus-ring-edge:1px] " +
  "hover:underline active:underline active:decoration-2 data-[preview=hover]:underline data-[preview=active]:underline data-[preview=active]:decoration-2";

const variantClass: Record<Variant, Record<Tone, string>> = {
  primary: {
    light: "border-action-primary-edge bg-action-primary text-action-primary-fg",
    dark: "border-action-primary-edge bg-action-primary text-action-primary-fg",
  },
  secondary: {
    light:
      "border-action-secondary bg-transparent text-ink-brand hover:shadow-[inset_0_0_0_1px_var(--color-action-secondary-border)] data-[preview=hover]:shadow-[inset_0_0_0_1px_var(--color-action-secondary-border)]",
    dark: "border-action-secondary-on-deep bg-transparent text-ink-on-deep hover:shadow-[inset_0_0_0_1px_var(--color-action-secondary-border-on-deep)] data-[preview=hover]:shadow-[inset_0_0_0_1px_var(--color-action-secondary-border-on-deep)]",
  },
};

const disabledClass: Record<Tone, string> = {
  light:
    "disabled:cursor-not-allowed disabled:border-dashed disabled:border-input disabled:bg-surface-subtle disabled:text-ink-meta disabled:no-underline disabled:shadow-none",
  dark: "disabled:cursor-not-allowed disabled:border-dashed disabled:border-ink-secondary-on-deep disabled:bg-transparent disabled:text-ink-secondary-on-deep disabled:no-underline disabled:shadow-none",
};

export function buttonClass(
  variant: Variant = "primary",
  tone: Tone = "light",
  className?: string,
) {
  return cx(base, variantClass[variant][tone], disabledClass[tone], className);
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, tone, className, children, ...rest } = props;
    return (
      <Link {...rest} {...surfaceAttr(tone)} className={buttonClass(variant, tone, className)}>
        <span className="min-w-0">{children}</span>
      </Link>
    );
  }

  const {
    variant,
    tone,
    className,
    children,
    loading = false,
    loadingLabel,
    type = "button",
    onClick,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      {...surfaceAttr(tone)}
      // While loading the button cannot submit again or run its handler.
      type={loading ? "button" : type}
      onClick={loading ? undefined : onClick}
      aria-disabled={loading || undefined}
      className={buttonClass(variant, tone, cx(loading && "cursor-progress", className))}
    >
      {loading && <SpinnerIcon className="size-16 shrink-0" />}
      <span className="min-w-0">{loading ? (loadingLabel ?? children) : children}</span>
    </button>
  );
}
