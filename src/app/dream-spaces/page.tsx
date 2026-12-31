import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CollectionPage } from "@/components/navigation/CollectionPage";
import { EcosystemGallery } from "@/components/ecosystem/EcosystemGallery";
import { bizFacilities, dreamSpaces, exclusivePrivateSpaces } from "@/data/chpEcosystem";

const title = "Dream Spaces & Business Facilities";

export const metadata: Metadata = {
  title,
  description: "Explore CHP’s themed retreats, private spaces for groups and commercial facilities in the Himalayas.",
  alternates: { canonical: "https://www.thehimalayancamp.com/dream-spaces" },
};

const collections = [
  {
    id: "dream",
    label: "Dream Spaces",
    description: "Explore gardens, orchards and mountain retreats built around the interests you love.",
    items: dreamSpaces,
  },
  {
    id: "private",
    label: "Exclusive Private Spaces",
    description: "Find a Himalayan base for your family, friends, company or community to work and spend time together.",
    items: exclusivePrivateSpaces,
  },
  {
    id: "commercial",
    label: "Commercial Facilities",
    description: "Explore CHP’s plans for dining, hospitality, learning, wellness, adventure and creative work.",
    items: bizFacilities,
  },
];

const action = "inline-flex items-center justify-center gap-2 rounded-full border border-green-900/25 px-5 py-3 text-center text-sm font-semibold text-green-900 hover:bg-green-900/5";

export default function DreamSpacesPage() {
  return (
    <CollectionPage
      title={title}
      tabs={collections.map(({ id, label, description, items }) => ({
        id,
        label,
        content: (
          <section className="mx-auto max-w-7xl px-4 py-9 sm:px-8 sm:py-12">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="font-serif text-3xl text-emerald-950 sm:text-4xl">{label}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{description}</p>
            </div>
            <EcosystemGallery items={items} layout="dream-spaces" columns={id === "private" ? 3 : undefined} />
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {id !== "commercial" && (
                <Link href="/chp-operations" className={action}>
                  CHP Operations and Common Services <ArrowRight size={16} aria-hidden />
                </Link>
              )}
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-green-900 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800">
                Contact CHP <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href="/" className={action}>Back to Home</Link>
            </div>
          </section>
        ),
      }))}
    />
  );
}
