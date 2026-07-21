"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { featuredCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedCollections() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Curated Collections"
          subtitle="Four editorial edits for the rooms and rituals that shape everyday life."
          centered
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {featuredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <Link
                href={collection.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-lg bg-muted"
              >
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/70" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    {collection.label}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl tracking-tight text-white md:text-3xl">
                    {collection.title}
                  </h3>
                  <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-white/75">
                    {collection.subtitle}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-secondary transition-transform duration-300 group-hover:translate-x-1">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
