import { Manrope, Playfair_Display } from "next/font/google";

/*
 * Brand fonts, self-hosted at build time by next/font (no runtime request to Google,
 * no layout shift). Both are variable fonts, so a single file per style covers every
 * weight: Playfair Display 400–900 (+ italic), Manrope 200–800.
 *
 * Each font exposes a CSS variable that globals.css maps to Tailwind's
 * `font-display` and `font-sans` utilities.
 */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair-display",
});

export const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

/** Class names that register both font variables; apply to <html>. */
export const fontVariables = `${playfairDisplay.variable} ${manrope.variable}`;
