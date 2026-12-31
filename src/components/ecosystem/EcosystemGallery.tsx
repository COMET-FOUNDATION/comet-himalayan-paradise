"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Landmark } from "lucide-react";
import type { EcosystemItem } from "@/data/chpEcosystem";

// Archived CHP artwork for the collection galleries only. Retain the
// original shared image URLs for other parts of the site.
const collectionArt: Record<string, string> = {
  "CHP Floral Paradise": "/images/collections/floral-paradise.webp",
  "CHP Fruit Orchard": "/images/collections/fruit-orchard.webp",
  "Himalayan Bonsai World": "/images/collections/bonsai-world.webp",
  "Himalayan Rare Gems": "/images/collections/rare-gems.webp",
  "Himalayan Paradise Enclave": "/images/collections/chp-enclave.webp",
  "Himalayan Vine Yard Commune": "/images/collections/vineyard.webp",
  "Sky Nest Retreat": "/images/collections/treehouse.webp",
  "Mystic Cave Retreat": "/images/collections/cave-retreat.webp",
  "Cosmic Viewpoint": "/images/home/scaled-cosmic-vp.webp",
  "Floral Escape Maze": "/images/collections/floral-escape-maze.webp",
  "CHP Food Court": "/images/home/scaled-food-court.webp",
  "Cliff-edge Restaurant": "/images/collections/cliff-edge-restaurant.webp",
  "CHP Holiday Resort": "/images/collections/holiday-resort.webp",
  "STEM Lab": "/images/collections/stem-lab.webp",
  "Yoga Camp": "/images/collections/yoga-camp.webp",
  "Creative Mind Studio": "/images/collections/creative-mind-studio.webp",
  "Himalayan Destination Wedding": "/images/collections/destination-wedding.webp",
  "CHP Sports Arena": "/images/collections/sports.webp",
  "CHP Himalayan Adventure Club": "/images/collections/adventure-club.webp",
  "CHP River Adventures": "/images/collections/rivercamp.webp",
  "CHP Gravity Slide": "/images/collections/gravityslide.webp",
  "Himalayan Film Studio": "/images/collections/filmstudio.webp",
  "Corporate Guest House": "/images/collections/corp-guest-house.webp",
  "Housing Societies & Communities Guest House": "/images/collections/hoa-aoa-guest-house.webp",
  "CHP Friends Enclave": "/images/collections/friends-enclave.webp",
};

export function EcosystemGallery({
  items,
  layout = "default",
  columns,
}: {
  items: EcosystemItem[];
  layout?: "default" | "dream-spaces";
  columns?: 3;
}) {
  const isDreamSpaces = layout === "dream-spaces";

  return (
    <div
      className={
        columns === 3
          ? "grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : isDreamSpaces
          ? "grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      }
    >
      {items.map((item, index) => {
        const image = collectionArt[item.title] ?? item.image;
        const card = (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.2) }}
            className="group h-full overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-green-950/10"
          >
            <div className="relative aspect-square overflow-hidden bg-stone-100">
              {item.title === "C1 Officers Enclave" ? (
                <div aria-hidden className="flex h-full flex-col items-center justify-center gap-5 bg-[#173f32] text-[#f4d099]">
                  <Landmark className="size-16" strokeWidth={1.2} />
                  <span className="font-serif text-3xl">C1 Officers</span>
                  <span className="text-xs tracking-[0.3em] uppercase">Enclave</span>
                </div>
              ) : (
                <Image
                  src={image}
                  alt={item.title}
                  fill
                  sizes={columns === 3
                    ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}
                  className="object-contain object-center"
                />
              )}
            </div>

            <h3
              className={
                isDreamSpaces
                  ? "flex min-h-16 w-full min-w-0 items-center justify-center px-5 py-3 text-center text-sm font-bold leading-snug text-slate-800 [overflow-wrap:anywhere] transition-colors group-hover:text-green-800"
                  : "flex min-h-16 items-center px-5 py-3 text-center text-sm font-bold leading-snug text-slate-800 transition-colors group-hover:text-green-800"
              }
            >
              {item.title}
            </h3>
            {item.description && (
              <p className="px-5 pb-5 text-center text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            )}
          </motion.article>
        );

        return item.href?.startsWith("/") ? (
          <Link
            key={item.title}
            href={item.href}
            aria-label={`Explore ${item.title}`}
            className="h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
          >
            {card}
          </Link>
        ) : (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${item.title} proposal`}
            className="h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
          >
            {card}
          </a>
        );
      })}
    </div>
  );
}
