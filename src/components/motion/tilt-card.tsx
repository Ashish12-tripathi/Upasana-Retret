"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

type TiltCardProps = {
  children: ReactNode;
  /** Classes for the outer (perspective) wrapper. */
  className?: string;
  /** Classes for the inner 3D stage that tilts; children are positioned in it. */
  stageClassName?: string;
  /** Maximum tilt in degrees. */
  max?: number;
  /** Soft light sheen that follows the pointer across the stage. */
  glare?: boolean;
};

/**
 * 3D perspective tilt that follows the mouse (touch stays flat).
 * The stage keeps `preserve-3d`, so direct children given a `z` depth
 * (e.g. <motion.div style={{ z: 60 }}>) separate into real 3D layers.
 */
export function TiltCard({ children, className, stageClassName, max = 6, glare = false }: TiltCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 140, damping: 16 });
  const springY = useSpring(rotateY, { stiffness: 140, damping: 16 });

  // Glare position (%) and strength follow the pointer with the same spring feel.
  const glareX = useSpring(useMotionValue(50), { stiffness: 120, damping: 20 });
  const glareY = useSpring(useMotionValue(50), { stiffness: 120, damping: 20 });
  const glareOpacity = useSpring(0, { stiffness: 120, damping: 20 });
  const glareBackground = useMotionTemplate`radial-gradient(40% 50% at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.35), transparent 70%)`;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
    if (glare) {
      glareX.set((px + 0.5) * 100);
      glareY.set((py + 0.5) * 100);
      glareOpacity.set(1);
    }
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div className={cn("perspective-[1400px]", className)}>
      <motion.div
        ref={stageRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        className={cn("will-change-transform", stageClassName)}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground, opacity: glareOpacity, z: 1 }}
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
          />
        )}
      </motion.div>
    </div>
  );
}
