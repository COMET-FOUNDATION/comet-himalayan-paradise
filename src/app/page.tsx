import type { Metadata } from "next";
import { Marquee } from "@/components/home/Marquee";
import { Hero } from "@/components/home/Hero";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { PopularTreks } from "@/components/home/PopularTreks";
import { CHPFacilities } from "@/components/home/CHPFacilities";
import { PurposeDrivenSpace } from "@/components/home/PurposeDrivenSpace";
import { CHPGatewaysSection } from "@/components/home/CHPGatewaysSection";
import { WhyCHP } from "@/components/home/WhyCHP";
import { DreamLocations } from "@/components/home/DreamLocations";
import { Testimonials } from "@/components/home/Testimonials";
import { GallerySection } from "@/components/home/GallerySection";
import { StatsSection } from "@/components/home/StatsSection";

export const metadata: Metadata = {
  title: {
    absolute:
      "✨ CHP – Comet Himalayan Paradise! Ecosystem - One Destination. Endless Himalayan Experiences. ✨",
  },
  description:
    "Discover the CHP – Comet Himalayan Paradise ecosystem, bringing together Himalayan cottages, treks, holiday camps, adventure activities, wellness retreats, organic living, and cultural experiences. One destination. Endless Himalayan experiences.",
};

export default function HomePage() {
  return (
    <>
      <Marquee />
      <Hero />
      <div className="[&>section:nth-child(odd)]:bg-white [&>section:nth-child(even)]:bg-stone-50">
        <ExperiencesSection />
        <PopularTreks />
        <CHPFacilities />
        <PurposeDrivenSpace />
        <CHPGatewaysSection />
        <WhyCHP />
        <DreamLocations />
        <Testimonials />
        <GallerySection />
        <StatsSection />
      </div>
    </>
  );
}
