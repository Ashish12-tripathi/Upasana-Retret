import type { FacilityIconName } from "@/lib/facilities";
import { cn } from "@/lib/utils/cn";

/*
 * Thin-line icons for the Facilities page, in the same style as the About page's
 * LineIcon (24px grid, 1.25 stroke, gold). Server component, plain SVG.
 */
const PATHS: Record<FacilityIconName, string> = {
  // Two single beds
  twin: "M2.5 19v-5.5h19V19M2.5 16.5h19M4.5 13.5V9.5h6v4M13.5 13.5V9.5h6v4",
  // Staircase (two levels)
  duplex: "M3 20h4.5v-4h4.5v-4h4.5V8H21M3 4h7v4",
  // Group of people
  group:
    "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a2.6 2.6 0 010 5.1M18 14.2c1.8.7 3 2.8 3 5.3",
  // Tick
  check: "M5 12.5l4.5 4.5L19 7.5",
  // Sun rising over the horizon
  sunrise: "M3 18h18M6.5 18a5.5 5.5 0 0111 0M12 5v3M4.9 10.4l1.6 1.6M19.1 10.4L17.5 12M7 21h10",
  // Glass with a straw
  juice: "M7 6h10l-1.5 15h-7zM7.4 10.5h9.2M13 6l2.5-4",
  // Plate with fork and knife
  lunch:
    "M12 6.5a5.5 5.5 0 110 11 5.5 5.5 0 010-11zM2.5 4v4.5a1.5 1.5 0 003 0V4M4 9v11M21.5 4c-1.5 0-2.5 2-2.5 5.5h2.5V20",
  // Cup with steam
  tea: "M4 10h12v4a5 5 0 01-5 5H9a5 5 0 01-5-5zM16 11h1.5a2.5 2.5 0 010 5H16M8 3.5c-.6 1 .6 2 0 3M12 3.5c-.6 1 .6 2 0 3",
  // Crescent moon
  dinner: "M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z",
  // Chef's hat
  chef: "M7 17.5h10V21H7zM7 17.5v-4A4 4 0 018.6 6a3.8 3.8 0 016.8 0A4 4 0 0117 13.5v4",
  // Leaf
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7",
  // Water drop
  water: "M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z",
};

export function FacilityIcon({ name, className }: { name: FacilityIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6 text-gold", className)}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
