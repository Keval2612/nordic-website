"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { ChevronDownIcon } from "@/components/ui/icons";
import { english, frameCopy, languageCopy, type Intent, type NavItem } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { anchors, isCurrent, pages } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

const navLink =
  "inline-flex min-h-control items-center rounded-full font-semibold text-ink transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-subtle";
const disclosureSurface =
  "absolute top-full right-0 z-10 mt-8 rounded-control border border-input/30 bg-surface p-8 text-ink shadow-lift transition-[opacity,translate] duration-(--motion-duration-fast) ease-(--motion-ease-out) motion-reduce:translate-y-0";
const disclosureClosed = "invisible -translate-y-4 opacity-0";
const disclosureIcon =
  "size-16 shrink-0 transition-transform duration-(--motion-duration-fast) motion-safe:group-aria-expanded:rotate-180";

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
  className = "flex flex-wrap gap-8",
}: {
  locale: Locale;
  onPick: () => void;
  firstRef?: React.Ref<HTMLAnchorElement>;
  className?: string;
}) {
  const copy = frameCopy[locale];
  return (
    <ul className={className}>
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
            className="inline-flex min-h-control w-full items-center rounded-control px-8 py-8 text-ui text-ink-brand transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-cool"
          >
            <span className="min-w-0 wrap-anywhere">{chip.label}</span>
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  const pathname = usePathname() ?? "/";
  const drawerId = useId();
  const panelId = useId();
  const panelTitleId = useId();
  const languageId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const firstChipRef = useRef<HTMLAnchorElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const languageRef = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [disclosure, setDisclosure] = useState<"language" | "team" | null>(null);
  const languageOpen = disclosure === "language";
  const teamOpen = disclosure === "team";

  useEffect(() => {
    if (!disclosure) return;
    const trigger = disclosure === "team" ? ctaRef.current : languageRef.current;
    if (disclosure === "team") firstChipRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        trigger?.focus({ preventScroll: true });
        setDisclosure(null);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!trigger?.parentElement?.contains(e.target as Node)) setDisclosure(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [disclosure]);

  const [panelPath, setPanelPath] = useState(pathname);
  if (panelPath !== pathname) {
    setPanelPath(pathname);
    setDisclosure(null);
  }

  function closeOnBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) setDisclosure(null);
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
      else setDisclosure(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  function navList(items: NavItem[], drawer: boolean) {
    return (
      <ul className={drawer ? "grid gap-4" : "flex items-center gap-4"}>
        {items.map((item, i) => {
          const current = isCurrent(pathname, item.href)
            ? "page"
            : item.href === pages.insights[locale] && pathname.startsWith(item.href)
              ? "location"
              : undefined;
          return (
            <li key={item.href}>
              <NextLink
                ref={drawer && i === 0 ? firstLinkRef : undefined}
                href={item.href}
                aria-current={current}
                onClick={drawer ? closeDrawer : undefined}
                className={cx(
                  navLink,
                  drawer ? "w-full px-8 text-button" : "whitespace-nowrap",
                  !drawer && (locale === "fi" ? "px-[5px] text-[0.8125rem]" : "px-8 text-ui"),
                  current && "bg-surface-cool text-ink-brand hover:bg-surface-cool",
                )}
              >
                {item.label}
              </NextLink>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <header data-ground="paper" className="sticky top-0 z-20">
      <div className={cx(containerClass, "flex h-(--site-header-height) items-center")}>
        <div className="flex h-[calc(var(--site-header-height)-var(--space-8))] w-full items-center justify-between gap-8 rounded-panel border border-input/25 bg-surface-page px-8 shadow-[0_4px_16px_color-mix(in_srgb,var(--color-text-primary)_9%,transparent)] xl:grid xl:h-64 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-12 xl:px-12">
          <Logo locale={locale} />

          <nav aria-label={copy.navLabel} className="hidden justify-self-center xl:block">
            {navList(copy.nav, false)}
          </nav>

          <div className="hidden items-center gap-8 xl:flex">
            <div className="relative" onBlur={closeOnBlur}>
              <button
                ref={languageRef}
                type="button"
                aria-expanded={languageOpen}
                aria-controls={languageId}
                onClick={() => setDisclosure(languageOpen ? null : "language")}
                className={cx(
                  navLink,
                  "group cursor-pointer gap-4 px-8 text-ui whitespace-nowrap aria-expanded:bg-surface-cool",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                  focusable="false"
                  className="size-16 shrink-0"
                  style={{ strokeWidth: "var(--icon-stroke)" }}
                >
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <path d="M3 12h18" />
                </svg>
                {languageCopy[locale].name}
                <span className="sr-only">
                  {locale === "fi" ? ", vaihda kieltä" : ", change language"}
                </span>
                <ChevronDownIcon className={disclosureIcon} />
              </button>
              <div
                id={languageId}
                inert={!languageOpen}
                className={cx(
                  disclosureSurface,
                  "min-w-[10rem]",
                  !languageOpen && disclosureClosed,
                )}
              >
                <LanguageSwitcher
                  locale={locale}
                  variant="dropdown"
                  onNavigate={() => setDisclosure(null)}
                />
              </div>
            </div>

            <div className="relative" onBlur={closeOnBlur}>
              <button
                ref={ctaRef}
                type="button"
                aria-expanded={teamOpen}
                aria-controls={panelId}
                onClick={() => setDisclosure(teamOpen ? null : "team")}
                className="group inline-flex min-h-control cursor-pointer items-center gap-4 rounded-control bg-action-primary px-12 text-ui font-semibold whitespace-nowrap text-action-primary-fg transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-action-primary-hover aria-expanded:bg-action-primary-hover"
              >
                {copy.cta}
                <ChevronDownIcon className={disclosureIcon} />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={panelTitleId}
                inert={!teamOpen}
                className={cx(disclosureSurface, "w-[22rem]", !teamOpen && disclosureClosed)}
              >
                <p id={panelTitleId} className="px-8 py-8 text-ui font-semibold text-ink-brand">
                  {copy.helpTitle}
                </p>
                <HelpChips
                  locale={locale}
                  firstRef={firstChipRef}
                  className="grid grid-cols-2 gap-4"
                  onPick={() => setDisclosure(null)}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            onClick={openDrawer}
            className={cx(navLink, "cursor-pointer gap-8 px-8 text-ui xl:hidden")}
          >
            <MenuIcon open={false} />
            {copy.menu}
          </button>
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
            <Button href={anchors.buildTeam[locale]} arrow onClick={closeDrawer}>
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
