import { Inter, Montserrat } from "next/font/google";

/*
 * Fonts per PRD 4.4. next/font downloads the files at build time and
 * self-hosts them as WOFF2. Latin Extended covers ä, ö and å.
 */

// Display and headings: Montserrat 500 to 600 only (PRD 4.4.1, P6).
// Preloaded, because the H1 uses it (PRD 4.4.2).
export const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-montserrat",
});

// Body and UI: Inter as a variable font (covers 400 and 600).
// Not preloaded: only the H1 font is preloaded (PRD 4.4.2).
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
  preload: false,
});
