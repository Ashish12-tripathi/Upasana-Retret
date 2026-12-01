"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type SeasonTiltCardProps = {
  children: ReactNode;
  /** Maximum tilt in degrees. Defaults to 6. */
  max?: number;
  className?: string;
};

/**
 * Gentle 3D tilt card: pure CSS transforms driven by onMouseMove (no animation library).
 *
 * - perspective 1000px, up to ±`max`° toward the cursor, eases back to flat on leave.
 * - Children are lifted forward (translateZ) and the shadow deepens on hover.
 * - Mouse only (touch keeps a static card) and off for prefers-reduced-motion.
 * Children are server-rendered; this wrapper adds behaviour only.
 */
export function SeasonTiltCard({ children, max = 6, className }: SeasonTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const setTilt = (rx: number, ry: number) => {
    ref.current?.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    ref.current?.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt(-y * 2 * max, x * 2 * max);
  };

  return (
    <div className="h-full perspective-[1000px]">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setTilt(0, 0)}
        className={cn(
          "group/season relative h-full transform-3d",
          "[transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]",
          "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out-expo",
          className,
        )}
      >
        {/* Deeper shadow on hover: an overlay whose opacity rises (no animated box-shadow). */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 shadow-float transition-opacity duration-500 group-hover/season:opacity-100"
        />
        {children}
      </div>
    </div>
  );
}
