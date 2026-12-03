import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EcosystemGallery } from "@/components/ecosystem/EcosystemGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  exclusivePrivateSpaces,
  exclusivePrivateSpacesHero,
} from "@/data/chpEcosystem";

export const metadata: Metadata = {
  title: "Exclusive Private Spaces",
  description:
    "Explore CHP's private Himalayan spaces for remote work, company and community guest houses, officers, friends and overseas Indian families.",
  alternates: {
    canonical: "https://www.thehimalayancamp.com/exclusive-private-spaces",
  },
};

export default function ExclusivePrivateSpacesPage() {
  return (
    <main className="bg-stone-50 pt-16">
      <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-green-950 sm:min-h-[460px]">
        <Image
          src={exclusivePrivateSpacesHero}
          alt="Himalayan cottages and shared spaces in the CHP community"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="mb-5 inline-block rounded-full bg-green-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Your people. Your Himalayan space.
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Exclusive Private Spaces
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Dedicated mountain spaces for work, shared holidays and a lasting
            sense of belonging with the people and communities you choose.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Explore the collection"
            title="A private Himalayan base for your community"
            subtitle="Discover spaces envisioned around the needs of companies, communities, officers, friends and overseas Indian families, with support from the wider CHP ecosystem."
          />
          <div className="mt-12">
            <EcosystemGallery
              items={exclusivePrivateSpaces}
              layout="dream-spaces"
              columns={3}
            />
          </div>
          <div className="mt-14 flex justify-center">
            <Link
              href="/chp-operations"
              className="inline-flex items-center gap-2 rounded-full bg-green-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
            >
              CHP Operations and Common Services
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-green-950 py-16 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeader
            light
            eyebrow="Begin a conversation"
            title="Create a space for your people."
            subtitle="Talk to CHP about your group, the way you would like to use your space and the operational support you need."
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Contact CHP
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-white/80">
            <Link href="/dream-spaces" className="underline underline-offset-4 hover:text-white">
              Explore Dream Space
            </Link>
            <Link href="/biz-facilities" className="underline underline-offset-4 hover:text-white">
              Explore Business Facility
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
