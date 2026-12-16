import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "./cx";

/*
 * Container and Section (PRD 4.3.5, 4.3.6).
 *
 * Container: 1200px max width (layout.container) with the
 * max(5vw, 16px) gutter (layout.gutter).
 *
 * Section: sets the ground colour and the vertical section spacing
 * (space.64 on small screens, space.96 from lg). It carries data-ground,
 * so focus rings and the red button border inside resolve for that
 * ground. Spruce is for at most one band per page (4.3.2).
 */

export type Ground = "paper" | "birch" | "frost" | "navy" | "spruce";

const groundClass: Record<Ground, string> = {
  paper: "bg-surface-page text-ink",
  birch: "bg-surface-warm text-ink",
  frost: "bg-surface-cool text-ink",
  navy: "bg-surface-deep text-ink-on-deep",
  spruce: "bg-surface-band-accent text-ink-on-deep",
};

export function isDarkGround(ground: Ground): boolean {
  return ground === "navy" || ground === "spruce";
}

/**
 * Content is at most 1200px (layout.container) wide; the gutter sits
 * outside it, so the box grows by two gutters before it stops.
 */
export const containerClass =
  "mx-auto w-full max-w-[calc(var(--layout-container)+2*var(--layout-gutter))] px-gutter";

export function Container({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return <div {...rest} className={cx(containerClass, className)} />;
}

type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  ground?: Ground;
  /** Element to render. Defaults to <section>. */
  as?: ElementType;
  /** "none" removes the vertical spacing, for bands that set their own. */
  spacing?: "default" | "none";
  children: ReactNode;
};

export function Section({
  ground = "paper",
  as: Tag = "section",
  spacing = "default",
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      {...rest}
      data-ground={ground}
      className={cx(groundClass[ground], spacing === "default" && "py-64 lg:py-96", className)}
    >
      {children}
    </Tag>
  );
}
