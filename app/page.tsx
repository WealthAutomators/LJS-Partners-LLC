import { HeroBanner } from "@/components/homepage/hero-banner";
import { FeaturedCollections } from "@/components/homepage/featured-collections";
import { FeaturedProducts } from "@/components/homepage/featured-products";
import { SplitLifestyleSection } from "@/components/homepage/split-lifestyle-section";
import { ShopByRoom } from "@/components/homepage/shop-by-room";
import { BestSellers } from "@/components/homepage/best-sellers";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <FeaturedProducts />
      <SplitLifestyleSection />
      <ShopByRoom />
      <BestSellers />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
