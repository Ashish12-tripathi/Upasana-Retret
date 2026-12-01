"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Site-wide motion settings. With `reducedMotion="user"`, visitors who ask their
 * OS for reduced motion get instant transforms (fades still run) from every
 * motion component, matching the CSS rule in globals.css.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
