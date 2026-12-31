import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/ScrollReveal";
import { CTABanner } from "@/components/home/CTABanner";
import { WhyChooseCHP } from "../chp-enclave/WhyChooseCHP";
import {
  campFeatures,
  campFeaturePreviewTitles,
} from "@/data/campFeatures";

export const metadata: Metadata = {
  title: "Holiday Camps",
  description:
    "Immersive Himalayan holiday camps — multi-day adventures combining trekking, wellness, culture, and nature in stunning mountain settings. Programs for all ages from 1 day to 45 days.",
  alternates: {
    canonical:
      "https://comet-himalayan-paradise.vercel.app/camps",
  },
  openGraph: {
    title: "Himalayan Holiday Camps | CHP Himalayan Paradise",
    description:
      "Immersive Himalayan holiday camps combining trekking, wellness, culture, and nature. Programs for all ages from 1 day to 45 days.",
    url: "https://comet-himalayan-paradise.vercel.app/camps",
    images: [
      {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Himalayan Holiday Camp",
      },
    ],
  },
};

/* ------------------------------------------------------------------
   Shared visual tokens
   ------------------------------------------------------------------ */

/*
 * Hero typography follows the homepage visual hierarchy.
 */
const HERO_TITLE_CLASS =
  "text-white text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-4";

const HERO_TAG_CLASS =
  "inline-flex items-center rounded-full bg-green-900/90 px-4 py-1.5 text-white text-xs font-semibold uppercase tracking-[0.18em] mb-4";

const HERO_SUBTITLE_CLASS =
  "text-white text-base sm:text-lg font-bold tracking-wide mb-4";

const HERO_DESCRIPTION_CLASS =
  "max-w-3xl text-white text-sm sm:text-base md:text-lg font-bold leading-relaxed";

const IMAGE_BOX =
  "relative aspect-video w-full overflow-hidden";

/*
 * IMPORTANT:
 * No coloured background is used for paragraph/text containers.
 *
 * All highlighted content text is black + bold.
 */
const KEY = "font-bold text-black";

