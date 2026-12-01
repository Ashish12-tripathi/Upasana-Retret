import type { CSSProperties } from "react";

/*
 * Homepage intro choreography (seconds), matching the reference design:
 *   0.0s  loader curtain shows the logo
 *   1.5s  curtain lifts (CSS, globals.css `animate-curtain-lift`, 1s)
 *   1.7s  hero content starts revealing      <- INTRO_DELAY
 *   1.9s  header slides in
 *   2.9s  booking card rises
 * Keep these in sync with `--animate-curtain-lift` in globals.css.
 */
export const INTRO_DELAY = 1.7;

export const introTimings = {
  heroImage: 1.2,
  eyebrow: INTRO_DELAY,
  /** First headline word; each next word follows by `wordStagger`. */
  headline: INTRO_DELAY + 0.15,
  wordStagger: 0.09,
  description: INTRO_DELAY + 0.75,
  actions: INTRO_DELAY + 0.95,
  particles: INTRO_DELAY + 0.6,
  scrollCue: INTRO_DELAY + 1.4,
  header: 1.9,
  booking: 2.9,
} as const;

/** Inline style that delays a CSS animation. */
export const animationDelay = (seconds: number, duration?: number): CSSProperties => ({
  animationDelay: `${seconds}s`,
  ...(duration !== undefined && { animationDuration: `${duration}s` }),
});
