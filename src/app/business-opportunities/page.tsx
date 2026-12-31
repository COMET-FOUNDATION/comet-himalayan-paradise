import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { CollectionTabs } from "@/components/navigation/CollectionTabs";

const title = "CHP Business Opportunities";
export const metadata: Metadata = {
  title,
  description: "Partner. Invest. Grow. Build Your Himalayan Future.",
  alternates: { canonical: "https://www.thehimalayancamp.com/business-opportunities" },
};

// Source: CHP Business Opportunities.pdf, supplied by Sam on 31 December 2026.
const copy = {
  "intro": {
    "tagline": "Partner. Invest. Grow. Build Your Himalayan Future.",
    "sub": "One Ecosystem. Multiple Opportunities. Shared Growth.",
    "body": "CHP offers a platform where individuals, entrepreneurs, professionals, organizations and investors can participate in different business areas. CHP business opportunities are spread across a network of themed projects like hospitality, tourism, adventure, wellness, education, agriculture, lifestyle, entertainment and entrepreneurship. Whether you want own a dream house in Himalayas, establish your own business, expand your professional network, promote Himalayan opportunities or invest in land, there are multiple ways to become part of the CHP journey.",
    "closing": "Discover your opportunity. Become part of the ecosystem. Grow with CHP."
  },
  "part": {
    "intro": "CHP Business Partnership provides an opportunity to collaborate with CHP in developing and operating distinctive businesses, facilities and experiences within its integrated Himalayan ecosystem. From hospitality and tourism to wellness, adventure, education, agriculture, creative ventures and destination experiences, partners can explore business opportunities supported by CHP's location, infrastructure, ecosystem integration and promotional network.",
    "areas": [
      "Developing and operating themed dream spaces.",
      "Hospitality, cottage and accommodation ventures.",
      "Adventure, tourism and recreational businesses.",
      "Wellness, yoga and meditation centers.",
      "Education, learning and innovation facilities.",
      "Agriculture, organic products and rural enterprises.",
      "Events, celebrations and destination experiences.",
      "Creative, media and entertainment ventures."
    ],
    "brings": [
      "Location and land opportunities.",
      "Infrastructure and shared facilities.",
      "Integration with the larger CHP ecosystem.",
      "Marketing and promotional support.",
      "Local coordination and community connections.",
      "Operational and maintenance support, wherever applicable."
    ],
    "advantagesIntro": "Business partners don't have to build and promote an isolated business. They become part of an integrated Himalayan destination where multiple businesses, facilities, experiences and customer segments can generate shared opportunities. Below are the major advantages",
    "advantages": [
      "Strategic Himalayan Location",
      "Access to an Integrated Business Ecosystem",
      "Shared Infrastructure & Facilities",
      "Shared Customer Base & Referral Network",
      "Marketing & Promotional Support",
      "Local Coordination & Community Connect",
      "Access to Diverse Customer Segments",
      "Year-Round Business Opportunities",
      "Professional Operations & Maintenance Support"
    ],
    "closing": "Build Your Business in the Himalayas.",
    "cta": "Become a CHP Business Partner. Contact CHP for more details."
  },
  "growth": {
    "tagline": "Your Network. Your Connections. Our Collective Growth.",
    "intro": "You don't necessarily need to establish or operate a business to become part of the CHP ecosystem. If you have professional networks, marketing expertise, business relationships, social connections or the ability to introduce new customers and investors, you can participate as a CHP Growth Partner. The Growth Partnership Program is a structured, performance-based association designed to expand CHP's reach through promotion, referrals, networking and strategic collaborations.",
    "contribute": [
      "Promote CHP through digital platforms and social media.",
      "Generate prospective customer and investor leads.",
      "Introduce potential cottage owners and business partners.",
      "Tie up with corporates, institutions and organizations.",
      "Connect CHP with travel agencies and tourism professionals.",
      "Promote CHP's projects, facilities and experiences.",
      "Identify new business and collaboration opportunities."
    ],
    "benefits": [
      "Marketing material, business information and coordination support.",
      "Agreed referral benefits for successful registrations.",
      "Performance-linked commercial opportunities.",
      "Eligible partner discounts under the applicable framework.",
      "Complimentary stay, subject to applicable conditions and availability.",
      "Privileged access to selected CHP amenities and experiences.",
      "Long-term association with an expanding Himalayan ecosystem."
    ],
    "terms": "The partnership operates through mutually agreed targets, responsibilities and commercial terms.",
    "closing": "Turn Your Network into a Himalayan Opportunity.",
    "cta": "Become a CHP Growth Partner. Contact CHP for more details."
  },
  "plot": {
    "tagline": "Invest in Himalayan Land. Explore Long-Term Possibilities.",
    "intro": "Own a piece of the Himalayas while becoming part of the growing CHP ecosystem. CHP offers structured plot-based investment plans for individuals and families interested in acquiring land within its Himalayan developments. These investment opportunities are designed around land ownership, potential long-term value appreciation and the possibility of developing a personalized Himalayan dream home or cottage.",
    "highlights": [
      "Investment Options from ₹5 Lakh onward.",
      "50% Cash Repayment.",
      "Land-Linked Ownership Benefits.",
      "Up to 70% Effective Land Discount",
      "Attractive Land-Value Advantage.",
      "Attractive Investment Value.",
      "Attractive Potential Net Gains",
      "Potential Net Returns of Nearly 100%–122% on Investment",
      "Potential Investment Value of 2.00x–2.22x of the Initial Investment",
      "Structured Cash Repayment Tenure, scheduled over approximately 2–4 years."
    ],
    "closing": "Invest in the Himalayas. Get More Than Land Ownership."
  }
} as const;

