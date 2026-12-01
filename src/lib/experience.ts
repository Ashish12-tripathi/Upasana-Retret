/*
 * "The Upasana Experience" section (About page). Edit text, links and images here;
 * components/about/experience-section.tsx and components/common/tilt-card.tsx only
 * handle layout and behaviour.
 *
 * Images live in public/images/experience/. A card whose image file is missing shows
 * the brand forest gradient instead, so the page never shows a broken image.
 * Links use the existing site's URLs (for SEO); those pages are built later.
 */
import type { ImageAsset } from "./home";

export type ExperienceCard = {
  title: string;
  description: string;
  href: string;
  /**
   * `position` is the CSS object-position used when the landscape photo is cropped
   * to the portrait card, e.g. "30% center" keeps a subject on the left in frame.
   */
  image: ImageAsset & { position?: string };
};

export type ExperienceContent = {
  id: string;
  /** Heading, shown on one line. */
  title: string;
  /** Word(s) in the heading set in italic for emphasis. */
  emphasis: string;
  subtitle: string;
  /** Link text on every card; an arrow is added after it. */
  ctaLabel: string;
  cards: readonly ExperienceCard[];
};

export const experienceContent: ExperienceContent = {
  id: "experience",
  title: "Experience Upasana",
  emphasis: "Upasana",
  subtitle: "Everything you need to rest, heal and reconnect with nature.",
  ctaLabel: "Explore",
  cards: [
    {
      title: "Ayurvedic Spa",
      description: "Traditional therapies and wellness rituals",
      href: "/ayurvedic-spa",
      image: {
        src: "/images/experience/spa-massage.png",
        alt: "A smiling guest relaxing during a shoulder massage, with pink lotus flowers and aroma sticks beside her",
        // Wide 4:1 banner photo: frame the guest's face and the therapist's hands.
        position: "85% center",
      },
    },
    {
      title: "Nature Trails",
      description: "Guided walks through forest and plantations",
      href: "/nature-trails",
      image: {
        src: "/images/experience/trails.png",
        alt: "A traveller leaping in silhouette against a sunset over the Western Ghats, beside an open jeep",
        position: "62% center",
      },
    },
    {
      title: "Stay & Facilities",
      description: "Rooms, dining and open-air spaces",
      href: "/facilities",
      image: {
        src: "/images/experience/stay.png",
        alt: "The red-tiled roofs and white balustrades of Upasana Retreat on a misty morning",
        position: "45% center",
      },
    },
    // Yoga & Meditation has no page yet. To remove this card, delete this object.
    {
      title: "Yoga & Meditation",
      description: "Morning sessions with valley views",
      href: "#",
      image: {
        src: "/images/experience/yoga.png",
        alt: "A woman meditating cross-legged on a rock beside a forest waterfall",
        position: "28% center",
      },
    },
  ],
};
