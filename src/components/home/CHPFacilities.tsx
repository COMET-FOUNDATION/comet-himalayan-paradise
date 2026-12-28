"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import { homeImage } from "./homeImage";
import { bizFacilities, dreamSpaces, type EcosystemItem } from "@/data/chpEcosystem";

// ============================================================
// CHP DREAM SPACES
// ============================================================

const descriptions: Record<string, string> = {
  "CHP Floral Paradise": "A Himalayan home concept surrounded by seasonal flowers, native gardens and a shared love of nature.",
  "CHP Fruit Orchard": "Mountain living among fruit trees, with space to enjoy gardening, fresh harvests and slower seasons.",
  "CHP Herbal World": "A nature-inspired living concept shaped around Himalayan herbs, medicinal plants and thoughtful gardening.",
  "Cosmic Viewpoint": "A breathtaking vantage point for stargazing, sunrise meditation and panoramic Himalayan views.",
  "Floral Escape Maze": "A flower-lined maze and gathering place for shared discovery, recreation and Himalayan experiences.",
  "CHP Food Court": "A vibrant dining hub serving authentic Kumaoni cuisine and farm-fresh Himalayan flavours.",
};

const dreamSpacePreviews = dreamSpaces.slice(0, 3).map((space) => ({
  ...space,
  description: descriptions[space.title] ?? "Explore a distinctive Himalayan living concept within the CHP Dream Space collection.",
}));

// ============================================================
// CHP BUSINESS FACILITIES
// ============================================================

const facilityPreviews = bizFacilities.slice(0, 3).map((facility) => ({
  ...facility,
  image: homeImage(facility.image),
  description: descriptions[facility.title] ?? "Discover a business opportunity within CHP's wider Himalayan hospitality and experience ecosystem.",
}));

// ============================================================
// CARD TYPE
// ============================================================

type Facility = EcosystemItem & {
  description: string;
};

// ============================================================
// FACILITY CARD
// ============================================================

function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <Link
      href={facility.href ?? "/contact"}
      aria-label={`Explore ${facility.title}`}
      className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
    >
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.25 }}
        className="relative aspect-square overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/12"
      >
        <Image
          src={facility.image}
          alt={facility.title}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 hover:scale-110"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Card content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="mb-1.5 text-xl font-bold text-white">
            {facility.title}
          </h3>

          <p className="text-sm leading-relaxed text-white/65">
            {facility.description}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}

// ============================================================
// MAIN SECTION
// ============================================================

export function CHPFacilities() {
  return (
    <section
      id="facilities"
      className="scroll-mt-20 bg-stone-50 py-10 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ====================================================
            ROW 1 — CHP DREAM SPACES
            ==================================================== */}

        <div>
          {/* Section heading */}
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold leading-tight text-slate-800 sm:text-2xl">
              CHP Dream Space
            </h2>

            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Section description */}
          <p className="mb-8 mt-3 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            Distinctive spaces designed to turn the Himalayas into a place to live, create, and belong.
          </p>

          {/* Dream Space Cards */}
          <StaggerContainer
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
            staggerDelay={0.08}
          >
            {dreamSpacePreviews.map((space) => (
              <StaggerItem key={space.title}>
                <FacilityCard facility={space} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Dream Spaces CTA */}
          <div className="mt-8 text-center">
            <Link
              href="/dream-spaces"
              className="inline-flex items-center gap-2 rounded-full border border-green-900/20 px-6 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5"
            >
              Explore Dream Space
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* ====================================================
            ROW 2 — CHP BUSINESS FACILITIES
            ==================================================== */}

        <div className="mt-14 lg:mt-16">
          {/* Section heading */}
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold leading-tight text-slate-800 sm:text-2xl">
              CHP Business Facility
            </h2>

            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Section description */}
          <p className="mb-8 mt-3 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            Hospitality, dining, learning, recreation and creative business opportunities in the Himalayas.
          </p>

          {/* Business Facility Cards */}
          <StaggerContainer
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
            staggerDelay={0.08}
          >
            {facilityPreviews.map((facility) => (
              <StaggerItem key={facility.title}>
                <FacilityCard facility={facility} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Facilities CTA */}
          <div className="mt-8 text-center">
            <Link
              href="/biz-facilities"
              className="inline-flex items-center gap-2 rounded-full border border-green-900/20 px-6 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-900/5"
            >
              Explore Business Facility
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
