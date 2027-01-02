import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarCheck } from "lucide-react";
import { WhyChooseCHP } from "./WhyChooseCHP";
import { BylawsButton } from "./BylawsButton";
import { AerialView } from "./AerialView";
import { CHPEnclaveHero } from "./CHPEnclaveHero";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

// Same frame for every content image on this page (4:3, same max width, no border).
// Matches the frame used on the About page.
const IMAGE_FRAME_CLASS = "aspect-[4/3] w-full max-w-md object-contain";

// One button style for all action buttons on this page: small, green, rounded, clearly visible.
const BUTTON_CLASS =
  "inline-flex items-center gap-2 rounded-full bg-green-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-800 hover:shadow-xl hover:shadow-green-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-900 focus-visible:ring-offset-2";

// Key words/phrases: bold + contrasting colour. Change the colour here in one place.
function Highlight({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-green-800">{children}</strong>;
}

export const metadata: Metadata = {
  title: "CHP Enclave",
  description:
    "CHP Himalayan Paradise Enclave — CHP's first thoughtfully planned mountain community, offering premium cottages, breathtaking Himalayan views, and a vibrant ecosystem for leisure, wellness, remote work, and meaningful living.",
  alternates: { canonical: "https://comet-himalayan-paradise.vercel.app/chp-enclave" },
  openGraph: {
    title: "CHP Enclave | CHP Himalayan Paradise",
    description: "A thoughtfully planned Himalayan mountain community — premium cottages, sweeping views, and a shared-services lifestyle.",
    url: "https://comet-himalayan-paradise.vercel.app/chp-enclave",
    images: [{ url: "/CHPEnclave2.png", width: 1254, height: 1254, alt: "CHP Enclave" }],
  },
};

const locationHighlights = [
  { src: "/zero risk zone.png", alt: "Zero risk zone" },
  { src: "/location2.png", alt: "CHP Enclave location" },
];

export default function CHPEnclavePage() {
  return (
    <>
      <CHPEnclaveHero />

      <nav aria-label="On the CHP Enclave page" className="flex flex-wrap justify-center gap-x-6 gap-y-3 border-b border-stone-200 bg-stone-50 px-4 py-4 text-sm font-semibold text-emerald-950">
        <a className="hover:underline" href="#layout-plan">Layout Plan &amp; 360° Aerial View</a>
        <a className="hover:underline" href="#why-chp">Why Choose CHP Enclave</a>
        <Link className="hover:underline" href="/chp-enclave/bylaws">CHP Bylaws</Link>
      </nav>

      <section id="intro" className="bg-white px-5 py-10 text-center sm:py-14">
        <h2 className="text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
          A Mountain Community, Thoughtfully Planned
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
          CHP Himalayan Paradise Enclave is CHP&apos;s first thoughtfully planned mountain community where nature, comfort, and opportunity come together. Enjoy <Highlight>premium cottages</Highlight>, <Highlight>breathtaking Himalayan views</Highlight>, and a vibrant ecosystem designed for leisure, wellness, remote work, and meaningful living.
        </p>
      </section>

      <section id="layout-plan" aria-labelledby="plan-title" className="scroll-mt-16 bg-[#f8f7f3] px-4 py-10 text-center sm:px-6 sm:py-14">
        <h2 id="plan-title" className="text-balance text-3xl font-bold text-slate-800 sm:text-4xl">
          CHP Enclave Layout Plan &amp; 360° Aerial View
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty leading-relaxed text-slate-600">
          Find the cottages and shared facilities on the plan, then see the site from above.
          The colour key shows each cottage’s status at the time of the plan.
        </p>
        <a href="#aerial-tour" className="mt-3 inline-block py-2 text-sm font-semibold text-green-900 underline underline-offset-4 lg:hidden">
          Jump to aerial view
        </a>
        <div className="mx-auto mt-5 grid max-w-6xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm lg:mt-8 lg:grid-cols-[1fr_2fr]">
          <a
            href="/images/chp-enclave-layout.jpg" target="_blank" rel="noopener noreferrer"
            className="group mx-auto flex w-full max-w-md flex-col justify-center p-4 focus-visible:-outline-offset-4 sm:p-5"
          >
            <Image
              src="/images/chp-enclave-layout.jpg"
              alt="CHP Enclave illustrated layout with numbered cottages, D1–D4, shared facilities, entry and color-coded legend"
              width={993} height={1583}
              sizes="(min-width: 1024px) 344px, (min-width: 480px) 416px, 100vw"
              className="h-auto w-full rounded-lg object-contain"
            />
            <span className="mt-3 flex items-center justify-center gap-2 py-1 text-sm font-semibold text-green-900 group-hover:underline">
              Open full-size plan <ArrowUpRight size={16} aria-hidden />
            </span>
          </a>
          <AerialView />
        </div>
      </section>

      {/* Location Matters */}
      <section id="location" className="py-8 sm:py-10 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="left">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-orange-500" />
              <p className="text-orange-500 text-xs font-semibold uppercase tracking-[0.2em]">
                Location
              </p>
            </div>
            <h2 className="text-slate-800 text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Location Matters
            </h2>
            <p className="max-w-3xl text-slate-600 leading-relaxed text-lg text-justify">
              Strategically located in the Himalayas with excellent road connectivity, stunning mountain views, and close proximity to the <Highlight>airport, Munsyari, and Adi Kailash</Highlight>—offering the perfect balance of accessibility and serenity.
            </p>
          </ScrollReveal>

          {/* Both location images use the same frame as every other image on the page */}
          <ScrollReveal direction="right">
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center">
              {locationHighlights.map((img) => (
                <Image
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={640}
                  height={480}
                  sizes="(max-width: 640px) 100vw, 448px"
                  className={IMAGE_FRAME_CLASS}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Shared Services */}
      <section id="shared-services" className="py-8 sm:py-10 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <ScrollReveal direction="left">
              <div className="flex w-full justify-center lg:justify-start">
                <Image
                  src="/sharedservices.png"
                  alt="Shared Services"
                  width={640}
                  height={480}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={IMAGE_FRAME_CLASS}
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-orange-500" />
                <p className="text-orange-500 text-xs font-semibold uppercase tracking-[0.2em]">
                  Community Living
                </p>
              </div>
              <h2 className="text-slate-800 text-3xl sm:text-4xl font-bold mb-6 leading-tight">
                Shared Services
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg text-justify">
                CHP Himalayan Enclave offers <Highlight>professionally managed shared services</Highlight>, allowing residents to enjoy premium facilities without the burden of individual maintenance. From housekeeping and security to landscaping and common infrastructure, everything is managed by the community.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-1 pl-5 text-sm leading-6 text-slate-600 sm:grid-cols-2 sm:list-disc">
                <li>Camp fire facility</li>
                <li>Common Fencing wall</li>
                <li>24X7 Electricity &amp; water</li>
                <li>Security service</li>
                <li>CCTV camera</li>
                <li>Solar lights</li>
                <li>Watchman service</li>
                <li>Gardener service</li>
                <li>Common kitchen</li>
                <li>Open area/garden</li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Nearby Temples & Spiritual Destinations */}
      <section id="temples" className="py-8 sm:py-10 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-orange-500" />
                <p className="text-orange-500 text-xs font-semibold uppercase tracking-[0.2em]">
                  Spirituality
                </p>
              </div>
              <h2 className="text-slate-800 text-3xl sm:text-4xl font-bold mb-6 leading-tight">
                Nearby Temples &amp; Spiritual Destinations
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg text-justify">
                CHP Himalayan Enclave is surrounded by some of Uttarakhand&apos;s most revered temples and spiritual destinations, including <Highlight>Adi Kailash, Patal Bhuvaneshwar, Bal Jageshwar, Chandika Ghat, and Narayan Ashram</Highlight>. Experience a perfect blend of peaceful living and year-round spiritual journeys.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-1 pl-5 text-sm leading-6 text-slate-600 sm:grid-cols-2 sm:list-disc">
                <li>Nanda devi</li>
                <li>Adi-Kailash</li>
                <li>Narayan ashram</li>
                <li>Dol Ashram</li>
                <li>Paataal Bhuvneshwar</li>
                <li>Bal Jageshwar</li>
                <li>Chandika Ghat</li>
                <li>Dhwaj</li>
                <li>Mayawati Ashram</li>
                <li>Haat Kalika</li>
              </ul>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex w-full justify-center lg:justify-start">
                <Image
                  src="/temples.png"
                  alt="Nearby Temples & Spiritual Destinations"
                  width={640}
                  height={480}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={IMAGE_FRAME_CLASS}
                />
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      <section id="homestay-services" className="scroll-mt-20 bg-stone-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800">Homestay Services</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            Explore our cottages and enquire about availability for your stay.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link href="/accommodation" className={BUTTON_CLASS}>Explore homestay options</Link>
            <Link href="/bookings/cottage" className="inline-flex items-center gap-2 font-semibold text-green-900 underline underline-offset-4">
              <CalendarCheck className="h-4 w-4" /> Homestay Booking
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseCHP />
      <div id="chp-bylaws" className="flex scroll-mt-20 justify-center bg-white px-4 pb-6">
        <BylawsButton />
      </div>
      <div className="py-6 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

    </>
  );
}