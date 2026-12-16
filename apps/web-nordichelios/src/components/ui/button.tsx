import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, surfaceAttr, type Tone } from "./cx";
import { ArrowRightIcon, SpinnerIcon } from "./icons";

/*
 * Button (PRD 4.3.3, 4.3.4, 6.4.4).
 *
 * Variants: primary (Helios Red, the only action colour) and secondary
 * (Navy outline). On Navy or Spruce pass tone="dark": the primary button
 * then gets the 1px Paper border (P5) and the secondary turns Paper.
 *
 * States
 *   hover    primary darkens to #A82E23, secondary fills (Proposed, step 5).
 *   active   same colour plus a 2% press scale (Proposed, step 5).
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
  /** Adds an arrow that slides on hover. */
  arrow?: boolean;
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

const motion =
  "transition-[background-color,color,border-color,box-shadow,scale] duration-(--motion-duration-fast) ease-(--motion-ease-out)";

const base = cx(
  "group relative inline-flex min-h-control max-w-full cursor-pointer items-center justify-center gap-8 rounded-control border px-24 py-8 text-center text-button wrap-break-word [--focus-ring-edge:1px]",
  motion,
  // Subtle press (Proposed, step 5). Duration-based, so it is instant under reduced motion.
  "active:scale-[0.98] data-[preview=active]:scale-[0.98] disabled:pointer-events-none aria-disabled:active:scale-100",
);

/* Hover and pressed (Proposed, step 5): primary darkens to
   color.action.primary.bgHover (#A82E23, white text 6.82:1); secondary
   fills with its border colour. */
const variantClass: Record<Variant, Record<Tone, string>> = {
  primary: {
    light:
      "border-action-primary-edge bg-action-primary text-action-primary-fg hover:bg-action-primary-hover active:bg-action-primary-hover data-[preview=hover]:bg-action-primary-hover data-[preview=active]:bg-action-primary-hover",
    dark: "border-action-primary-edge bg-action-primary text-action-primary-fg hover:bg-action-primary-hover active:bg-action-primary-hover data-[preview=hover]:bg-action-primary-hover data-[preview=active]:bg-action-primary-hover",
  },
  secondary: {
    light:
      "border-action-secondary bg-transparent text-ink-brand hover:bg-surface-deep hover:text-ink-on-deep data-[preview=hover]:bg-surface-deep data-[preview=hover]:text-ink-on-deep data-[preview=active]:bg-surface-deep data-[preview=active]:text-ink-on-deep",
    dark: "border-action-secondary-on-deep bg-transparent text-ink-on-deep hover:bg-surface-page hover:text-ink-brand data-[preview=hover]:bg-surface-page data-[preview=hover]:text-ink-brand data-[preview=active]:bg-surface-page data-[preview=active]:text-ink-brand",
  },
};

const disabledClass: Record<Tone, string> = {
  light:
    "disabled:cursor-not-allowed disabled:border-dashed disabled:border-input disabled:bg-surface-subtle disabled:text-ink-meta",
  dark: "disabled:cursor-not-allowed disabled:border-dashed disabled:border-ink-secondary-on-deep disabled:bg-transparent disabled:text-ink-secondary-on-deep",
};

/** Arrow that slides on hover (Proposed, step 5). Decorative. */
export function ButtonArrow() {
  return (
    <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover:translate-x-4 group-data-[preview=hover]:translate-x-4" />
  );
}

export function buttonClass(
  variant: Variant = "primary",
  tone: Tone = "light",
  className?: string,
) {
  return cx(base, variantClass[variant][tone], disabledClass[tone], className);
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, tone, className, children, arrow, ...rest } = props;
    return (
      <Link {...rest} {...surfaceAttr(tone)} className={buttonClass(variant, tone, className)}>
        <span className="min-w-0">{children}</span>
        {arrow && <ButtonArrow />}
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
    arrow,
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
      {arrow && !loading && <ButtonArrow />}
    </button>
  );
}
