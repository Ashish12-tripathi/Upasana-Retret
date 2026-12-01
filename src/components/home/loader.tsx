import Image from "next/image";

import { loaderContent, type LoaderContent } from "@/lib/home";

/**
 * Opening curtain for the homepage. Pure CSS (server component, no JS), so it
 * always lifts on time even before the page is interactive. Purely decorative:
 * hidden from assistive tech and never blocks clicks.
 */
export function Loader({ content = loaderContent }: { content?: LoaderContent }) {
  const { logo, tagline } = content;

  return (
    <div
      aria-hidden="true"
      // Its presence delays the header's slide-in until the curtain lifts (globals.css).
      data-intro-loader=""
      className="pointer-events-none fixed inset-0 z-100 flex animate-curtain-lift flex-col items-center justify-center bg-forest text-ivory"
    >
      {/* `unoptimized` keeps the logo's forest background identical to the curtain. */}
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        unoptimized
        loading="eager"
        className="size-24 animate-loader-in md:size-28"
      />
      <span className="mt-6 h-px w-40 bg-ivory/15">
        <span className="block h-px w-full origin-left animate-line-grow bg-gold" />
      </span>
      <span className="eyebrow mt-5 text-2xs text-ivory/60 animate-loader-in">{tagline}</span>
    </div>
  );
}
