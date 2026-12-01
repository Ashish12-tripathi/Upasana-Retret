"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { createContext, useContext, type CSSProperties, type PointerEvent, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

/*
 * Reusable 3D tilt effect.
 *
 *   <Tilt3D max={8}>
 *     <Tilt3DLayer depth={-60}>…back…</Tilt3DLayer>
 *     <Tilt3DLayer depth={0} className="overflow-hidden rounded-2xl">
 *       <Image … />
 *       <Tilt3DGlare />
 *     </Tilt3DLayer>
 *     <Tilt3DLayer depth={70}>…floating badge…</Tilt3DLayer>
 *   </Tilt3D>
 *
 * - Tilt3D: the stage. Tilts toward the mouse (spring smoothed) and springs back to flat
 *   on leave. Its inner element is a `group/tilt`, so children can react to hover with
 *   `group-hover/tilt:` classes.
 * - Tilt3DLayer: a child set forward (positive depth) or back (negative) in px.
 *   Note: `overflow-hidden` on a layer flattens what is inside it, so put layers side by
 *   side rather than nesting depth inside a clipped layer.
 * - Tilt3DGlare: a soft light that follows the cursor; place it inside a clipped layer.
 *
 * Tilt and glare run for mouse pointers only (touch keeps the static depth), and are off
 * for reduced motion. Only transform and opacity animate.
 */

type GlareContextValue = { background: MotionValue<string>; opacity: MotionValue<number> } | null;
const GlareContext = createContext<GlareContextValue>(null);

const SPRING = { stiffness: 130, damping: 20, mass: 0.7 };

type Tilt3DProps = {
  children: ReactNode;
  /** Maximum tilt in degrees. Defaults to 8. */
  max?: number;
  /** CSS perspective in px; smaller is more dramatic. Defaults to 1400. */
  perspective?: number;
  /** Classes for the outer (perspective) element. */
  className?: string;
  /** Classes for the inner (tilting, 3D) element: size it here. */
  innerClassName?: string;
};

export function Tilt3D({ children, max = 8, perspective = 1400, className, innerClassName }: Tilt3DProps) {
  // Hydration-safe: no tilt in the server/first render, enabled right after.
  const reduceMotion = usePrefersReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);

  const glareX = useTransform(sx, (v) => `${v * 100}%`);
  const glareY = useTransform(sy, (v) => `${v * 100}%`);
  const background = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.45), transparent 55%)`;
  const opacity = useSpring(0, { stiffness: 120, damping: 20 });

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    opacity.set(1);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    opacity.set(0);
  };

  return (
    <GlareContext.Provider value={reduceMotion ? null : { background, opacity }}>
      <div className={className} style={{ perspective: `${perspective}px` }}>
        <motion.div
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          style={reduceMotion ? undefined : { rotateX, rotateY }}
          className={cn("group/tilt relative transform-3d hover:will-change-transform", innerClassName)}
        >
          {children}
        </motion.div>
      </div>
    </GlareContext.Provider>
  );
}

type Tilt3DLayerProps = {
  children?: ReactNode;
  /** Distance from the stage in px: positive comes forward, negative goes back. */
  depth?: number;
  className?: string;
  style?: CSSProperties;
};

export function Tilt3DLayer({ children, depth = 0, className, style }: Tilt3DLayerProps) {
  return (
    <div className={className} style={{ ...style, transform: `translateZ(${depth}px)` }}>
      {children}
    </div>
  );
}

/** Cursor-following light. Place inside a clipped (overflow-hidden) layer. */
export function Tilt3DGlare({ className }: { className?: string }) {
  const glare = useContext(GlareContext);
  if (!glare) return null;
  return (
    <motion.span
      aria-hidden="true"
      style={{ backgroundImage: glare.background, opacity: glare.opacity }}
      className={cn("pointer-events-none absolute inset-0 mix-blend-soft-light", className)}
    />
  );
}
