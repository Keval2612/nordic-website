"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TextLink } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { nordicHeliosMapLocation, type english } from "@/lib/copy";

/*
 * "Our partners" map for the footer (Proposed, owner request 17 Dec 2026).
 * Layout after the locations map on https://netcompany.com/ (checked
 * 17 Dec 2026): a large, quiet dot map with a few labelled markers.
 *
 * Map: public/maps/world-dots.svg, a dot grid built from Natural Earth
 * 110m land (public domain). It is a CSS mask, so its colour is a footer
 * token. Equirectangular, lon -180..180, lat 80..-58: keep MAP in step
 * with the file.
 *
 * Each wordmark opens a card with the company's office and website.
 */

type Partner = (typeof english.partners)[number];
type MapCompany = Partner | typeof nordicHeliosMapLocation;

const MAP = { latTop: 80, latBottom: -58, aspect: 552 / 1440 } as const;

// Let the clustered European wordmarks face away from their projected points.
const markerOffsets = {
  center: ["0px", "0px"],
  west: ["calc(-1 * var(--marker-width) / 2 - 4px)", "0px"],
  northEast: ["calc(var(--marker-width) / 2 + 4px)", "-8px"],
  south: ["calc(-0.2 * var(--marker-width))", "calc(var(--marker-height) / 2 + 12px)"],
} as const;

function markerPosition(company: MapCompany): CSSProperties {
  const x = ((company.lon + 180) / 360) * 100;
  const y = ((MAP.latTop - company.lat) / (MAP.latTop - MAP.latBottom)) * 100 * MAP.aspect;
  const [offsetX, offsetY] = markerOffsets[company.markerPlacement];
  const side = company.id === "marici" ? "var(--marker-width)" : "calc(-1 * var(--card-width))";
  return {
    "--marker-left": `calc(${x}cqw + ${offsetX} - var(--marker-width) / 2)`,
    "--marker-top": `max(0px, calc(${y}cqw + ${offsetY} - var(--marker-height) / 2))`,
    "--card-side": side,
    left: "var(--marker-left)",
    top: "var(--marker-top)",
  } as CSSProperties;
}

// Position cards against the bottom on narrow maps and alongside the marker
// on desktop. The coordinates are relative to the button, the bounds to the map.
const cardPosition = {
  "--card-inline-min": "calc(-1 * var(--marker-left))",
  "--card-inline-max": "calc(100cqw - var(--marker-left) - var(--card-width))",
  "--card-centered": "calc((var(--marker-width) - var(--card-width)) / 2)",
  "--card-bottom": "calc(var(--marker-top) + var(--marker-height) - 100cqh)",
  "--card-top": "min(0px, calc(100cqh - var(--card-limit) - var(--marker-top)))",
  "--card-narrow-left":
    "clamp(var(--card-inline-min), var(--card-centered), var(--card-inline-max))",
  "--card-wide-left": "clamp(var(--card-inline-min), var(--card-side), var(--card-inline-max))",
} as CSSProperties;

// These two transparent assets have dark lettering that needs more contrast on navy.
const logoOnNavy: Partial<Record<MapCompany["id"], string>> = {
  marici: "brightness-[4]",
  "helios-solutions": "brightness-[3.5]",
};

