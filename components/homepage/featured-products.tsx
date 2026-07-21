"use client";

import { homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedProducts() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);

  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Featured Products"
          subtitle="Hand-selected pieces for warmth, function, and timeless style."
          viewMoreLink="/shop"
          centered
        />
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
