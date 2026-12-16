import NextLink from "next/link";

/*
 * Breadcrumbs (PRD 6.7.3, shared Breadcrumbs). A <nav> with an ordered
 * list; the current page is the last item, with aria-current="page".
 * Items wrap onto more lines and never truncate (6.7.6).
 */
export function Breadcrumbs({
  label,
  items,
}: {
  label: string;
  items: { label: string; href?: string; lang?: string }[];
}) {
  return (
    <nav aria-label={label} className="mb-24">
      <ol className="flex flex-wrap items-center gap-x-8 gap-y-4 text-ui font-regular text-ink-meta">
        {items.map((item, i) => (
          <li key={i} className="flex min-w-0 items-center gap-8">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <NextLink
                href={item.href}
                lang={item.lang}
                className="inline-flex min-h-control items-center rounded-control text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
              >
                {item.label}
              </NextLink>
            ) : (
              <span aria-current="page" lang={item.lang} className="wrap-break-word text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