export function PartnerMap({
  partners,
  mapLabel,
  closeLabel,
  lang,
}: {
  partners: readonly Partner[];
  mapLabel: string;
  closeLabel: string;
  lang?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const markersRef = useRef<HTMLUListElement>(null);
  const pointerExit = useRef<number | undefined>(undefined);
  // Was the card open when the pointer went down? Lets a tap toggle even
  // though the tap also focuses the button (which opens it).
  const openAtPointerDown = useRef(false);
  const pointerType = useRef<string>("mouse");

  useEffect(() => () => window.clearTimeout(pointerExit.current), []);

  useEffect(() => {
    if (!open) return;
    const marker = markersRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]');
    const onDown = (event: PointerEvent) => {
      if (!marker?.parentElement?.contains(event.target as Node)) setOpen(null);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (marker?.parentElement?.contains(document.activeElement)) marker.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div lang={lang} className="relative mx-auto min-h-[8rem] w-full max-w-[45rem]">
      <div
        aria-hidden="true"
        className="aspect-[1440/552] bg-ink-secondary-on-deep/35 [mask-image:url(/maps/world-dots.svg)] [mask-size:100%_100%] [mask-repeat:no-repeat]"
      />

      <ul
        ref={markersRef}
        className="[container-type:size] absolute inset-0 [--card-limit:min(9rem,100cqh)] [--card-width:min(15rem,100cqw)] [--marker-height:2rem] [--marker-width:clamp(3rem,21cqw,7rem)] sm:[--marker-height:2.75rem]"
        aria-label={mapLabel}
      >
        {[...partners, nordicHeliosMapLocation].map((company) => {
          const isOpen = open === company.id;
          const cardId = `partner-card-${company.id}`;
          return (
            <li
              key={company.id}
              className={cx("absolute h-(--marker-height) w-(--marker-width)", isOpen && "z-10")}
              style={markerPosition(company)}
              onPointerEnter={(event) => {
                window.clearTimeout(pointerExit.current);
                const focusedLink =
                  document.activeElement instanceof HTMLAnchorElement &&
                  markersRef.current?.contains(document.activeElement);
                if (event.pointerType === "mouse" && !focusedLink) setOpen(company.id);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                  const marker = event.currentTarget;
                  pointerExit.current = window.setTimeout(() => {
                    if (!marker.contains(document.activeElement)) {
                      setOpen((id) => (id === company.id ? null : id));
                    }
                  }, 180);
                }
              }}
              onFocus={() => setOpen(company.id)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setOpen((id) => (id === company.id ? null : id));
                }
              }}
            >
              <button
                type="button"
                aria-label={company.name}
                aria-expanded={isOpen}
                aria-controls={cardId}
                data-surface="dark"
                onPointerDown={(event) => {
                  pointerType.current = event.pointerType;
                  openAtPointerDown.current = isOpen;
                }}
                onClick={(event) => {
                  const toggle = event.detail > 0 && pointerType.current !== "mouse";
                  setOpen(toggle && openAtPointerDown.current ? null : company.id);
                  pointerType.current = "mouse";
                }}
                className="grid size-full place-items-center rounded-control"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- reuse the static wordmark */}
                <img
                  src={company.logo.src}
                  width={company.logo.width}
                  height={company.logo.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cx("max-h-full w-full object-contain", logoOnNavy[company.id])}
                />
              </button>

              <div
                id={cardId}
                data-surface="light"
                inert={!isOpen}
                style={cardPosition}
                className={cx(
                  "absolute bottom-(--card-bottom) left-(--card-narrow-left) max-h-(--card-limit) w-(--card-width) overflow-y-auto overscroll-contain rounded-control bg-surface-page px-12 py-8 text-ink transition-opacity duration-(--motion-duration-fast) motion-reduce:transition-none lg:top-(--card-top) lg:bottom-auto lg:left-(--card-wide-left)",
                  isOpen ? "visible opacity-100" : "invisible opacity-0",
                )}
              >
                <div className="grid gap-4">
                  <p className="pr-24 font-sans text-ui font-semibold">{company.fullName}</p>
                  <p className="text-ui font-regular text-ink-secondary">
                    {"mapLocation" in company ? company.mapLocation : company.location}
                  </p>
                  {company.address && (
                    <p className="text-ui font-regular text-ink-secondary">
                      {company.address.join(", ")}
                    </p>
                  )}
                  <TextLink
                    href={company.href}
                    className="inline-flex min-h-24 w-fit items-center text-ui wrap-anywhere"
                  >
                    {company.domain}
                  </TextLink>
                  <button
                    type="button"
                    aria-label={closeLabel}
                    className="absolute top-4 right-4 grid size-24 place-items-center rounded-control text-body"
                    onClick={(event) => {
                      event.currentTarget.closest("li")?.querySelector("button")?.focus();
                      setOpen(null);
                    }}
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
