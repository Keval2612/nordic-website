"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { english, frameCopy, type NavItem } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { anchors, isCurrent } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

/*
 * Site header (PRD 6.1, wireframe 7.1).
 *
 * Desktop (>= xl): logo, six nav items, EN | FI, "Build your team".
 * Mobile (< xl): logo and a Menu button that opens a drawer.
 * Sticky, always visible (no hide-on-scroll). 64px desktop, 56px mobile;
 * html scroll-padding-top matches (globals.css), so anchor targets and
 * focused elements are never hidden under it (WCAG 2.4.11).
 *
 * The drawer is a native modal <dialog>: the page behind it is inert,
 * focus stays inside, Esc closes it and focus returns to the Menu button.
 */

/*
 * Nav spacing (nav.gap, measured for AC-H2): labels sit 24px apart, made of
 * a space.8 gap plus nav.itemPaddingX on each side. The nav is inline from
 * xl (1280px); below that it is in the drawer, because the six Finnish
 * labels do not fit at 1024 to 1279px (PRD 6.1, responsive behaviour).
 */
const navLinkClass =
  "inline-flex min-h-control items-center rounded-control px-nav-item-x text-ui text-ink decoration-2 decoration-(--color-text-heading-brand) underline-offset-[0.35em] hover:underline aria-[current=page]:underline";

/* Header CTA (P10): secondary outline, 2px Navy; hover fills Navy. */
const ctaClass =
  "border-2! [--focus-ring-edge:2px] hover:bg-surface-deep hover:text-ink-on-deep hover:no-underline! hover:shadow-none!";

function NavList({
  items,
  pathname,
  className,
  linkClassName,
  onNavigate,
  firstLinkRef,
}: {
  items: NavItem[];
  pathname: string;
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
  firstLinkRef?: React.Ref<HTMLAnchorElement>;
}) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={item.href}>
          <NextLink
            ref={i === 0 ? firstLinkRef : undefined}
            href={item.href}
            aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
            onClick={onNavigate}
            className={cx(navLinkClass, linkClassName)}
          >
            {item.label}
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className="size-24 shrink-0"
      style={{ strokeWidth: "var(--icon-stroke)" }}
    >
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  const pathname = usePathname() ?? "/";
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);

  function openDrawer() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    // PRD 6.1: focus moves to the first link on open.
    firstLinkRef.current?.focus();
  }

  function closeDrawer() {
    dialogRef.current?.close();
  }

  // Close the drawer if the viewport grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(width >= 80rem)");
    const onChange = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const cta = anchors.buildTeam[locale];

  return (
    <header
      data-ground="paper"
      className="sticky top-0 z-20 border-b border-input bg-surface-page text-ink"
    >
      <div
        className={cx(
          containerClass,
          "flex h-(--site-header-height) items-center justify-between gap-16",
        )}
      >
        <Logo locale={locale} />

        {/* Desktop */}
        <div className="hidden items-center gap-16 xl:flex">
          <nav aria-label={copy.navLabel}>
            <NavList items={copy.nav} pathname={pathname} className="flex items-center gap-x-8" />
          </nav>
          <LanguageSwitcher locale={locale} />
          <Button
            href={cta}
            variant="secondary"
            className={cx(ctaClass, "px-16! whitespace-nowrap")}
          >
            {copy.cta}
          </Button>
        </div>

        {/* Mobile */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={drawerId}
          onClick={openDrawer}
          className="inline-flex min-h-control items-center gap-8 rounded-control px-8 text-ui text-ink underline-offset-[0.35em] hover:underline xl:hidden"
        >
          <MenuIcon open={false} />
          {copy.menu}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label={copy.menu}
        data-scroll-lock=""
        data-ground="paper"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop targets the dialog itself.
          if (e.target === e.currentTarget) closeDrawer();
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none border-0 bg-surface-page p-0 text-ink backdrop:bg-ink/60 sm:w-[calc(var(--space-96)*4)] xl:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-(--site-header-height) items-center justify-between gap-16 border-b border-input px-gutter sm:px-24">
            <Logo locale={locale} onNavigate={closeDrawer} />
            <button
              type="button"
              onClick={closeDrawer}
              className="inline-flex min-h-control items-center gap-8 rounded-control px-8 text-ui text-ink underline-offset-[0.35em] hover:underline"
            >
              <MenuIcon open />
              {copy.close}
            </button>
          </div>
          <nav
            aria-label={copy.navLabel}
            className="border-b border-input px-gutter py-16 sm:px-24"
          >
            <NavList
              items={copy.nav}
              pathname={pathname}
              className="grid"
              linkClassName="w-full text-button!"
              onNavigate={closeDrawer}
              firstLinkRef={firstLinkRef}
            />
          </nav>
          <div className="grid gap-24 px-gutter py-24 sm:px-24">
            <LanguageSwitcher
              locale={locale}
              variant="names"
              onNavigate={closeDrawer}
              className="-mx-8"
            />
            <Button
              href={cta}
              variant="secondary"
              className={cx(ctaClass, "w-full")}
              onClick={closeDrawer}
            >
              {copy.cta}
            </Button>
            <p
              lang={locale === "en" ? undefined : "en"}
              className="text-ui font-regular text-ink-meta"
            >
              {english.endorsement}
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
