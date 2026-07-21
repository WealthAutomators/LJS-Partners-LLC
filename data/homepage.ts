import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Designed For Everyday Comfort.",
    description:
      "Curated essentials that bring warmth, functionality and timeless style into your home.",
    ctaText: "Shop Collection",
    ctaLink: "/shop",
    secondaryCtaText: "Discover New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroBadge = "New Season";

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping",
    description: "Complimentary shipping on orders over $50. Most orders arrive in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment details are protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is selected for timeless design, lasting quality, and everyday function.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
];

export const featuredCollections = [
  {
    id: "1",
    label: "Collection",
    title: "Living Room",
    subtitle: "Soft textures and calm, considered pieces",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "2",
    label: "Collection",
    title: "Kitchen",
    subtitle: "Tools and tableware for mindful cooking",
    href: "/categories/home-kitchen",
    image: "/banners/featured.jpg",
  },
  {
    id: "3",
    label: "Collection",
    title: "Workspace",
    subtitle: "Clean lines for focused, beautiful work",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
  },
  {
    id: "4",
    label: "Collection",
    title: "Outdoor Living",
    subtitle: "Natural materials for open-air moments",
    href: "/categories/sports-outdoors",
    image: "/categories/sports-outdoors.jpg",
  },
];

export const shopByRoom = [
  {
    id: "1",
    title: "Living Room",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "2",
    title: "Bedroom",
    href: "/categories/bathroom",
    image: "/categories/bathroom.jpg",
  },
  {
    id: "3",
    title: "Kitchen",
    href: "/categories/home-kitchen",
    image: "/banners/featured.jpg",
  },
  {
    id: "4",
    title: "Workspace",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
  },
  {
    id: "5",
    title: "Outdoor",
    href: "/categories/sports-outdoors",
    image: "/categories/sports-outdoors.jpg",
  },
];

export const editorialBanner = {
  title: "A calmer way to shop.",
  description:
    "Timeless design. Intentional finds. Explore collections shaped around how you actually live.",
  ctaText: "View Collections",
  ctaLink: "/categories",
  image: "/banners/featured.jpg",
};

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "linen-throw-blanket",
  "electric-kettle",
  "ceramic-dinnerware-set",
  "dog-bed",
  "bath-towel-set",
  "beeswax-candle-set",
] as const;

export const homepageTrendingSlugs = [
  "linen-throw-blanket",
  "bluetooth-speaker",
  "ceramic-dinnerware-set",
  "wool-area-rug",
  "yoga-mat",
  "gaming-headset",
  "vitamin-c-serum-set",
  "standing-desk-lamp",
] as const;

export const homepageBestsellerSlugs = [
  "linen-throw-blanket",
  "bluetooth-speaker",
  "bath-towel-set",
  "yoga-mat",
  "wool-area-rug",
  "coffee-grinder",
  "dog-bed",
  "electric-kettle",
] as const;

export const homepageFeaturedSlugs = [
  "linen-throw-blanket",
  "electric-kettle",
  "bath-towel-set",
  "wool-area-rug",
  "standing-desk-lamp",
  "ceramic-dinnerware-set",
  "yoga-mat",
  "dog-bed",
  "coffee-grinder",
  "beeswax-candle-set",
] as const;

export const homepageNewArrivalSlugs = [
  "hand-blown-glass-vase",
  "vitamin-c-serum-set",
  "organic-cotton-sheet-set",
  "foam-roller",
  "rgb-gaming-keyboard",
  "rattan-planter-set",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Curated For\nEveryday Living.",
  description: "",
  buttonText: "Start Shopping",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-selected pieces across home, kitchen, beauty, and more — curated for intentional living.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Sports", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "Bring Inspiration Home.",
  description:
    "Subscribe for seasonal collections, thoughtful recommendations and exclusive offers.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Thoughtfully Curated.\nBeautifully Simple.",
  description:
    "LJS Partners LLC focuses on timeless design, quality products and intentional shopping experiences. We believe the best homes are built slowly — with pieces chosen for how they feel, how they function, and how long they last.",
  checklist: [
    "Editorially curated across every room",
    "Quality-first selection for everyday living",
    "Warm, effortless shopping experience",
    "Trusted finds for intentional homes",
  ],
  buttonText: "Read Our Story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const homepageCategorySlugs = [
  "electronics",
  "home-kitchen",
  "bathroom",
  "beauty",
  "fashion-accessories",
  "gaming",
  "sports-outdoors",
  "office-supplies",
  "baby-products",
  "pet-supplies",
  "health-wellness",
  "toys-games",
] as const;