function ListCard({ heading, items, description }: { heading: string; items: readonly string[]; description?: string }) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="font-serif text-2xl leading-tight text-emerald-950 sm:text-3xl">{heading}</h3>
      {description && <p className="mt-4 leading-7 text-stone-600">{description}</p>}
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 leading-relaxed text-stone-700">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#bd6834]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PanelHeading({ number, title: heading, tagline, intro }: { number: string; title: string; tagline?: string; intro: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <span aria-hidden="true" className="inline-flex rounded-full border border-emerald-900/15 bg-emerald-900/5 px-4 py-1.5 font-semibold tracking-widest text-emerald-950">{number}.</span>
      <h2 className="mt-4 font-serif text-3xl leading-tight text-emerald-950 sm:text-4xl">{heading}</h2>
      {tagline && <p className="mt-4 text-lg font-medium text-[#a3572b]">{tagline}</p>}
      <p className="mt-5 text-base leading-8 text-stone-600">{intro}</p>
    </div>
  );
}

function Closing({ heading, cta }: { heading: string; cta?: string }) {
  return (
    <div className="mt-10 rounded-2xl bg-emerald-950 px-6 py-9 text-center text-white sm:mt-12 sm:px-10">
      <p className="font-serif text-2xl sm:text-3xl">{heading}</p>
      {cta && <Link href="/contact" className="mt-5 inline-block rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-emerald-950">{cta}</Link>}
    </div>
  );
}

const panelClass = "mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16";
const tabs = [
  {
    id: "partners", label: "CHP Business Partnership",
    content: <section className={panelClass}>
      <PanelHeading number="01" title="CHP Business Partnership" intro={copy.part.intro} />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <ListCard heading="Business Areas" items={copy.part.areas} />
        <ListCard heading="What CHP Brings to the Partnership" items={copy.part.brings} />
        <div className="lg:col-span-2"><ListCard heading="Key advantages to CHP business partners" items={copy.part.advantages} description={copy.part.advantagesIntro} /></div>
      </div>
      <Closing heading={copy.part.closing} cta={copy.part.cta} />
    </section>,
  },
  {
    id: "growth", label: "CHP Growth Partnership",
    content: <section className={panelClass}>
      <PanelHeading number="02" title="CHP Growth Partnership" tagline={copy.growth.tagline} intro={copy.growth.intro} />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <ListCard heading="How You Can Contribute" items={copy.growth.contribute} />
        <ListCard heading="Growth Partner Benefits" items={copy.growth.benefits} />
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center leading-7 text-stone-600">{copy.growth.terms}</p>
      <Closing heading={copy.growth.closing} cta={copy.growth.cta} />
    </section>,
  },
  {
    id: "plot", label: "CHP Plot-Based Investment",
    content: <section className={panelClass}>
      <PanelHeading number="03" title="CHP Plot-Based Investment" tagline={copy.plot.tagline} intro={copy.plot.intro} />
      <div className="mx-auto mt-10 max-w-4xl"><ListCard heading="Key Highlights" items={copy.plot.highlights} /></div>
      <Closing heading={copy.plot.closing} />
    </section>,
  },
];

export default async function BusinessOpportunitiesPage() {
  await connection();
  return (
    <main className="bg-stone-50 pt-16">
      <header className="relative isolate flex min-h-64 items-center justify-center overflow-hidden bg-emerald-950 px-5 py-14 text-center text-white sm:min-h-80">
        <Image src="/images/home/hp.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_46%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#102d25]/90 via-[#102d25]/65 to-[#102d25]/45" />
        <div className="max-w-5xl">
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.08] drop-shadow-md">{title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-white/95 sm:text-xl">{copy.intro.tagline}</p>
        </div>
      </header>
      <section className="bg-white px-5 py-12 text-center sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl text-emerald-950 sm:text-4xl">{copy.intro.sub}</h2>
          <p className="mt-5 leading-8 text-stone-600">{copy.intro.body}</p>
          <p className="mt-6 font-semibold text-emerald-950">{copy.intro.closing}</p>
          <p className="mt-9 text-xs font-bold tracking-[0.19em] text-[#a3572b]">THREE WAYS TO PARTNER WITH CHP</p>
        </div>
      </section>
      <CollectionTabs title={title} tabs={tabs} />
    </main>
  );
}
