import { cn } from "@/lib/utils/cn";

/*
 * Small decorative pieces shared by the About page's closing sections
 * (server components, plain SVG).
 */

/** Thin accent line with a centre diamond, placed under section H2s. */
export function OrnamentDivider({ align = "center", className }: { align?: "center" | "start"; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 12"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-36 text-gold md:w-40", align === "center" && "mx-auto", className)}
    >
      <path d="M0 6h66M94 6h66" stroke="currentColor" strokeWidth="1" />
      <path d="M80 1.5l4.5 4.5L80 10.5 75.5 6z" stroke="currentColor" strokeWidth="1" />
      <circle cx="70" cy="6" r="1" fill="currentColor" />
      <circle cx="90" cy="6" r="1" fill="currentColor" />
    </svg>
  );
}

/** Small uppercase label above a heading. */
export function StoryEyebrow({ children, className }: { children: string; className?: string }) {
  return <p className={cn("eyebrow text-[0.75rem] text-gold md:text-[0.8125rem]", className)}>{children}</p>;
}

export type LineIconName = "bird" | "village" | "heart" | "winter" | "summer" | "monsoon" | "leaf";

const PATHS: Record<LineIconName, string> = {
  // Bird in flight
  bird: "M3 13c3-1 5-3 6-6 1 2 1 4 0 6 2-2 5-3 8-3l4-2-1 3c-1 3-4 5-8 5H9c-2 0-4-1-6-3z",
  // Cottage with roof and door
  village: "M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5",
  // Open heart
  heart: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  // Snowflake
  winter: "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2",
  // Sun with rays
  summer:
    "M12 7a5 5 0 110 10 5 5 0 010-10zM12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8",
  // Cloud with rain
  monsoon: "M7 15a4 4 0 01-.5-8 5.5 5.5 0 0110.6 1.5A3.3 3.3 0 0117 15H7zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
  // Leaf (list bullets)
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7",
};

/** Thin-line icon in the accent colour. */
export function LineIcon({ name, className }: { name: LineIconName; className?: string }) {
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
