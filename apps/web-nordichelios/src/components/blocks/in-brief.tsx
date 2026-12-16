import type { ReactNode } from "react";
import { useId } from "react";
import { cx } from "@/components/ui/cx";

/*
 * "In brief" (PRD 6.7.3 KeyTakeaways, shared block). A White panel with a
 * 3px Spruce left rule (color.border.accent) and 3 to 5 bullets.
 * Heading "In brief" / "Lyhyesti" (Proposed; Solita and Bouvet "Kort
 * oppsummert"; the PRD's working label is "Key takeaways" [Copy]).
 * It is a <section> with a visible H2 that the TOC skips (6.7.7).
 */
export function InBrief({
  title,
  points,
  className,
  lang,
}: {
  title: string;
  points: ReactNode[];
  className?: string;
  lang?: string;
}) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      lang={lang}
      data-surface="light"
      className={cx(
        "rounded-control border-l-[3px] border-rule-accent bg-panel-takeaways p-24 text-ink",
        className,
      )}
    >
      <h2 id={id} className="mb-12 text-h3 text-ink-brand">
        {title}
      </h2>
      <ul className="grid list-disc gap-8 pl-24 text-body marker:text-ink-brand">
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
