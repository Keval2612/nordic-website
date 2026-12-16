import NextLink from "next/link";
import { useId, type ReactNode } from "react";
import { cx } from "./cx";
import { ArrowRightIcon } from "./icons";

/*
 * Card: White surface, 8px radius (radius.control).
 *
 * Optional media, eyebrow, title, text and link. With a link, the whole
 * card is clickable through that one link: its ::before stretches over
 * the card (see .card-link in ui.css). There is no second link or button
 * inside a linked card. The focus ring is drawn around the card.
 *
 * The card is always a light surface (data-surface="light"), also inside
 * a Navy or Spruce band (PRD 4.3.3 surface rule). Card heights follow the
 * content; in a grid, rows align to the tallest card (4.4.3).
 */

type CardProps = {
  title: ReactNode;
  /** Heading level for the title. Match the page outline. */
  titleAs?: "h2" | "h3" | "h4" | "h5";
  eyebrow?: ReactNode;
  /** Image or other media, shown at the top. Pass next/image with alt="" if decorative. */
  media?: ReactNode;
  children?: ReactNode;
  link?: { href: string; label: ReactNode };
  /** Content between the text and the link, for example a TagList. */
  footer?: ReactNode;
  className?: string;
  lang?: string;
  /** Style guide only: show the focus ring without focus. */
  focusPreview?: boolean;
};

export function Card({
  title,
  titleAs: Heading = "h3",
  eyebrow,
  media,
  children,
  link,
  footer,
  className,
  lang,
  focusPreview = false,
}: CardProps) {
  const titleId = useId();
  return (
    <article
      lang={lang}
      data-surface="light"
      className={cx(
        "card group relative flex h-full flex-col rounded-control bg-surface text-ink",
        // Hover lift and soft shadow (Proposed, step 5; PRD 6.3.4 says no
        // movement). Only linked cards lift.
        link &&
          "transition-[translate,box-shadow] duration-(--motion-duration-base) ease-(--motion-ease-out) hover:-translate-y-4 hover:shadow-lift has-[.card-link:focus-visible]:-translate-y-4",
        className,
      )}
    >
      {media && (
        <div className="overflow-hidden rounded-t-control">
          {/* Slight image zoom on hover (Proposed, step 5). */}
          <div className="transition-transform duration-(--motion-duration-slow) ease-(--motion-ease-out) group-hover:scale-[1.03]">
            {media}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-12 p-24">
        {eyebrow && <p className="text-ui wrap-break-word text-ink-meta">{eyebrow}</p>}
        <Heading id={titleId} className="text-h3 wrap-break-word text-ink-brand">
          {title}
        </Heading>
        {children && <div className="text-body text-ink-secondary">{children}</div>}
        {footer}
        {link && (
          <p className="mt-auto pt-12">
            <NextLink
              href={link.href}
              aria-describedby={titleId}
              data-focus-preview={focusPreview ? "" : undefined}
              className="card-link inline-flex max-w-full items-center gap-8 rounded-control text-button wrap-break-word text-link underline decoration-1 underline-offset-[0.15em] group-hover:decoration-2"
            >
              <span className="min-w-0">{link.label}</span>
              <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover:translate-x-4" />
            </NextLink>
          </p>
        )}
      </div>
    </article>
  );
}
