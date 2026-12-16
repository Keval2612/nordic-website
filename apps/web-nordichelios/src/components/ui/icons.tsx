import type { SVGProps } from "react";

/*
 * Line icons at the brand stroke (icon.stroke, 1.75px, rounded caps).
 * Decorative by default: the text next to each icon carries the meaning.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ strokeWidth: "var(--icon-stroke)" }}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 9l6 6 6-6" />
    </Icon>
  );
}

export function ErrorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </Icon>
  );
}

/* Spins only when motion is allowed. Motion tokens are [Verify] (PRD 4.3.6). */
export function SpinnerIcon({ className, ...props }: IconProps) {
  return (
    <Icon className={`motion-safe:animate-spin ${className ?? ""}`} {...props}>
      <circle cx="12" cy="12" r="9" strokeDasharray="42 100" />
    </Icon>
  );
}

/** External site. Pair it with visually hidden text naming the site. */
export function ExternalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
    </Icon>
  );
}
