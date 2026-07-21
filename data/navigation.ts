import { NavLink } from "@/types";

export const leftNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/categories" },
];

export const rightNavLinks: NavLink[] = [
  { label: "Journal", href: "/about" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const navigationLinks: NavLink[] = [...leftNavLinks, ...rightNavLinks];

export const announcementText = "Free Shipping On Orders Over $50";

export const utilityBarLinks: { label: string; href: string }[] = [];

export const footerLinks = {
  collections: [
    { label: "Living Room", href: "/categories/home-kitchen" },
    { label: "Kitchen", href: "/categories/home-kitchen" },
    { label: "Workspace", href: "/categories/office-supplies" },
    { label: "Outdoor Living", href: "/categories/sports-outdoors" },
    { label: "Shop All", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Story", href: "/about" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Collections", href: "/categories" },
  ],
  support: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
    { label: "Refund Policy", href: "/refund" },
  ],
  contact: [
    { label: "Contact Us", href: "/contact" },
  ],
  /** Kept for backwards compatibility */
  shop: [
    { label: "Shop All", href: "/shop" },
    { label: "Collections", href: "/categories" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Deals", href: "/shop?sale=true" },
    { label: "Electronics", href: "/categories/electronics" },
  ],
  customerCare: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
    { label: "Contact Us", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
    { label: "About Us", href: "/about" },
  ],
  support_legacy: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Refund Policy", href: "/refund" },
    { label: "Track Order", href: "/track-order" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  marketplace: [
    { label: "Shop All", href: "/shop" },
    { label: "Collections", href: "/categories" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
  ],
  customerService: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
