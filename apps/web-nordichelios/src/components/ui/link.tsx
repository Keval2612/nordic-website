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

const underline =
  "underline decoration-1 underline-offset-[0.15em] hover:decoration-2 data-[preview=hover]:decoration-2";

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
        "inline-flex min-h-control max-w-full items-center gap-8 rounded-control text-button wrap-break-word",
        underline,
        toneClass[tone ?? "light"],
        className,
      )}
    >
      <span className="min-w-0">{children}</span>
      <ArrowRightIcon className="size-16 shrink-0" />
    </NextLink>
  );
}
