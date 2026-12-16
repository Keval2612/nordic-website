"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { english, frameCopy, type Intent, type NavItem } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { anchors, isCurrent, pages } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

/*
 * Site header (PRD 6.1, wireframe 7.1), with step 5 patterns:
 *
 * - "How can we help?" panel (Proposed; Reaktor, L&T Technology Services,
 *   inspiration board move 6): the CTA opens an inline panel with topic
 *   chips that start the team-builder at the right step. Departs from
 *   PRD 6.1 (CTA is a plain link).
 * - Transparent over the home hero, solid Paper with a soft shadow after
 *   scrolling (Proposed; departs from PRD 6.1 "not transparent over the
 *   hero").
 * - Hides when scrolling down and returns when scrolling up (Proposed;
 *   Systematic; departs from PRD 6.1 "no hide-on-scroll"). It never hides
 *   near the top, while focus is inside it, or while the panel or drawer is
 *   open. Under reduced motion it hides and returns without animation.
 *
 * Desktop (>= xl): logo, six nav items, EN | FI, CTA. Mobile (< xl): logo
 * and a Menu button that opens a native modal <dialog> drawer: the page
 * behind is inert, Esc closes it and focus returns to the Menu button.
 * Nav labels sit 24px apart (space.8 gap plus nav.itemPaddingX each side).
 */

/** Team-builder intent request, picked up by the team-builder. */
export const INTENT_EVENT = "nh:intent";

