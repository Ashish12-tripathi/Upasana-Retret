import { extendTailwindMerge, type ClassNameValue } from "tailwind-merge";

/*
 * tailwind-merge resolves conflicting classes so the last one wins
 * (e.g. cn("inline-flex", "hidden") -> "hidden"), which lets components accept
 * className overrides reliably.
 *
 * It must know the custom tokens from globals.css; otherwise it misreads them,
 * e.g. treats `text-display-lg` as a colour and drops it next to `text-primary`.
 * Keep this in sync when adding tokens to @theme or new @utility classes.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["2xs", "3xs", "display-hero", "display-xl", "display-lg", "display-md", "display-sm"],
      spacing: ["gutter"],
      shadow: ["soft", "float", "gold-glow"],
      animate: [
        "rise",
        "word-rise",
        "fade-in",
        "hero-image",
        "mist",
        "mist-slow",
        "scroll-cue",
        "curtain-lift",
        "line-grow",
        "loader-in",
        "header-in",
        "float",
      ],
      ease: ["out-expo"],
    },
    classGroups: {
      "bg-image": [{ bg: ["hero-veil", "photo-veil", "card-veil", "forest-deep"] }],
    },
  },
});

/** Joins class names, skipping falsy values and resolving Tailwind conflicts (last wins). */
export function cn(...classes: ClassNameValue[]): string {
  return twMerge(classes);
}
