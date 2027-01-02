import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, FileText, Building2, Mountain, HeartPulse, GraduationCap, Leaf, Sparkles, Video, MapPin, Factory, Network, Megaphone, Users, Handshake, BriefcaseBusiness, TrendingUp, WalletCards, CheckCircle2, type LucideIcon } from "lucide-react";
import { CollectionTabs } from "@/components/navigation/CollectionTabs";
import { governance, groupOwnershipSteps, managedServices } from "@/data/groupOwnership";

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

function PanelHeading({ number, title, tagline, intro }: {
  number: string;
  title: string;
  tagline?: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <span aria-hidden="true" className="inline-flex rounded-full border border-emerald-900/15 bg-emerald-900/5 px-4 py-1.5 font-semibold tracking-widest text-emerald-950">{number}.</span>
      <h2 className="mt-4 text-balance font-serif text-3xl leading-tight text-emerald-950 sm:text-4xl">{title}</h2>
      {tagline && <p className="mt-4 text-balance text-lg font-medium text-emerald-900">{tagline}</p>}
      {intro && <p className="mt-5 text-pretty leading-8 text-stone-600">{intro}</p>}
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

// Source: the supplied ten-page CHP Plot Investment plan PDF, including its image-only investment table.
const investmentPlan = {
  "projects": [
    "Friends Only Enclave",
    "Floral Paradise",
    "Fruit Orchard",
    "Vineyard Commune",
    "Herbal World",
    "Bonsai World",
    "NRI Commune",
    "C1 Officers Enclave"
  ],
  "groups": [
    {
      "heading": "01 | Investment & Cash Repayment",
      "rows": [
        [
          "Initial investment",
          "₹5,00,000",
          "₹10,00,000",
          "₹15,00,000",
          "₹20,00,000"
        ],
        [
          "Cash repayment (50%)",
          "₹2,50,000",
          "₹5,00,000",
          "₹7,50,000",
          "₹10,00,000"
        ],
        [
          "Repayment tenure",
          "2 years",
          "2.5 years",
          "3.5 years",
          "4 years"
        ],
        [
          "Net investment after cash repayment",
          "₹2,50,000",
          "₹5,00,000",
          "₹7,50,000",
          "₹10,00,000"
        ]
      ]
    },
    {
      "heading": "02 | Land Allocation & Benefits",
      "rows": [
        [
          "Total plot area under 50% sharing",
          "2,500 sqft",
          "5,500 sqft",
          "8,500 sqft",
          "11,500 sqft"
        ],
        [
          "Effective 50% land share",
          "1,250 sqft",
          "2,750 sqft",
          "4,250 sqft",
          "5,750 sqft"
        ],
        [
          "Current land rate per sqft",
          "₹599",
          "₹599",
          "₹599",
          "₹599"
        ],
        [
          "Value of 50% plot share",
          "₹7,48,750",
          "₹16,47,250",
          "₹25,45,750",
          "₹34,44,250"
        ],
        [
          "Effective discount on current land rate",
          "66.61%",
          "69.65%",
          "70.54%",
          "70.97%"
        ]
      ]
    },
    {
      "heading": "03 | Projected Financial Returns",
      "rows": [
        [
          "Total projected investment value",
          "₹9,98,750",
          "₹21,47,250",
          "₹32,95,750",
          "₹44,44,250"
        ],
        [
          "Potential net gain",
          "₹4,98,750",
          "₹11,47,250",
          "₹17,95,750",
          "₹24,44,250"
        ],
        [
          "Total value as % of investment",
          "199.75%",
          "214.73%",
          "219.72%",
          "222.21%"
        ],
        [
          "Investment value multiplier",
          "2.00x",
          "2.15x",
          "2.20x",
          "2.22x"
        ],
        [
          "Net ROI",
          "99.75%",
          "114.73%",
          "119.72%",
          "122.21%"
        ]
      ]
    }
  ],
  "summaries": [
    [
      "IP1",
      "₹5,00,000",
      "99.75%",
      "2 years"
    ],
    [
      "IP2",
      "₹10,00,000",
      "114.73%",
      "2.5 years"
    ],
    [
      "IP3",
      "₹15,00,000",
      "119.72%",
      "3.5 years"
    ],
    [
      "IP4",
      "₹20,00,000",
      "122.21%",
      "4 years"
    ]
  ],
  "support": [
    {
      "heading": "Hospitality & Dining",
      "items": [
        "CHP Food Court",
        "Cliff-edge restaurant",
        "Destination Wedding"
      ]
    },
    {
      "heading": "Wellness & Discovery",
      "items": [
        "Yoga Studio",
        "Cosmic Viewpoint",
        "Pyramid Villa"
      ]
    },
    {
      "heading": "Adventure, fun & sports",
      "items": [
        "CHP Holiday camp",
        "Himalayan adventure Club",
        "Gravity slide",
        "CHP Sports Centre"
      ]
    },
    {
      "heading": "Learning & creativity",
      "items": [
        "Creative Mind Studio",
        "STEM Lab",
        "Himalayan Film Studio",
        "Himalayan Boarding School"
      ]
    }
  ],
  "advantages": [
    "Himalayan Location Advantage.",
    "A serene atmosphere fostering spiritual growth and holistic wellness.",
    "Strategically located with good accessibility and mobile network connectivity.",
    "Part of CHP Integrated Ecosystem",
    "Rapidly Increasing Urban demand for CHP kind of environment and services.",
    "A First-of-Its-Kind Approach to Himalayan Dream Space Ownership.",
    "Community trust and local government authority support."
  ],
  "market": [
    "Students, Educational Institutions, Corporate & Professional Groups",
    "Families & Urban Dwellers for vacation",
    "Summer Camp guests and Homestay guests.",
    "Pilgrims & Cultural Travelers",
    "Wellness Seekers & Retreat Planners",
    "Domestic & International Tourists and Adventure seekers",
    "Event & Destination celebration Planners"
  ],
  "revenue": [
    "Entry tickets for different commercial facilities",
    "Food & Beverage",
    "Partnered programs for group bookings.",
    "Adventure Sports, Outdoor Activities & Indoor sports activities",
    "Remote Work, corporate workshops/executive meetings",
    "Events, Celebrations & Experiences",
    "Off-Season Programs: Homestay rental, wellness & Spiritual Programs.",
    "Collaborations with educational institutes, adventure brands, corporates, business houses & medical tourism companies.",
    "Guided Tours Services"
  ],
  "links": [
    [
      "Playbook",
      "https://drive.google.com/file/d/1xOK1JQYgwUI19v_ZkSuHWnVIey3vyHpS/view?usp=sharing"
    ],
    [
      "Image Gallery",
      "https://www.thehimalayancamp.com/gallery"
    ],
    [
      "Location 1",
      "https://youtu.be/DoQSougDiA0?si=xvu8lhd81zmnJwz0"
    ],
    [
      "Location 2",
      "https://youtu.be/vZqZk08-Kbc?si=gKOlsSaj5_wNo13K"
    ],
    [
      "Location 3",
      "https://youtu.be/GyUcgB0GF1M?si=8HSXUcIP6L2NUrqY"
    ],
    [
      "Location 4",
      "https://youtu.be/RFgnRZ-6ih8?si=H1TtSWw5N5YmqAGm"
    ],
    [
      "Location 5",
      "https://youtu.be/ZOQavlcFBq8?si=R8C_J8EgJJYx6Rtr"
    ]
  ],
  "enclave": [
    [
      "Community living",
      "Common gardens, campfire areas, kitchen and community infrastructure."
    ],
    [
      "Managed services",
      "Security, landscaping, housekeeping and advertised utility support."
    ],
    [
      "Homestay & Rental Opportunity",
      "CHP can run homestay and rental services in profit sharing model."
    ]
  ]
} as const;

function PlotInvestmentPlan() {
  return (
    <section className={panelClass}>
      <PanelHeading number="03" title="CHP Himalayan Paradise Plot Investment Plans" />
      <section className="mt-10">
        <ListCard heading="Applicable Projects" description="CHP Dream Spaces, themed communities Built Around Shared Passions, Interests & Lifestyles. Projects covered in this investment plan" items={investmentPlan.projects} />
      </section>
      <section className="mt-12">
        <h3 className="font-serif text-3xl text-emerald-950 sm:text-4xl">Investment Plans</h3>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {investmentPlan.summaries.map(([id, amount, roi, term]) => (
            <article key={id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
              <span className="text-xs font-semibold tracking-widest text-[#a3572b]">{id}</span>
              <p className="mt-2 text-xl font-semibold text-emerald-950 sm:text-2xl">{amount}</p>
              <p className="mt-3 text-xs font-medium text-stone-600">Projected ROI | tenure</p>
              <p className="mt-1 text-sm text-stone-800">{roi} | {term}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm" tabIndex={0} role="region" aria-label="Investment plans comparison">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead className="bg-emerald-950 text-white">
              <tr>
                <th scope="col" className="p-4 font-semibold">Investment details</th>
                {investmentPlan.summaries.map(([id]) => <th key={id} scope="col" className="p-4 text-right font-semibold">{id}</th>)}
              </tr>
            </thead>
            {investmentPlan.groups.map(({ heading, rows }) => (
              <tbody key={heading}>
                <tr className="bg-emerald-900/8"><th colSpan={5} scope="colgroup" className="p-4 font-semibold text-emerald-950">{heading}</th></tr>
                {rows.map(([label, ...values], index) => (
                  <tr key={label} className={index % 2 ? "bg-stone-50" : "bg-white"}>
                    <th scope="row" className="border-t border-stone-100 p-3 font-medium text-stone-700">{label}</th>
                    {values.map((value, i) => <td key={i} className="whitespace-nowrap border-t border-stone-100 p-3 text-right tabular-nums text-stone-800">{value}</td>)}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>
      <section className="mt-14 sm:mt-20">
        <div className="mx-auto max-w-4xl text-center">
          <span aria-hidden="true" className="mx-auto block h-px w-12 bg-[#bd6834]" />
          <h3 className="mt-4 font-serif text-3xl leading-tight text-emerald-950 sm:text-4xl">Supporting Projects</h3>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-stone-600">These integrated CHP business facilities can contribute directly to the financial returns of participating Dream Space projects.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {investmentPlan.support.map(({ heading, items }, index) => {
            const Icon = [Building2, HeartPulse, Mountain, GraduationCap][index] ?? Building2;
            return (
              <article key={heading} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-4">
                  <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#eef5ef] text-emerald-900 ring-1 ring-emerald-900/10"><Icon size={24} strokeWidth={1.6} /></div>
                  <h4 className="font-serif text-2xl leading-snug text-emerald-950">{heading}</h4>
                </div>
                <ul className="mt-6 space-y-3">
                  {items.map((item) => <li key={item} className="flex items-start gap-3 leading-relaxed text-stone-700"><CheckCircle2 size={18} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-800" />{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center leading-8 text-stone-600">CHP offers business partnership models for these commercial facilities. Connect us to explore the opportunities</p>
      </section>
      <PartnershipGrid heading="Strategical Advantage" items={investmentPlan.advantages} icons={[MapPin, HeartPulse, Network, Building2, TrendingUp, Sparkles, Handshake]} />
      <PartnershipGrid heading="Target Market Opportunity" description="Multiple Growth Drivers. One Scalable Investment Ecosystem." items={investmentPlan.market} icons={[GraduationCap, Users, Mountain, MapPin, HeartPulse, Mountain, Sparkles]} />
      <PartnershipGrid heading="Business Model - Revenue Streams" description="Our revenue streams include a holistic mix of hospitality, experiences, and partnerships." items={investmentPlan.revenue} icons={[WalletCards, Building2, Users, Mountain, BriefcaseBusiness, Sparkles, HeartPulse, Handshake, MapPin]} />
      <section className="mt-12 rounded-2xl bg-emerald-950 px-6 py-9 text-center text-white sm:px-10">
        <h3 className="font-serif text-2xl sm:text-3xl">Begin Your Himalayan Journey with CHP</h3>
        <p className="mt-5 font-semibold">Ram Datt Bhatt, <a className="underline underline-offset-4" href="tel:+919949994989">+91 9949 9949 89</a></p>
        <p className="mt-2"><a className="underline underline-offset-4" href="mailto:Himalayan.pradise@gmail.com">Himalayan.pradise@gmail.com</a></p>
        <p className="mt-3 text-white/90">Founder &amp; Managing Director</p>
        <p className="text-white/90">CHP LLP &amp; Comet Foundation</p>
      </section>
      <section className="mt-12">
        <h3 className="font-serif text-3xl text-emerald-950">CHP Resources &amp; Location Views</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {investmentPlan.links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-emerald-900/15 bg-white px-5 py-4 font-semibold text-emerald-950 shadow-sm hover:bg-emerald-50">{label} <span aria-hidden="true" className="float-right">↗</span></a>
          ))}
        </div>
      </section>
      <section className="mt-12 grid items-start gap-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2 sm:p-8">
        <a href="/images/chp-enclave-layout.jpg" target="_blank" rel="noopener noreferrer" className="mx-auto block max-w-sm">
          <Image src="/images/chp-enclave-layout.jpg" alt="CHP Enclave Layout" width={993} height={1583} sizes="(max-width: 768px) 80vw, 384px" className="h-auto w-full rounded-xl" />
        </a>
        <div className="py-3">
          <p className="text-xs font-semibold tracking-[.18em] text-[#a3572b]">CHP ENCLAVE</p>
          <h3 className="mt-2 font-serif text-3xl text-emerald-950">Your second home above clouds</h3>
          <p className="mt-4 leading-7 text-stone-600">A planned mountain community with cottage ownership, leisure and shared services.</p>
          <div className="mt-6 space-y-6">
            {investmentPlan.enclave.map(([heading, description]) => (
              <div key={heading}><h4 className="font-semibold text-emerald-950">{heading}</h4><p className="mt-2 leading-7 text-stone-600">{description}</p></div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

function PartnershipGrid({ heading, items, icons, description }: { heading: string; items: readonly string[]; icons: readonly LucideIcon[]; description?: string }) {
  return (
    <section className="mt-12 first:mt-0 sm:mt-16">
      <div className="mx-auto max-w-4xl text-center">
        <span aria-hidden="true" className="mx-auto block h-px w-12 bg-[#bd6834]" />
        <h3 className="mt-4 font-serif text-3xl leading-tight text-emerald-950 sm:text-4xl">{heading}</h3>
        {description && <p className="mt-4 leading-8 text-stone-600">{description}</p>}
      </div>
      <ul className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => {
          const Icon = icons[idx % icons.length] ?? CheckCircle2;
          return (
            <li key={item} className="group flex min-h-[125px] items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-900/25 hover:shadow-md sm:p-6">
              <div aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#eef5ef] text-emerald-900 ring-1 ring-emerald-900/10">
                <Icon size={23} strokeWidth={1.6} />
              </div>
              <p className="pt-1 font-medium leading-relaxed text-stone-800">{item}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function GroupOwnershipPlan() {
  return (
    <section className={panelClass}>
      <PanelHeading
        number="04"
        title="Group Ownership Model"
        intro="Friends, families or colleagues can own a Himalayan cottage together. The group shares the cost of the land and construction, agrees on a holiday schedule and leaves day-to-day management to CHP."
      />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="font-serif text-2xl leading-tight text-emerald-950 sm:text-3xl">How group ownership works</h3>
          <ol className="mt-7">
            {groupOwnershipSteps.map(({ title, desc }, index) => (
              <li key={title} className="relative flex gap-4 pb-6 last:pb-0 before:absolute before:inset-y-0 before:left-4 before:w-px before:bg-emerald-900/15 last:before:hidden">
                <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full bg-emerald-950 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <h4 className="pt-1 font-semibold text-emerald-950">{title}</h4>
                  <p className="mt-1 leading-relaxed text-stone-600">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <div className="space-y-6">
          <ListCard heading="What CHP manages" items={managedServices} />
          <ListCard heading="Group governance" items={governance} />
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-center text-sm font-semibold">
        <Link href="/group-ownership-model" className="rounded-full border border-emerald-900/30 px-6 py-3 text-emerald-950 hover:bg-emerald-50">
          View the full ownership model
        </Link>
        <Link href="/contact" className="rounded-full bg-emerald-950 px-6 py-3 text-white hover:bg-emerald-800">
          Enquire about group ownership
        </Link>
      </div>
    </section>
  );
}

const tabs = [
  {
    id: "partners", label: "CHP Business Partnership",
    content: (
      <section className={panelClass}>
        <PanelHeading number="01" title="CHP Business Partnership" intro={copy.part.intro} />
        <PartnershipGrid heading="Business Areas" items={copy.part.areas} icons={[Building2, Building2, Mountain, HeartPulse, GraduationCap, Leaf, Sparkles, Video]} />
        <PartnershipGrid heading="What CHP Brings to the Partnership" items={copy.part.brings} icons={[MapPin, Factory, Network, Megaphone, Users, Handshake]} />
        <PartnershipGrid heading="Key advantages to CHP business partners" items={copy.part.advantages} description={copy.part.advantagesIntro} icons={[MapPin, Network, Building2, Users, Megaphone, Handshake, BriefcaseBusiness, TrendingUp, CheckCircle2]} />
        <Closing heading={copy.part.closing} cta={copy.part.cta} />
      </section>
    ),
  },
  {
    id: "growth", label: "CHP Growth Partnership",
    content: (
      <section className={panelClass}>
        <PanelHeading number="02" title="CHP Growth Partnership" tagline={copy.growth.tagline} intro={copy.growth.intro} />
        <PartnershipGrid heading="How You Can Contribute" items={copy.growth.contribute} icons={[Megaphone, Users, Handshake, Building2, Mountain, Sparkles, TrendingUp]} />
        <PartnershipGrid heading="Growth Partner Benefits" items={copy.growth.benefits} icons={[Megaphone, WalletCards, TrendingUp, CheckCircle2, Mountain, Sparkles, Handshake]} />
        <p className="mx-auto mt-8 max-w-3xl text-center leading-7 text-stone-600">{copy.growth.terms}</p>
        <Closing heading={copy.growth.closing} cta={copy.growth.cta} />
        <a
          id="growth-mou"
          href="https://drive.google.com/file/d/1FIS_V-HlNn2FcHtkdaa66xZ74B1HC5cD/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="group mx-auto mt-6 flex max-w-xl scroll-mt-[clamp(13rem,50vh,28rem)]! items-center gap-4 rounded-2xl border border-emerald-900/15 bg-white p-5 text-emerald-950 shadow-sm hover:bg-emerald-50 sm:px-7"
        >
          <FileText className="size-6 shrink-0" aria-hidden="true" />
          <span>
            <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">MOU – CHP Growth Partnership</span>
            <span className="mt-1 block text-sm text-stone-600">Memorandum of Understanding · PDF · Opens in a new tab</span>
          </span>
          <ArrowUpRight className="ml-auto size-5 shrink-0" aria-hidden="true" />
        </a>
      </section>
    ),
  },
  {
    id: "plot", label: "CHP Plot-Based Investment",
    content: <PlotInvestmentPlan />,
  },
  {
    id: "group-ownership", label: "Group Ownership Model",
    content: <GroupOwnershipPlan />,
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
          <p className="mt-9 text-xs font-bold tracking-[0.19em] text-[#a3572b]">FOUR WAYS TO PARTNER WITH CHP</p>
        </div>
      </section>
      <CollectionTabs title={title} tabs={tabs} />
    </main>
  );
}
