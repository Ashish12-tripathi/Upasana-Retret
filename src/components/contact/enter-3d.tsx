"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

type Enter3DProps = {
  children: ReactNode;
  /** Side the card swings in from: it starts turned away on that side. */
  from: "left" | "right";
  /** Seconds before the entrance starts. */
  delay?: number;
  className?: string;
};

/**
 * 3D entrance: the card rises and swings flat, like a door opening toward the viewer,
 * once, when it first scrolls into view. Only transform and opacity animate.
 * Reduced motion keeps the fade and drops the movement.
 */
export function Enter3D({ children, from, delay = 0, className }: Enter3DProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 10, rotateY: from === "left" ? 14 : -14 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1400, transformOrigin: from === "left" ? "left center" : "right center" }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
