/*
 * Content for the three closing sections of the About page:
 *   "Feel the True Mother Nature", "Upasana Retreat Weather", "Upasana House"
 * Components in components/about/ only handle layout; edit text, links and images here.
 *
 * Copy is written from the existing page (https://www.upasanaresort.com/about-upasana/).
 * Links use the existing site's URLs; those pages are built later in this project.
 */
import type { ImageAsset } from "./home";

export type StoryImage = ImageAsset & {
  width: number;
  height: number;
  /** CSS object-position for the crop. */
  position?: string;
};

/** Live-site routes the sections link to (same paths as the existing website). */
export const storyLinks = {
  facilities: "/facilities",
  natureTrails: "/nature-trails",
  ayurvedicSpa: "/ayurvedic-spa",
  contact: "/contact",
} as const;

/* ---------------------------------------------------------------- Mother Nature */

export const motherNatureContent = {
  id: "mother-nature",
  eyebrow: "The Essence",
  quote: {
    text: "People will forget what you said, people will forget what you did, but people will never forget how you made them feel.",
    // The existing page shows this quote without a name; it is widely attributed to Maya Angelou.
    author: "Maya Angelou",
  },
  title: "Feel the True Mother Nature",
  paragraph:
    "Breathe fresh mountain air, feel the sun on your face and the rain on the hills. Wake to birdsong, slow down to the gentle rhythm of Samse, and let the warm, unhurried hospitality of Upasana make it feel like coming home.",
  highlights: [
    { icon: "bird", title: "Wildlife", text: "Dawn birdsong across Kudremukh." },
    { icon: "village", title: "Village Life", text: "The quiet rhythm of Samse." },
    { icon: "heart", title: "Hospitality", text: "Cared for like family." },
  ],
  /** Small floating badge on the photo. */
  badge: { value: "960 m", label: "Above sea level" },
  link: { label: "Explore Nature Trails", href: storyLinks.natureTrails },
  image: {
    src: "/images/about/upasana-aerial-sunlight.png",
    alt: "Aerial view of Upasana Retreat and its pool on a forested hillside near Kudremukh, lit by golden sunlight",
    width: 1000,
    height: 563,
  },
} as const;

/* ---------------------------------------------------------------- Weather */

export const weatherContent = {
  id: "weather",
  eyebrow: "Seasons",
  title: "Upasana Retreat Weather",
  intro:
    "Set 960 metres above sea level near Kudremukh National Park, Upasana enjoys moderate weather all year round.",
  // Figures are from the existing About page (approved for reuse).
  seasons: [
    {
      icon: "winter",
      name: "Winter",
      figure: "24° / 8°",
      figureLabel: "Day / night",
      text: "Cool, pleasant days around 24 °C and chilly nights down to 8 °C.",
      bestFor: "Trekking & bonfires",
    },
    {
      icon: "summer",
      name: "Summer",
      figure: "30°",
      figureLabel: "Daytime highs",
      text: "Pleasant summers with highs around 30 °C and cool, breezy evenings.",
      bestFor: "Plantation walks",
    },
    {
      icon: "monsoon",
      name: "Monsoon",
      figure: "110″",
      figureLabel: "Rain per season",
      text: "Begins in June with up to 110 inches of rain that turns the valleys lush green.",
      bestFor: "Waterfalls & misty views",
    },
  ],
  links: [
    { label: "Nature Trails", href: storyLinks.natureTrails },
    { label: "Ayurvedic Spa", href: storyLinks.ayurvedicSpa },
  ],
} as const;

/* ---------------------------------------------------------------- Upasana House */

export const upasanaHouseContent = {
  id: "upasana-house",
  eyebrow: "Our Home",
  title: "Upasana House",
  paragraph:
    "Upasana House was built so that every room looks out over the valleys and green hills. Around it spreads a large campus of gardens and lawns, shaded by fruit and flowering trees — and in the monsoon, clouds drift low across the lawns, close enough to touch.",
  features: [
    "Rooms with valley views",
    "Spacious green campus",
    "Gardens, lawns & fruit trees",
    "Clouds over the lawns in monsoon",
  ],
  primaryCta: { label: "Book Your Stay", href: storyLinks.contact },
  secondaryCta: { label: "View Facilities", href: storyLinks.facilities },
  images: {
    main: {
      src: "/images/home/about-pool-reflection.jpg",
      alt: "Upasana House reflected in the swimming pool beneath a bright blue sky",
      width: 1000,
      height: 667,
    },
    gallery: [
      {
        src: "/images/home/about-house-flowers.jpg",
        alt: "Upasana House seen through white and pink flowers in the garden",
        width: 800,
        height: 534,
      },
      {
        src: "/images/home/about-house-lawn.jpg",
        alt: "Guests on the lawn in front of Upasana House and its flower beds",
        width: 1000,
        height: 667,
        position: "60% center",
      },
    ],
  } satisfies { main: StoryImage; gallery: readonly StoryImage[] },
  // Statutory annual return, linked at the end of the page as on the existing site.
  // TODO: host this PDF in /public and link it locally; this URL stops working when the
  // old WordPress site is replaced.
  mgt7a: {
    label: "Click here to view Upasana Retreat Form MGT 7A",
    meta: "Annual return · PDF",
    href: "https://www.upasanaresort.com/wp-content/uploads/2023/11/Form_MGT_7A.pdf",
  },
} as const;
