import NextLink from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, surfaceAttr, type Tone } from "./cx";
import { ArrowRightIcon } from "./icons";

/*
 * Links (PRD 4.3.2, 4.3.3). Always underlined. Signal Teal on light
 * surfaces, Paper on Navy or Spruce (pass tone="dark").
 *
 * TextLink   inline link inside running text.
 * ArrowLink  standalone link with an arrow, for example
 *            "See all references". 44px tall, so it meets the target
 *            size in PRD 9.1. The arrow is decorative.
 */

type LinkProps = Omit<ComponentPropsWithoutRef<typeof NextLink>, "href"> & {
  href: string;
  tone?: Tone;
  children: ReactNode;
};

const toneClass: Record<Tone, string> = {
  light: "text-link",
  dark: "text-link-on-deep",
};

/* Animated underline (Proposed, step 5): the line thickens and drops a
   little on hover. Durations are motion tokens, so it is instant under
   reduced motion. */
const underline =
  "underline decoration-1 underline-offset-[0.15em] transition-[text-decoration-thickness,text-underline-offset] duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:decoration-2 hover:underline-offset-[0.25em] focus-visible:decoration-2 data-[preview=hover]:decoration-2 data-[preview=hover]:underline-offset-[0.25em]";

export function TextLink({ tone, className, ...rest }: LinkProps) {
  return (
    <NextLink
      {...rest}
      {...surfaceAttr(tone)}
      className={cx(underline, toneClass[tone ?? "light"], className)}
    />
  );
}

export function ArrowLink({ tone, className, children, ...rest }: LinkProps) {
  return (
    <NextLink
      {...rest}
      {...surfaceAttr(tone)}
      className={cx(
        "group inline-flex min-h-control max-w-full items-center gap-8 rounded-control text-button wrap-break-word",
        underline,
        toneClass[tone ?? "light"],
        className,
      )}
    >
      <span className="min-w-0">{children}</span>
      {/* The arrow slides on hover (Proposed, step 5). */}
      <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover:translate-x-4 group-data-[preview=hover]:translate-x-4" />
    </NextLink>
  );
}
