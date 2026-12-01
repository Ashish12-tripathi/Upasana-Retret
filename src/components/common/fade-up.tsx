"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

type FadeUpProps = {
  children: ReactNode;
  /** Seconds before the fade starts. */
  delay?: number;
  className?: string;
};

/**
 * Fades its content up once, when it first scrolls into view.
 * Reduced motion: `reducedMotion="user"` drops the movement and keeps the fade. The
 * start state is the same on server and client, so hydration always matches.
 */
export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
