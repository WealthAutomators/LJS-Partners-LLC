"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { shopByRoom } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ShopByRoom() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Shop By Room"
          subtitle="Immerse yourself in room-inspired edits — from calm bedrooms to open-air living."
          centered
        />
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {shopByRoom.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
            >
              <Link
                href={room.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-lg bg-card"
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="font-serif text-lg tracking-tight text-white md:text-xl">
                    {room.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
