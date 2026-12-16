import type { ReactNode } from "react";
import { Button, Container, Section, type Ground } from "@/components/ui";

/*
 * CTA band (PRD 6.3.2, 6.7.2, 6.7.3). On Spruce by default: the page's one
 * Spruce band. The red button keeps its Paper border on dark grounds (P5).
 */
export function CtaBand({
  title,
  text,
  action,
  ground = "spruce",
  id,
}: {
  title: ReactNode;
  text?: ReactNode;
  action: { label: string; href: string };
  ground?: Ground;
  id?: string;
}) {
  const dark = ground === "spruce" || ground === "navy";
  return (
    <Section ground={ground} aria-labelledby={id} className="py-64">
      <Container className="flex flex-col gap-24 md:flex-row md:items-center md:justify-between">
        <div data-reveal="" className="max-w-measure">
          <h2 id={id} className={dark ? "text-ink-on-deep" : "text-ink-brand"}>
            {title}
          </h2>
          {text && (
            <p className={dark ? "mt-12 text-ink-secondary-on-deep" : "mt-12 text-ink-secondary"}>
              {text}
            </p>
          )}
        </div>
        <Button href={action.href} tone={dark ? "dark" : "light"} arrow className="shrink-0">
          {action.label}
        </Button>
      </Container>
    </Section>
  );
}
