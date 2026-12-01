import type { AboutHeroContent } from "@/lib/about";

/*
 * Content for the Nature Trails page (/nature-trails), same path as the existing site.
 * Sections are added one at a time.
 */

export const NATURE_TRAILS_PATH = "/nature-trails";

/* ---------------------------------------------------------------- SEO */

export const natureTrailsSeo = {
  title: "Nature Trails | Upasana Retreat, Resort near Kudremukh, Chikmagalur",
  description:
    "Walk the nature trails around Upasana Retreat in Samse, Kalasa — forest paths, plantations, streams and waterfalls in the Western Ghats, on the edge of Kudremukh National Park.",
  keywords: [
    "Upasana Retreat nature trails",
    "Kudremukh trekking",
    "Chikmagalur nature walks",
    "Kalasa trekking",
    "Samse nature trails",
    "Western Ghats trails",
  ],
} as const;

/* ---------------------------------------------------------------- Hero */

// Same shape as the About hero content; the page passes it to the shared CommonHero banner.
export const natureTrailsHeroContent: AboutHeroContent & { imageClassName: string } = {
  title: "Nature Trails",
  image: {
    // Upscaled to 2000px and gently sharpened from the original 1000px aerial photo.
    src: "/images/nature-trails/nature-trails-aerial.jpg",
    alt: "Aerial view of Upasana Retreat's red-roofed buildings and pool among dense areca and forest trees on a hillside, with the Western Ghats mountains beyond",
    width: 2000,
    height: 1126,
  },
  // Keeps the resort in frame on narrow screens (it sits left of centre in the photo).
  imageClassName: "object-[40%_center] md:object-center",
};

/* ---------------------------------------------------------------- Wildlife */

export type WildlifeCard = {
  title: string;
  text: string;
  /** Short species / highlight list shown as a quiet line under the text. */
  tags: readonly string[];
  image: { src: string; alt: string; position?: string };
};

// Copy condensed from the existing page's "Western Ghats – Upasana Retreat" section.
export const wildlifeContent = {
  id: "wildlife",
  eyebrow: "Western Ghats – Upasana Retreat",
  title: "Bird & Animal Watchers’ Paradise",
  subtitle: "An artist’s delight and a photographer’s elation, in the Shola forests around Upasana.",
  cards: [
    {
      title: "Shola Forests",
      text: "Rare flora and fauna in one of the finest ecosystems of Southern India.",
      tags: ["Rare flora", "Rolling grasslands", "Misty peaks"],
      image: {
        src: "/images/nature-trails/shola-forest-hills.jpg",
        alt: "Green Shola grassland hills and forested valleys of Kudremukh under a cloudy sky",
      },
    },
    {
      title: "Birds",
      text: "Whistling thrushes, minivets and fairy bluebirds call through the forest.",
      tags: ["Imperial pigeons", "Woodpeckers", "Sunbirds", "Malabar parakeets", "Crested goshawks"],
      // TODO: replace with a bird photo from the resort's Biodiversity gallery.
      image: {
        src: "/images/nature-trails/forest-stream.jpg",
        alt: "A forest stream tumbling over boulders below tall trees near Samse",
      },
    },
    {
      title: "Animals",
      text: "Home to the tiger, leopard and wild dog, and the rare lion-tailed macaque.",
      tags: ["Gaur", "Sambar", "Muntjac", "Bonnet macaque", "Langur"],
      image: {
        src: "/images/nature-trails/malabar-giant-squirrel.jpg",
        alt: "A Malabar giant squirrel with maroon fur and a long dark tail feeding on a forest branch",
        position: "center 40%",
      },
    },
  ] satisfies readonly WildlifeCard[],
} as const;

/* ---------------------------------------------------------------- Mountain Trekking */

export type TrekSlide = { src: string; alt: string; position?: string };

// Copy condensed from the existing page's "Mountain Trekking" section.
export const trekkingContent = {
  id: "mountain-trekking",
  eyebrow: "Walks & Treks",
  title: "Mountain Trekking",
  paragraph:
    "The mountains around Upasana Retreat offer beautiful walks and trekking routes, with streams cutting across the valleys and rare plant and insect life. Our hosts and local guides lead you to quiet corners of the forest, and vehicles for one-hour to full-day treks can be arranged.",
  highlights: ["Guided treks", "Local guides", "Vehicles on request"],
  cta: { label: "Book Your Stay", href: "/contact" },
  /** Seconds each photo stays before the next one fades in. */
  interval: 4,
  // TODO: swap in photos from the resort's Kudremukha Safari / Kyathan Makki galleries.
  slides: [
    {
      src: "/images/nature-trails/trek-group-meadow.jpg",
      alt: "A group of trekkers walking through tall grass towards the green Kudremukh hills",
    },
    {
      src: "/images/nature-trails/trek-kudremukh-hills.jpg",
      alt: "Rolling green Shola grassland ridges of Kudremukh under a cloudy sky",
    },
    {
      src: "/images/nature-trails/trek-summit-sunset.jpg",
      alt: "A trekker leaping on a hilltop against an orange sunset over the Western Ghats",
      position: "center 60%",
    },
    {
      src: "/images/nature-trails/trek-misty-valley.jpg",
      alt: "Mist drifting over forested hills of the Western Ghats seen from Upasana Retreat",
    },
  ] satisfies readonly TrekSlide[],
} as const;

/* ---------------------------------------------------------------- Rural Visits */

// Copy condensed from the existing page's "Rural Visits" section.
export const ruralVisitsContent = {
  id: "rural-visits",
  eyebrow: "Samse Village",
  title: "Rural Visits",
  /** Lead line set in the display face. */
  lead: "A beautiful village in the lap of the Western Ghats, with zero crime, no local police station and not a single beggar.",
  paragraph:
    "Samse is one of the few places in India like it. Visit the rural surroundings of Upasana Retreat to see the basic, simple life that people lead here.",
  mustDo: {
    label: "Must do",
    title: "A morning walk to the waterfall",
    text: "Cascading water, birdsong and pure forest air.",
  },
  image: {
    src: "/images/nature-trails/samse-village-kids.jpg",
    alt: "Two village children among the green tea and coffee slopes of Samse in the Western Ghats",
    width: 1200,
    height: 1433,
  },
  caption: "Children of Samse, among the tea slopes",
} as const;
