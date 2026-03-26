import {
  SAFI_PERFECT_WHITE_SERUM_GEL_CREAM_IMAGE,
  SAFI_PRODUCT_IMAGE,
  SAFI_YOUTH_GOLD_DAY_CREAM_IMAGE,
} from "@/lib/brand";

export type ProductIconKey =
  | "droplets"
  | "shield"
  | "sparkles"
  | "sun"
  | "flask";

export type SafiProductId =
  | "safi-acne-solutions-gel"
  | "safi-youth-gold-day-cream"
  | "safi-perfect-white-serum-gel-cream";

export type SafiProductFeature = {
  title: string;
  description: string;
  icon: ProductIconKey;
};

export type SafiProductPoint = {
  title: string;
  description: string;
};

export type SafiProduct = {
  id: SafiProductId;
  seriesLabel: string;
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  imageClassName: string;
  thumbnailClassName: string;
  ratingText: string;
  featureCards: SafiProductFeature[];
  detailHeading: string;
  detailPoints: SafiProductPoint[];
  orderLabel: string;
  shippingLabel: string;
};

export const SAFI_PRODUCTS: SafiProduct[] = [
  {
    id: "safi-acne-solutions-gel",
    seriesLabel: "Acne Solutions Series",
    name: "Safi 3-in-1 Acne Solution Moisturizer Gel",
    description:
      "A clinically proven triple-action formula designed for acne-prone skin. This lightweight, non-greasy gel hydrates deeply while helping to calm breakouts and visibly fade post-acne marks.",
    price: 24.9,
    image: SAFI_PRODUCT_IMAGE,
    alt: "Safi Acne Solutions Soothing Gel Moisturiser studio packshot",
    imageClassName: "object-contain p-8 md:p-10",
    thumbnailClassName: "object-contain p-2",
    ratingText: "4.8/5 customer rating",
    featureCards: [
      {
        title: "Moisturizer",
        description:
          "Deeply hydrates without clogging pores or leaving a heavy finish.",
        icon: "droplets",
      },
      {
        title: "Treatment",
        description:
          "Powered by Salicylic Acid to target acne-causing bacteria.",
        icon: "shield",
      },
      {
        title: "Brightener",
        description:
          "Vitamin C and Niacinamide help visibly fade post-blemish marks.",
        icon: "sun",
      },
    ],
    detailHeading: "The 3-in-1 Magic",
    detailPoints: [
      {
        title: "Rapid Hydration",
        description:
          "Supports a comfortable skin barrier feel with weightless moisture.",
      },
      {
        title: "Targeted Clearing",
        description:
          "Helps refine congested pores and reduce the look of fresh breakouts.",
      },
      {
        title: "Luminous Finish",
        description:
          "Improves the look of uneven tone for a smoother, clearer complexion.",
      },
    ],
    orderLabel: "Acne Solutions Gel",
    shippingLabel: "Selected from Product Details",
  },
  {
    id: "safi-youth-gold-day-cream",
    seriesLabel: "Youth Gold Series",
    name: "Safi Youth Gold Rania Day Cream SPF50+ PA++++",
    description:
      "A protective day cream with Collagen Peptide, Nano 24K Gold and Curcumin Complex to help skin feel firmer, look brighter, and stay shielded under broad-spectrum SPF50+ protection.",
    price: 42.9,
    image: SAFI_YOUTH_GOLD_DAY_CREAM_IMAGE,
    alt: "Safi Youth Gold Rania Day Cream SPF50+ PA++++ product packshot",
    imageClassName: "object-contain p-8 md:p-10",
    thumbnailClassName: "object-contain p-2",
    ratingText: "Luxury daily defense",
    featureCards: [
      {
        title: "UV Shield",
        description:
          "High SPF50+ PA++++ coverage helps protect skin through the day.",
        icon: "shield",
      },
      {
        title: "Firming Care",
        description:
          "Collagen Peptide supports a smoother, more lifted-looking finish.",
        icon: "sparkles",
      },
      {
        title: "Radiance",
        description:
          "Nano 24K Gold and Curcumin Complex help revive dull skin.",
        icon: "sun",
      },
    ],
    detailHeading: "Collagen Peptide Defense",
    detailPoints: [
      {
        title: "Daily UV Protection",
        description:
          "Built for daytime wear with strong sun care built into the cream.",
      },
      {
        title: "Firming Support",
        description:
          "Helps improve the appearance of skin bounce and youthful smoothness.",
      },
      {
        title: "Golden Glow",
        description:
          "Creates a fresh, polished look without feeling rich or greasy.",
      },
    ],
    orderLabel: "Youth Gold Day Cream",
    shippingLabel: "Premium day care formula",
  },
  {
    id: "safi-perfect-white-serum-gel-cream",
    seriesLabel: "Perfect White Series",
    name: "Safi Perfect White 3X Serum Gel Cream",
    description:
      "A cooling gel cream enriched with Vitamin C, Niacinamide, and Crystal Glow Essence to boost hydration, help reduce the look of dark spots, and leave skin looking clearer and fresher.",
    price: 28.9,
    image: SAFI_PERFECT_WHITE_SERUM_GEL_CREAM_IMAGE,
    alt: "Safi Perfect White 3X Serum Gel Cream product packshot",
    imageClassName: "object-contain p-8 md:p-10",
    thumbnailClassName: "object-contain p-2",
    ratingText: "Brightening gel-cream favorite",
    featureCards: [
      {
        title: "Hydration",
        description:
          "Gel-cream texture delivers moisture with a fresh, breathable feel.",
        icon: "droplets",
      },
      {
        title: "Vitamin C",
        description:
          "Helps brighten dull-looking skin for a clearer, more radiant tone.",
        icon: "sun",
      },
      {
        title: "Serum Boost",
        description:
          "Niacinamide and glow actives help smooth and refine skin texture.",
        icon: "flask",
      },
    ],
    detailHeading: "Vitamin C Moisture Boost",
    detailPoints: [
      {
        title: "Fresh Gel Texture",
        description:
          "Absorbs quickly for daytime comfort and easy layering under makeup.",
      },
      {
        title: "Tone Refining Care",
        description:
          "Supports a brighter look with continued use across dull areas.",
      },
      {
        title: "Everyday Glow",
        description:
          "Leaves skin looking more luminous without a sticky after-feel.",
      },
    ],
    orderLabel: "Perfect White Gel Cream",
    shippingLabel: "Brightening daily moisturizer",
  },
];

export function getSafiProduct(productId?: string) {
  return (
    SAFI_PRODUCTS.find((product) => product.id === productId) ?? SAFI_PRODUCTS[0]
  );
}

export function formatMyr(amount: number) {
  return new Intl.NumberFormat("ms-MY", {
    style: "currency",
    currency: "MYR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