function chipHref(locale: Locale, intent: Intent): string {
  return `${pages.home[locale]}?intent=${intent}${anchors.buildTeam[locale].replace(/^.*#/, "#")}`;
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

function HelpChips({
  locale,
  onPick,
  firstRef,
  className,
}: {
  locale: Locale;
  onPick: () => void;
  firstRef?: React.Ref<HTMLAnchorElement>;
  className?: string;
}) {
  const copy = frameCopy[locale];
  return (
    <ul className={cx("flex flex-wrap gap-8", className)}>
      {copy.helpChips.map((chip, i) => (
        <li key={chip.label} className="max-w-full">
          <NextLink
            ref={i === 0 ? firstRef : undefined}
            href={chip.intent ? chipHref(locale, chip.intent) : (chip.href ?? "/")}
            onClick={() => {
              if (chip.intent) {
                window.dispatchEvent(new CustomEvent(INTENT_EVENT, { detail: chip.intent }));
              }
              onPick();
            }}
            className="inline-flex min-h-control max-w-full items-center rounded-control border border-action-secondary px-16 text-ui wrap-break-word text-ink-brand transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-deep hover:text-ink-on-deep"
          >
            {chip.label}
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  const pathname = usePathname() ?? "/";
  const isHome = pathname === pages.home[locale] || pathname === pages.home[locale].slice(0, -1);
  const drawerId = useId();
  const panelId = useId();
  const panelTitleId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const firstChipRef = useRef<HTMLAnchorElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const overHero = isHome && !scrolled && !panelOpen;
  const tone = overHero ? "dark" : "light";

  /* Scroll: solid after leaving the top, hide on scroll down. */
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const header = headerRef.current;
        const height = header?.offsetHeight ?? 64;
        setScrolled(y > 8);
        const focusInside = header?.contains(document.activeElement) ?? false;
        if (y < height * 2 || y < lastY - 4 || focusInside) setHidden(false);
        else if (y > lastY + 4) setHidden(true);
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isHidden = hidden && !panelOpen && !drawerOpen;

  const closePanel = useCallback((returnFocus: boolean) => {
    setPanelOpen(false);
    if (returnFocus) ctaRef.current?.focus();
  }, []);

  /* Panel: focus the first chip; Esc closes and returns focus; a click
     outside closes. */
  useEffect(() => {
    if (!panelOpen) return;
    firstChipRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) closePanel(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panelOpen, closePanel]);

  /* Close the panel on navigation (state reset during render, not in an
     effect). */
  const [panelPath, setPanelPath] = useState(pathname);
  if (panelPath !== pathname) {
    setPanelPath(pathname);
    setPanelOpen(false);
  }

  function openDrawer() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
    firstLinkRef.current?.focus();
  }

  function closeDrawer() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const query = window.matchMedia("(width >= 80rem)");
    const onChange = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const navLinkClass = cx(
    "inline-flex min-h-control items-center rounded-control px-nav-item-x text-ui decoration-2 underline-offset-[0.35em] hover:underline aria-[current=page]:underline",
    tone === "dark"
      ? "text-ink-on-deep decoration-(--color-text-on-deep)"
      : "text-ink decoration-(--color-text-heading-brand)",
  );

  function navList(items: NavItem[], drawer: boolean) {
    return (
      <ul className={drawer ? "grid" : "flex items-center gap-x-8"}>
        {items.map((item, i) => (
          <li key={item.href}>
            <NextLink
              ref={drawer && i === 0 ? firstLinkRef : undefined}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onClick={drawer ? closeDrawer : undefined}
              className={
                drawer
                  ? "inline-flex min-h-control w-full items-center rounded-control px-nav-item-x text-button text-ink decoration-(--color-text-heading-brand) decoration-2 underline-offset-[0.35em] hover:underline aria-[current=page]:underline"
                  : navLinkClass
              }
            >
              {item.label}
            </NextLink>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <header
      ref={headerRef}
      data-ground={tone === "dark" ? "navy" : "paper"}
      onBlur={(e) => {
        // Close the panel when focus leaves the header.
        if (panelOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPanelOpen(false);
        }
      }}
      className={cx(
        "sticky top-0 z-20 border-b transition-[background-color,border-color,box-shadow,translate] duration-(--motion-duration-base) ease-(--motion-ease-out)",
        overHero
          ? "border-transparent bg-transparent text-ink-on-deep"
          : "border-input bg-surface-page text-ink",
        scrolled && !overHero && "shadow-lift",
        isHidden && "-translate-y-full",
      )}
    >
      <div
        className={cx(
          containerClass,
          "flex h-(--site-header-height) items-center justify-between gap-16",
        )}
      >
        <Logo locale={locale} tone={tone} />

        {/* Desktop */}
        <div className="hidden items-center gap-16 xl:flex">
          <nav aria-label={copy.navLabel}>{navList(copy.nav, false)}</nav>
          <LanguageSwitcher locale={locale} tone={tone} />
          <button
            ref={ctaRef}
            type="button"
            aria-expanded={panelOpen}
            aria-controls={panelId}
            onClick={() => (panelOpen ? closePanel(false) : setPanelOpen(true))}
            data-surface={tone}
            className={cx(
              "group inline-flex min-h-control items-center gap-8 rounded-control border-2 px-16 text-button whitespace-nowrap transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) [--focus-ring-edge:2px]",
              tone === "dark"
                ? "border-action-secondary-on-deep text-ink-on-deep hover:bg-surface-page hover:text-ink-brand"
                : "border-action-secondary text-ink-brand hover:bg-surface-deep hover:text-ink-on-deep aria-expanded:bg-surface-deep aria-expanded:text-ink-on-deep",
            )}
          >
            {copy.cta}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="size-16 shrink-0 transition-transform duration-(--motion-duration-fast) group-aria-expanded:rotate-180"
              style={{ strokeWidth: "var(--icon-stroke)" }}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Mobile */}
        <button
          type="button"
          aria-expanded={drawerOpen}
          aria-controls={drawerId}
          onClick={openDrawer}
          data-surface={tone}
          className={cx(
            "inline-flex min-h-control items-center gap-8 rounded-control px-8 text-ui underline-offset-[0.35em] hover:underline xl:hidden",
            tone === "dark" ? "text-ink-on-deep" : "text-ink",
          )}
        >
          <MenuIcon open={false} />
          {copy.menu}
        </button>
      </div>

      {/* "How can we help?" panel (desktop). A disclosure, not a dialog. */}
      <div
        id={panelId}
        hidden={!panelOpen}
        className={cx(containerClass, "absolute inset-x-0 top-full hidden xl:block")}
      >
        <div
          role="region"
          aria-labelledby={panelTitleId}
          data-surface="light"
          className="ml-auto max-w-[calc(var(--space-96)*5)] rounded-b-panel border border-t-0 border-input bg-surface p-24 text-ink shadow-lift"
        >
          <p id={panelTitleId} className="mb-16 font-display text-h3 text-ink-brand">
            {copy.helpTitle}
          </p>
          <HelpChips locale={locale} firstRef={firstChipRef} onPick={() => closePanel(false)} />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label={copy.menu}
        data-scroll-lock=""
        data-ground="paper"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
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
            {navList(copy.nav, true)}
          </nav>
          <div className="grid gap-24 px-gutter py-24 sm:px-24">
            <LanguageSwitcher
              locale={locale}
              variant="names"
              onNavigate={closeDrawer}
              className="-mx-8"
            />
            <div>
              <p className="mb-12 font-display text-h3 text-ink-brand">{copy.helpTitle}</p>
              <HelpChips locale={locale} onPick={closeDrawer} />
            </div>
            <Button
              href={anchors.buildTeam[locale]}
              variant="secondary"
              arrow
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
