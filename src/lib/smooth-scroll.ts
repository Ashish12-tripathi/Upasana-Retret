import type Lenis from "lenis";

/*
 * Shared handle to the page's Lenis smooth-scroll instance, so components can
 * pause scrolling (e.g. while the mobile menu is open). `null` when smooth
 * scrolling is off (reduced motion) or not mounted yet.
 */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}
