import type { ReactNode } from "react";
import { cx, type Tone } from "./cx";

/*
 * Tag: a small, non-interactive label for an industry or topic.
 * 4px radius (radius.tag). Use TagList for a set of tags, so screen
 * readers hear a list.
 */

const toneClass: Record<Tone, string> = {
  light: "border-input text-ink",
  dark: "border-action-secondary-on-deep text-ink-on-deep",
};

export function Tag({
  tone = "light",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cx(
        "inline-block max-w-full rounded-tag border px-8 py-4 text-ui font-medium wrap-break-word",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TagList({
  tags,
  tone,
  label,
  className,
}: {
  tags: ReactNode[];
  tone?: Tone;
  /** Accessible name for the list, for example "Industries". */
  label?: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cx("flex flex-wrap gap-8", className)}>
      {tags.map((tag, i) => (
        <li key={i} className="max-w-full">
          <Tag tone={tone}>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
