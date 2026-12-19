import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/home/Marquee";
import { Hero } from "@/components/home/Hero";
import { WhyCHP } from "@/components/home/WhyCHP";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { PopularTreks } from "@/components/home/PopularTreks";
import { StatsSection } from "@/components/home/StatsSection";
import { CHPFacilities } from "@/components/home/CHPFacilities";
import { PurposeDrivenSpace } from "@/components/home/PurposeDrivenSpace";
import { CHPGatewaysSection } from "@/components/home/CHPGatewaysSection";
import { GallerySection } from "@/components/home/GallerySection";
import { Testimonials } from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: {
    absolute:
      "✨ CHP – Comet Himalayan Paradise! Ecosystem - One Destination. Endless Himalayan Experiences. ✨",
  },
  description:
    "Discover the CHP – Comet Himalayan Paradise ecosystem, bringing together Himalayan cottages, treks, holiday camps, adventure activities, wellness retreats, organic living, and cultural experiences. One destination. Endless Himalayan experiences.",
};

const startHere = [
  {
    title: "Plan a Stay",
    description: "Find a homestay, cottage or campsite for your trip.",
    href: "/accommodation",
    image: "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/d6e7b927-f6b1-4320-9c7c-320e04e15101-scaled-traditinoal-house.webp",
  },
  {
    title: "Explore Treks",
    description: "Pick a route, from village walks to high mountain trails.",
    href: "/treks",
    image: "https://duhvjxxyipcfeywsminh.supabase.co/storage/v1/object/public/chp-gallery/munsyari/view-32.webp",
  },
  {
    title: "Discover Second Homes",
    description: "Explore the idea of a place in Kumaon to return to.",
    href: "/second-home",
    image: "https://duhvjxxyipcfeywsminh.supabase.co/storage/v1/object/public/chp-gallery/barabisi/view-0.webp",
  },
];

export default function HomePage() {
  return (
    <>
      <Marquee />
      <Hero />
      <section id="start-here" aria-labelledby="start-here-title" className="border-y border-chp-sage bg-chp-cream px-4 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 id="start-here-title" className="mb-6 text-3xl font-semibold text-chp-forest sm:mb-8 sm:text-4xl">
            Find your way to CHP
          </h2>
          <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
            {startHere.map(({ title, description, href, image }) => (
              <li key={href} className="min-w-0">
                <Link href={href} className="group block h-full overflow-hidden rounded-2xl border border-chp-sage bg-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chp-forest">
                  <div className="relative aspect-[16/9] overflow-hidden bg-chp-sage">
                    <Image src={image} alt="" fill sizes="(min-width: 1280px) 420px, (min-width: 768px) 33vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                  </div>
                  <div className="flex items-start justify-between gap-3 p-5 sm:p-6">
                    <div>
                      <h3 className="text-xl font-semibold leading-tight text-chp-forest">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-chp-muted">{description}</p>
                    </div>
                    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-chp-sage text-lg text-chp-forest">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhyCHP />
      <ExperiencesSection />
      <PopularTreks />
      <CHPFacilities />
      <PurposeDrivenSpace />
      <CHPGatewaysSection />
      <GallerySection />
      <Testimonials />
      <StatsSection />
     
    </>
  );
}
