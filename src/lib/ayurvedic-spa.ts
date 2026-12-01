/*
 * "Ayurvedic Spa" page content, one object per section. Components only handle
 * layout and behaviour; edit text here.
 *
 * The route follows the existing site's URL so its indexed page carries over.
 */
import type { ImageAsset } from "./home";

/** Route of this page. Matches the existing site's URL (without trailing slash). */
export const AYURVEDIC_SPA_PATH = "/ayurvedic-spa";

/* ---------------------------------------------------------------- SEO */

export const ayurvedicSpaSeo = {
  title: "Ayurvedic Spa at Upasana Retreat | Ayurveda Massage near Kudremukh",
  description:
    "Unwind at the Ayurvedic Spa at Upasana Retreat in Samse, Kalasa, near Kudremukh National Park, Chikmagalur. Traditional Ayurvedic massages and therapies in the calm of the Western Ghats.",
  keywords: [
    "Ayurvedic spa Chikmagalur",
    "Ayurvedic massage Kudremukh",
    "Upasana Retreat spa",
    "Ayurveda resort Karnataka",
    "spa resort Kalasa",
    "wellness retreat Western Ghats",
  ],
} as const;

/* ---------------------------------------------------------------- Hero */

export const ayurvedicSpaHeroContent = {
  /** The one line of text on the hero; also the page's <h1>. */
  title: "Ayurvedic Spa",
  image: {
    src: "/image.png",
    alt: "Guest relaxing during an Ayurvedic back massage, with red hibiscus petals and dark ceramic bowls in the foreground",
    width: 1500,
    height: 276,
  },
  /*
   * The photo is a wide 1500x276 banner, so a portrait screen shows only a narrow slice
   * of it. Below lg, keep that slice on the guest's face (right of centre) instead of
   * the bare middle of her back.
   */
  imageClassName: "object-[78%_center] lg:object-center",
} satisfies {
  title: string;
  image: ImageAsset & { width: number; height: number };
  imageClassName: string;
};

/* ---------------------------------------------------------------- Spa & Massage Center */

export type SpaImage = ImageAsset & {
  /** Intrinsic size of the file, in pixels. */
  width: number;
  height: number;
};

export type SpaCenterContent = {
  id: string;
  /** Small uppercase label above the heading. */
  eyebrow: string;
  /** Section heading; `emphasis` is set in italic. */
  title: string;
  emphasis: string;
  /** Body copy; `highlight` is set in bold. */
  description: string;
  highlight: string;
  /** Portrait photo on the 3D card. */
  image: SpaImage;
  /** Spa products still life (white background, blended onto the page). */
  productsImage: SpaImage;
  /** Small floating card on the photo. */
  badge: { value: string; label: string };
};

export const spaCenterContent: SpaCenterContent = {
  id: "spa-massage-center",
  eyebrow: "Enjoy our treatments",
  title: "The Spa & Massage Center",
  emphasis: "Massage",
  description:
    "A full-body Ayurvedic massage therefore acts as a powerful recharger and rejuvenator of mind and body. Upasana Retreat provides you Ayurvedic Spa & Massage at the best price.",
  highlight: "massage",
  image: {
    src: "/images/ayurvedic-spa/image1.png",
    alt: "Guest with eyes closed and hair wrapped in a towel, receiving a gentle Ayurvedic face massage",
    width: 400,
    height: 569,
  },
  productsImage: {
    src: "/images/ayurvedic-spa/image.png",
    alt: "Spa essentials: a jar of bath salts, aromatic oils in blue bottles, a bar of herbal soap on a white towel and daisies",
    width: 450,
    height: 313,
  },
  badge: { value: "Mind & Body", label: "Recharge · Rejuvenate" },
};

/* ---------------------------------------------------------------- Treatment wheel */

export type SpaTreatment = {
  name: string;
  text: string;
  /** Photo on the treatment's wheel card (decorative; the name is shown as text). */
  image: ImageAsset;
};

export type TreatmentWheelContent = {
  id: string;
  /** Small uppercase label above the heading. */
  eyebrow: string;
  /** Section heading; `emphasis` is set in italic gold. */
  title: string;
  emphasis: string;
  /** Short name for the treatment list, shown beside the counter. */
  label: string;
  treatments: readonly SpaTreatment[];
};

export const treatmentWheelContent: TreatmentWheelContent = {
  id: "spa-treatments",
  eyebrow: "Take care of your body",
  title: "Beauty & Health",
  emphasis: "&",
  label: "The seven rituals",
  // Photos are stand-ins until treatment photography is supplied.
  treatments: [
    {
      name: "Abhyangam",
      text: "Ayurveda’s body-refreshing massage — a complete full-body massage that is truly effective.",
      image: { src: "/images/experience/spa-massage.png", alt: "" },
    },
    {
      name: "Shirodhara",
      text: "An Ayurvedic therapy of gently pouring warm liquids over the forehead, and one of the steps of Panchakarma.",
      image: { src: "/images/experience/spa.png", alt: "" },
    },
    {
      name: "Head Massage",
      text: "A relaxing holistic treatment using acupressure on the head, face, neck and shoulders.",
      image: { src: "/images/ayurvedic-spa/image1.png", alt: "" },
    },
    {
      name: "Swedish",
      text: "Beneficial for raising oxygen in the blood, easing muscle toxins and improving circulation and flexibility.",
      image: { src: "/images/ayurvedic-spa/ayurvedic-spa-massage.png", alt: "" },
    },
    {
      name: "Aroma",
      text: "Natural oils from flowers, bark, stems, leaves and roots to enhance psychological and physical well-being.",
      image: { src: "/images/ayurvedic-spa/image.png", alt: "" },
    },
    {
      name: "Thai Foot",
      text: "Pressure applied to particular areas of the soles of the feet.",
      image: { src: "/images/home/about-pool-reflection.jpg", alt: "" },
    },
    {
      name: "Facial",
      text: "A family of skin care treatments — steam, exfoliation, creams, masks, peels and massage.",
      image: { src: "/images/experience/yoga.png", alt: "" },
    },
  ],
};

/* ---------------------------------------------------------------- Balance (quote) */

export type SpaQuoteContent = {
  id: string;
  /** Quote paragraphs; opening and closing quote marks are added by the layout. */
  quote: readonly string[];
  /** Gold line under the quote; also the section's heading. */
  tagline: string;
  /** Full-bleed background photo (shown under a dark overlay). */
  image: ImageAsset;
};

export const spaQuoteContent: SpaQuoteContent = {
  id: "spa-every-body-needs-balance",
  quote: [
    "Take a break from reality and relax in our inviting atmosphere. Renew yourself with a fresh new look customized just for you.",
    "Allow the body to relax and unwind, stimulate your senses with exquisite fragrances and discover an infinite alluring beauty.",
  ],
  tagline: "Every body needs balance",
  image: {
    src: "/images/experience/spa-massage.png",
    alt: "Guest relaxing during a shoulder massage beside pink lotus flowers and soft towels",
  },
};
