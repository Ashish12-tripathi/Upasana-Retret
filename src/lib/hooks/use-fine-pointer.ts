"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
// Server and hydration render assume touch, so pointer-only effects are added after hydration.
const getServerSnapshot = () => false;

/**
 * True on devices with a mouse/trackpad that can hover. Use it to enable
 * pointer-driven effects (3D tilt depth) that make no sense on touch screens.
 */
export function useFinePointer(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
