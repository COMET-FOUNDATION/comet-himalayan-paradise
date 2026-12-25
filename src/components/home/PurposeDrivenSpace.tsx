"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/ScrollReveal";

const spaces = [
  {
    title: "Comet Educational Services",
    description:
      "Mentoring, career guidance, and IT training for students in remote and underserved communities.",
    image:
      "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/91ae7f82-7142-4620-b99a-76043a52f9fe-education-square.webp",
    href: "/comet-educational-services",
  },
  {
    title: "Sanatan Dev Sthal",
    description:
      "A sacred space for prayer and reflection, honoring the spiritual traditions of the Himalayan region.",
    image:
      "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/comet-gaushala/80b82943-02a1-446b-b910-6a81bd8e44ae-sanatan-dev-sthal-header.webp",
    href: "/sanaatan-isht-dev-sthal",
  },
];

export function PurposeDrivenSpace() {
  return (
    <section
      id="purpose-driven-space"
      className="scroll-mt-20 bg-white py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Purpose Driven Space"
          subtitle="Purposeful Spaces. Meaningful Experiences. Meaningful Contributions."
        />

        <StaggerContainer
          className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2"
          staggerDelay={0.08}
        >
          {spaces.map((space) => (
            <StaggerItem key={space.title} className="h-full">
              <Link
                href={space.href}
                className="block h-full"
                aria-label={`Explore ${space.title}`}
              >
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="group relative aspect-[4/3] h-full cursor-pointer overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/12"
                >
                  <Image
                    src={space.image}
                    alt={space.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 440px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Readability overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Card content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="mb-1.5 text-xl font-bold leading-tight text-white">
                      {space.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-white/75">
                      {space.description}
                    </p>
                  </div>
                </motion.article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
