/** Joins class names, skipping empty values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Tone of the nearest surface behind a component (PRD 4.3.3, 4.3.4).
 * "dark" is Navy or Spruce with no panel between. Passing a tone sets
 * data-surface on the element, so the focus ring and the red button
 * border resolve for that surface. Leave it out to inherit from the
 * nearest data-ground or data-surface ancestor.
 */
export type Tone = "light" | "dark";

export function surfaceAttr(tone: Tone | undefined): { "data-surface"?: Tone } {
  return tone ? { "data-surface": tone } : {};
}
