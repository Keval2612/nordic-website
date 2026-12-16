import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads tokens back from src/styles/tokens.css, so the style guide shows
 * the values the site really uses. Server only: it runs at build time,
 * during prerender.
 */

const TOKENS_FILE = path.join(process.cwd(), "src", "styles", "tokens.css");

export type TokenReader = {
  /** The declared value, for example `var(--color-ref-ink-950)` or `1.6`. */
  raw: (name: string) => string;
  /** Follows var() references to a #RRGGBB value. */
  hex: (name: string) => string;
  /** Follows var() references to the Tier 1 variable that holds the hex. */
  ref: (name: string) => string;
};

/**
 * The first declaration of each variable wins. That is the :root value,
 * before the surface-context overrides and the Tailwind aliases.
 */
export function readTokens(): TokenReader {
  const css = readFileSync(TOKENS_FILE, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const declarations = new Map<string, string>();
  for (const m of css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    if (!declarations.has(m[1])) declarations.set(m[1], m[2].trim());
  }

  const raw = (name: string): string => {
    const value = declarations.get(name);
    if (value === undefined) throw new Error(`tokens.css: ${name} is not declared`);
    return value;
  };

  const ref = (name: string, seen: string[] = []): string => {
    if (seen.includes(name)) throw new Error(`tokens.css: circular reference ${seen.join(" > ")}`);
    const next = /^var\((--[a-z0-9-]+)\)$/i.exec(raw(name));
    return next ? ref(next[1], [...seen, name]) : name;
  };

  const hex = (name: string): string => {
    const source = ref(name);
    const value = raw(source);
    if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`tokens.css: ${name} is not a hex colour`);
    return value.toUpperCase();
  };

  return { raw, hex, ref: (name) => ref(name) };
}
