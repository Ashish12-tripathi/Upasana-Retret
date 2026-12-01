"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

import { EASE_OUT_EXPO, REVEAL_VIEWPORT } from "./config";

type ClipRevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait after the element scrolls into view. */
  delay?: number;
};

/** Unveils its content with a cinematic wipe up from the bottom edge. */
export function ClipReveal({ children, className, delay = 0 }: ClipRevealProps) {
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}
