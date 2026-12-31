import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CollectionPage } from "@/components/navigation/CollectionPage";
import { BusinessPartners } from "./BusinessPartners";
import { GrowthPartnership } from "./GrowthPartnership";
import { PlotInvestment } from "./PlotInvestment";

const title = "CHP Business Opportunities";

export const metadata: Metadata = {
  title,
  description: "Explore CHP business partnerships, growth partnerships and plot investment in the Himalayas.",
  alternates: { canonical: "https://www.thehimalayancamp.com/business-opportunities" },
};

const opportunities = [
  {
    id: "partners",
    anchor: "hero",
    label: "CHP Business Partners",
    overview: "Entrepreneurs and organisations can work with CHP to develop and run a business in the Himalayas, from a guest house or restaurant to a wellness retreat.",
    primary: { href: "#opportunities", text: "Explore Opportunities" },
    secondary: { href: "/contact", text: "Start a Partnership Conversation" },
    details: <BusinessPartners />,
  },
  {
    id: "growth",
    anchor: "growth-partner-hero",
    label: "CHP Growth Partnership",
    overview: "Introduce prospective customers and business partners to CHP through referrals, professional networks and local outreach.",
    primary: { href: "#apply-partner", text: "Become a Growth Partner" },
    secondary: { href: "#program", text: "Explore the partnership" },
    details: <GrowthPartnership />,
  },
  {
    id: "plot",
    anchor: "plot-investment",
    label: "Plot Investment",
    overview: "Explore plot options for a cottage in a CHP community. For shared ownership, see how a group can divide the cost of land and construction.",
    primary: { href: "#inquiry", text: "Enquire about a plot" },
    secondary: { href: "/group-ownership-model", text: "Group Ownership Model" },
    details: <PlotInvestment />,
  },
];

export default function BusinessOpportunitiesPage() {
  return (
    <CollectionPage
      title={title}
      tabs={opportunities.map(({ id, anchor, label, overview, primary, secondary, details }) => ({
        id,
        label,
        content: (
          <>
            <section id={anchor} className="bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
              <h2 className="font-serif text-3xl text-emerald-950 sm:text-4xl">{label}</h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">{overview}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={primary.href} className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                  {primary.text} <ArrowRight size={16} aria-hidden />
                </a>
                <Link href={secondary.href} className="rounded-full border border-emerald-900/30 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50">
                  {secondary.text}
                </Link>
              </div>
            </section>
            {details}
          </>
        ),
      }))}
    />
  );
}
