import { Manrope } from "next/font/google";

/*
 * Font: Manrope for headings, body and UI (Proposed: departs from the
 * brand kit's Montserrat + Inter pair). next/font downloads the files at
 * build time and self-hosts them as WOFF2. Latin Extended covers ä, ö and å.
 * Variable font: covers 400 (body), 500 (nav), 600 (buttons, section
 * headings) and 700 (major headings). Preloaded, because the H1 uses it.
 */
export const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});
