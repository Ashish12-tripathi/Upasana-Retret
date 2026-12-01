/*
 * "About Upasana" page content, one object per section. Components in
 * components/about/ only handle layout; edit text here.
 *
 * Copy and headings follow the existing page at
 * https://www.upasanaresort.com/about-upasana/ so its indexed keywords
 * ("About Upasana", "Samse Village", "Kudremukh National Park", "Upasana Retreat
 * Weather", "Upasana House") carry over to the new site.
 */
import type { ImageAsset } from "./home";

/** Route of this page. Matches the existing site's URL (without trailing slash). */
export const ABOUT_PATH = "/about-upasana";

/* ---------------------------------------------------------------- SEO */

export const aboutSeo = {
  title: "About Upasana Retreat | Resort near Kudremukh National Park, Chikmagalur",
  description:
    "Discover Upasana Retreat — a nature resort at 960 m in Samse village, Kalasa, bordering Kudremukh National Park in the Western Ghats of Chikmagalur. Valley-view rooms, tea gardens, waterfalls and forest trails.",
  keywords: [
    "Upasana Retreat",
    "about Upasana",
    "resort near Kudremukh",
    "Samse village",
    "Kalasa resort",
    "Chikmagalur resort",
    "Kudremukh National Park stay",
    "Western Ghats nature resort",
  ],
} as const;

/* ---------------------------------------------------------------- Hero */

export type AboutHeroContent = {
  /** The one line of text on the hero; also the page's <h1>. */
  title: string;
  image: ImageAsset & { width: number; height: number };
};

export const aboutHeroContent: AboutHeroContent = {
  title: "About Upasana",
  image: {
    src: "/images/about/upasana-valley-view.png",
    alt: "Mist rolling over the forested hills of the Western Ghats, seen above the lawns and terrace of Upasana Retreat in Samse",
    width: 1200,
    height: 463,
  },
};

/* ---------------------------------------------------------------- Samse & Kudremukh */

export type DeckImage = ImageAsset & {
  /** CSS object-position for the portrait crop. */
  position?: string;
};

export type SamseContent = {
  id: string;
  /** Section heading (keeps the existing page's H2 keywords). */
  title: string;
  /** Word(s) in the heading set in italic for emphasis. */
  emphasis: string;
  /** Opening line, set larger in the serif face. */
  lead: string;
  paragraphs: readonly string[];
  facts: readonly { value: string; label: string }[];
  /** Front photo of the 3D deck. */
  image: DeckImage;
  /** The two photos fanned out behind it: [left, right]. */
  backImages: readonly [DeckImage, DeckImage];
  /** Small floating card on the photo. */
  badge: { value: string; unit: string; label: string };
};

export const samseContent: SamseContent = {
  id: "samse-kudremukh",
  title: "About Samse Village & Kudremukh National Park",
  emphasis: "Kudremukh",
  lead: "Upasana Retreat overlooks the village of Samse, on the edge of Kudremukh National Park — one of the last great biodiversity hotspots in India.",
  paragraphs: [
    "Samse is a quiet, unhurried village, spread wide across the hills and home to only a few families. All around it, terraced tea gardens, coffee plantations and green paddy fields step down the slopes.",
    "Beyond the village lies Kudremukh: a dense forest sanctuary and designated tiger reserve, rich in rare plants, birds and wildlife. From our gates, trails lead into a hiker's paradise of rolling hills, sparkling streams and hidden waterfalls.",
  ],
  facts: [
    { value: "Western Ghats", label: "Chikmagalur, Karnataka" },
    { value: "Tiger Reserve", label: "Kudremukh National Park" },
    { value: "Tea & Coffee", label: "Terraced hills all around" },
  ],
  image: {
    src: "/images/about/samse-aerial-view.png",
    alt: "Aerial view of Upasana Retreat's red-roofed buildings and pool, surrounded by dense forest and plantations near Kudremukh",
    // Keeps the resort in frame and the corner watermark out of it.
    position: "52% center",
  },
  backImages: [
    {
      src: "/images/about/kudremukh-trek.png",
      alt: "Hikers walking through tall grass towards the green peaks of Kudremukh",
      position: "60% center",
    },
    {
      src: "/images/about/samse-river.png",
      alt: "A forest river rushing over smooth boulders near Samse, lit by low sun",
      // Keeps the corner watermark out of frame.
      position: "30% center",
    },
  ],
  badge: { value: "960", unit: "m", label: "Above sea level" },
};
