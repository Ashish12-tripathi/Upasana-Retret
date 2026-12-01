/**
 * Same component as the ishan project's Spacer, on Tailwind's default breakpoints:
 * 48px -> 64px (sm) -> 96px (md) of vertical space (margin + 1px line).
 * When it is the first child of a section with its own background, give that section a
 * block formatting context (`flow-root` or `overflow-hidden`) so the margin stays inside.
 */
export default function Spacer() {
  return (
    <div className="mt-[47px] sm:mt-[63px] md:mt-[95px] h-px w-full" />
  );
}