export default function CampsPage() {
  const trekkingImage =
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/f648cc02-54ed-4667-90e3-c902f07103b6-scaled-panchachuli-base-camp.webp";

  const campfireImage =
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/4dc30f8c-3ced-4516-b042-c8f5f559339c-scaled-campfire-evenings.webp";

  const wildlifeImage =
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/2c4f9283-5476-4a35-80cf-d3ddda2787ba-scaled-bird-watching-1.webp";

  return (
    <>
      {/* =========================================================
          HERO
          ========================================================= */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden">
        <Image
          src="https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/38f2e4c5-2d33-48f0-9695-8f607faf69d8-scaled-holiday-camp-header-1.webp"
          alt="Himalayan holiday camp"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Hero image readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col items-center justify-start px-4 pt-12 text-center sm:px-6 sm:pt-16 md:pt-20 lg:pt-24">
          <p className={HERO_TAG_CLASS}>
            Holiday Camps
          </p>

          <h1 className={HERO_TITLE_CLASS}>
            Live the Himalayan Life
          </h1>

          <p className={HERO_SUBTITLE_CLASS}>
            DISCOVER → VISIT → EXPERIENCE → RETURN → CONNECT → JOIN → BELONG
          </p>

          <p className={HERO_DESCRIPTION_CLASS}>
            Adventure. Wellness. Culture. Nature. Your Himalayan Escape, Your Way.
          </p>
        </div>
      </section>

      {/* =========================================================
          OVERVIEW
          ========================================================= */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <ScrollReveal direction="left">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                Camp Overview
              </p>

              <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-800 sm:text-4xl">
                Your Complete Himalayan Vacation — All in One Place
              </h2>

              <p className="mb-4 text-justify leading-relaxed text-slate-600">
                CHP Holiday Camps are designed to give you the full{" "}
                <strong className={KEY}>
                  Himalayan experience
                </strong>{" "}
                hassle free. We take care of everything — from accommodation
                and meals to guided activities, permits, and logistics — so you
                can simply arrive, breathe, and explore.
              </p>

              <p className="text-justify leading-relaxed text-slate-600">
                Whether you&apos;re a{" "}
                <strong className={KEY}>
                  family
                </strong>{" "}
                looking for a meaningful summer vacation, a corporate group
                seeking team-building in nature, a solo seeker on a wellness
                retreat, or a student on an educational expedition — we have a
                camp program designed for you.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className={`${IMAGE_BOX} overflow-hidden rounded-2xl`}>
                <Image
                  src="https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/homepage/91989445-ea0f-458a-9793-71263e6e3cab-chp-holiday-camp-banner-under-500kb.webp"
                  alt="Himalayan camp aerial view"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAMP FEATURES
          ========================================================= */}
      <section className="bg-stone-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Camp Features"
            title="Everything You Could Want"
            subtitle="A comprehensive camp experience curated for maximum enjoyment and authentic Himalayan immersion."
          />

          <StaggerContainer
            className="mx-auto mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:w-3/4 lg:grid-cols-3"
            staggerDelay={0.07}
          >
            {campFeatures
              .filter((feature) =>
                campFeaturePreviewTitles.includes(feature.title)
              )
              .map((feature) => (
                <StaggerItem key={feature.title}>
                  <article className="h-full overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    {/* Image only */}
                    <div className={`${IMAGE_BOX} bg-white`}>
                      {feature.image.startsWith(
                        "PASTE_IMAGE_URL_"
                      ) ? (
                        <div className="flex h-full items-center justify-center bg-slate-50 text-sm font-medium text-slate-600">
                          Image coming soon
                        </div>
                      ) : (
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      )}
                    </div>

                    {/* Plain white text area */}
                    <div className="bg-white p-5">
                      <h3 className="font-semibold text-slate-900">
                        {feature.title}
                      </h3>
                    </div>
                  </article>
                </StaggerItem>
              ))}
          </StaggerContainer>

          <div className="mt-8 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-full bg-green-900 px-8 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-800 hover:shadow-xl hover:shadow-green-900/30"
            >
              Show All Features
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAMP ACTIVITIES
          ========================================================= */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Camp Activities
            </p>

            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
              A World of Full Experiences Awaits
            </h2>

            <p className="mx-auto max-w-2xl text-justify leading-relaxed text-slate-600">
              From{" "}
              <strong className={KEY}>
                mountain adventures
              </strong>{" "}
              to peaceful moments in nature, every day brings something new to
              experience.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* =====================================================
                TREKKING
                ===================================================== */}
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className={`${IMAGE_BOX} bg-white`}>
                {trekkingImage ? (
                  <Image
                    src={trekkingImage}
                    alt="Trekking & Hiking"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-50 text-sm font-medium text-slate-600">
                    Image coming soon
                  </div>
                )}
              </div>

              <div className="bg-white p-5">
                <h3 className="mb-2 font-semibold text-slate-900">
                  Trekking &amp; Hiking
                </h3>

                <p className="text-justify text-sm text-slate-600">
                  Explore{" "}
                  <strong className={KEY}>
                    scenic Himalayan trails
                  </strong>
                  , forests, villages and mountain viewpoints.
                </p>
              </div>
            </article>

            {/* =====================================================
                CAMPFIRE
                ===================================================== */}
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className={`${IMAGE_BOX} bg-white`}>
                {campfireImage ? (
                  <Image
                    src={campfireImage}
                    alt="Campfire Evenings"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-50 text-sm font-medium text-slate-600">
                    Image coming soon
                  </div>
                )}
              </div>

              <div className="bg-white p-5">
                <h3 className="mb-2 font-semibold text-slate-900">
                  Campfire Evenings
                </h3>

                <p className="text-justify text-sm text-slate-600">
                  Enjoy{" "}
                  <strong className={KEY}>
                    music, stories, conversations
                  </strong>{" "}
                  and unforgettable evenings around the fire.
                </p>
              </div>
            </article>

            {/* =====================================================
                WILDLIFE
                ===================================================== */}
            <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className={`${IMAGE_BOX} bg-white`}>
                {wildlifeImage ? (
                  <Image
                    src={wildlifeImage}
                    alt="Nature & Wildlife"
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-50 text-sm font-medium text-slate-600">
                    Image coming soon
                  </div>
                )}
              </div>

              <div className="bg-white p-5">
                <h3 className="mb-2 font-semibold text-slate-900">
                  Nature &amp; Wildlife
                </h3>

                <p className="text-justify text-sm text-slate-600">
                  Discover{" "}
                  <strong className={KEY}>
                    Himalayan birds, wildlife
                  </strong>{" "}
                  and the beauty of untouched mountain landscapes.
                </p>
              </div>
            </article>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/camp-activities"
              className="inline-flex items-center gap-2 rounded-full bg-green-900 px-8 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-800 hover:shadow-xl hover:shadow-green-900/30"
            >
              Show All Camp Activities
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-green-900 px-8 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-800 hover:shadow-xl hover:shadow-green-900/30"
            >
              Book Your Holiday Camp
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          DAILY SCHEDULE
          ========================================================= */}
      <section className="bg-white pb-12 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              A Typical Day
            </p>

            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
              Camp Schedule | Duration
            </h2>

            <p className="mx-auto max-w-2xl text-justify leading-relaxed text-slate-600">
              Each day is thoughtfully structured —{" "}
              <strong className={KEY}>
                busy enough to be enriching
              </strong>
              , relaxed enough to breathe.
            </p>
          </div>

          {/* Description LEFT + Image RIGHT */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            {/* =====================================================
                PLAIN TEXT CONTENT
                NO COLOURED BACKGROUND
                ===================================================== */}
            <div className="p-0">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                Your Day in the Himalayas
              </p>

              <h3 className="mb-4 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                A Day Full of Experiences
              </h3>

              <p className="mb-4 text-justify leading-relaxed text-slate-600">
                Start your morning with{" "}
                <strong className={KEY}>
                  sunrise yoga and meditation
                </strong>
                , followed by a wholesome Himalayan breakfast. The day then
                unfolds with guided nature walks, trekking and outdoor
                adventures.
              </p>

              <p className="mb-4 text-justify leading-relaxed text-slate-600">
                After lunch, enjoy{" "}
                <strong className={KEY}>
                  organic farming
                </strong>
                , cultural activities and workshops, followed by bird watching
                and wildlife experiences in the afternoon.
              </p>

              <p className="text-justify leading-relaxed text-slate-600">
                As evening arrives, gather around the{" "}
                <strong className={KEY}>
                  campfire
                </strong>{" "}
                for music, stories and group activities before enjoying a
                traditional dinner. End the day beneath the Himalayan sky with
                stargazing or a night safari at selected camps.
              </p>
            </div>

            {/* Image */}
            <div className={`${IMAGE_BOX} overflow-hidden rounded-2xl`}>
              <Image
                src="https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/976486cc-548b-42f2-ae8d-b2d827dc3448-scaled-schedule.webp"
                alt="Himalayan camp schedule"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL CTA
          =========================================================
          IMPORTANT:
          Holiday Camp is the ONE page where the
          "The Himalayas Are Calling Your Name" section stays.
          The Home button is displayed INSIDE the CTA banner.
      ========================================================= */}
      <WhyChooseCHP audience="camps" />
      <CTABanner showHomeButton />
    </>
  );
}
