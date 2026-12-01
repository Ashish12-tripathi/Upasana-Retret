import { cn } from "@/lib/utils/cn";

import { ScrollUnrollX } from "./scroll-unroll-x";

/*
 * A short list on a horizontal royal scroll (patrika): parchment between two upright
 * forest-green rollers with gold caps, a double gold border, an italic serif title and the
 * items in two columns, each with a soft gold highlighter stroke. Unrolls left to right
 * when scrolled into view (ScrollUnrollX), matching the Dining section's scroll.
 * Server component; only the unroll wrapper is client code.
 */
export function ListScroll({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <ScrollUnrollX>
      <Roller />

      <div
        data-unroll-paper
        className="relative my-2 flex-1 bg-[linear-gradient(90deg,oklch(0.93_0.045_82),oklch(0.955_0.03_88)_12%,oklch(0.955_0.03_88)_88%,oklch(0.93_0.045_82))] shadow-[inset_0_0_36px_oklch(0.72_0.07_72/0.3),0_24px_44px_-26px_oklch(0.25_0.04_60/0.5)]"
      >
        {/* Double gold border */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 border border-gold/70" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3.25 border border-gold/30" />

        <div className="relative px-4.5 py-5 sm:px-8 sm:py-6">
          <p className="text-center font-display text-lg italic text-forest md:text-xl">{title}</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-8">
            {items.map((item) => (
              <li key={item} className="font-display text-[0.84rem] leading-snug text-ink sm:text-[0.9rem] md:text-[0.98rem]">
                {/* Gold highlighter stroke behind the lower part of the text */}
                <span className="box-decoration-clone bg-[linear-gradient(transparent_55%,oklch(0.8_0.1_82/0.55)_55%,oklch(0.8_0.1_82/0.55)_92%,transparent_92%)] px-1">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-unroll-roller className="relative z-10 flex">
        <Roller />
      </div>
    </ScrollUnrollX>
  );
}

/** Upright forest-green roller with gold caps at both ends. */
function Roller({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative block w-3.5 shrink-0 sm:w-4", className)}>
      <span className="absolute inset-0 rounded-full bg-linear-to-r from-emerald via-forest to-ink shadow-[4px_0_12px_-4px_oklch(0.2_0.03_172/0.6)]" />
      <span className="absolute inset-y-4 left-1 w-px rounded-full bg-white/25" />
      <span className="absolute -top-2 left-1/2 size-5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.92_0.07_88),oklch(0.66_0.09_74))] shadow-[0_3px_8px_-2px_oklch(0.3_0.05_60/0.6)] sm:size-6" />
      <span className="absolute -bottom-2 left-1/2 size-5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,oklch(0.92_0.07_88),oklch(0.66_0.09_74))] shadow-[0_3px_8px_-2px_oklch(0.3_0.05_60/0.6)] sm:size-6" />
    </span>
  );
}
