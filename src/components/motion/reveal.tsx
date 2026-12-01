"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { EASE_OUT_EXPO, REVEAL_VIEWPORT } from "./config";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait after the element scrolls into view. */
  delay?: number;
  /** Distance (px) the element rises from. */
  y?: number;
};

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ delay = 0, y = 40, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
