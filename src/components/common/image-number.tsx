/*
 * TEMPORARY review aid: a badge on every content photo with a site-wide unique ID,
 * e.g. "ABOUT-3" = the 3rd photo (in reading order) on the About page, so photos
 * can be referred to precisely ("replace SPA-5").
 *
 * - Turn every badge off at once with SHOW_IMAGE_NUMBERS = false.
 * - To remove completely: delete this file and every <ImageNumber … /> / `imageNo`
 *   usage (search the codebase for "ImageNumber" and "imageNo").
 * - The parent element must be positioned (relative/absolute/sticky).
 */

export const SHOW_IMAGE_NUMBERS = true;

const PAGE_LABEL = {
  home: "HOME",
  about: "ABOUT",
  facilities: "FACILITIES",
  spa: "SPA",
  trails: "TRAILS",
  contact: "CONTACT",
} as const;

export type ImagePage = keyof typeof PAGE_LABEL;

/** Identifies one photo: its page and its position on that page. */
export type ImageNo = { page: ImagePage; n: number };

type ImageNumberProps = ImageNo & {
  /** Position classes. Defaults to the top-left corner. */
  className?: string;
};

export function ImageNumber({ page, n, className = "left-2 top-2" }: ImageNumberProps) {
  if (!SHOW_IMAGE_NUMBERS) return null;
  return (
    <span
      aria-hidden="true"
      data-image-id={`${PAGE_LABEL[page]}-${n}`}
      className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-full border-2 border-ivory bg-gold px-2.5 py-1 font-sans text-xs font-bold leading-none tracking-wide text-ink shadow-lg ${className}`}
    >
      {PAGE_LABEL[page]}-{n}
    </span>
  );
}
