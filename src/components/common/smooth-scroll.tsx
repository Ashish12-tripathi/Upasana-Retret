"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

import { setLenis } from "@/lib/smooth-scroll";

/**
 * Inertia-based smooth scrolling for the whole site (Lenis). Makes wheel
 * scrolling, parallax and the header transition feel fluid. Skipped when the
 * visitor prefers reduced motion; touch devices keep native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      autoRaf: true,
      // Glide to in-page #anchors. The header clearance comes from each section's
      // scroll-margin-top (globals.css), so no offset here.
      anchors: true,
    });
    setLenis(lenis);

    return () => {
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
