"use client";

import { useEnquiry } from "@/lib/useEnquiry";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Building2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  PieChart,
  Target,
  Award,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────────
   Page-level settings
   ──────────────────────────────────────────────────────────────── */

// Colour combos for the small feature boxes (each box in a group gets a different one).
const TILE_COLORS = [
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
  { box: "bg-white border-stone-200 text-slate-800", icon: "text-green-700" },
];

// Shared section-heading style (single line, reduced size).
const SECTION_TITLE_BASE =
  "text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-4";

function Key({ children }: { children: ReactNode }) {
  return <strong className="font-bold text-black">{children}</strong>;
}

/* ────────────────────────────────────────────────────────────────
   Content
   ──────────────────────────────────────────────────────────────── */

interface InvestmentMode {
  title: string;
  description: ReactNode;
  bullets?: ReactNode[];
}

const investmentModes: InvestmentMode[] = [
  {
    title: "Plot-Based Investment",
    description: (
      <>
        CHP offers a range of investment plans <Key>starting from ₹10 lakh</Key>, with attractive{" "}
        <Key>plot discounts of 30% to 75%</Key>. Higher investments unlock greater discounts, along
        with privileged access to select CHP experiences.
      </>
    ),
  },
  {
    title: "Facility-Based Investment",
    description: "Invest in a CHP co-owned facility and enjoy multiple benefits:",
    bullets: [
      "30% discount on space",
      <>
        <Key>1 plot as a gift</Key> for a personal cottage within the CHP community
      </>,
      "Privileged access to all CHP amenities",
      <>
        <Key>100% profit share</Key> until the total invested amount is recovered
      </>,
      "80% profit share thereafter",
    ],
  },
];

/* ────────────────────────────────────────────────────────────────
   Page
   ──────────────────────────────────────────────────────────────── */

export function PlotInvestment() {
  const { submit, loading, error } = useEnquiry("business-investment");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    investmentType: "Plot-Based Investment",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await submit(formData)) setFormSubmitted(true);
  };

  return (
    <div className="bg-stone-50 text-slate-800">
      <section className="border-y border-stone-200 bg-stone-50 py-10">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-5">
            {investmentModes.map((mode, index) => {
              const details = (
                <>
                  <p className="mt-3 leading-7 text-slate-600">{mode.description}</p>
                  {mode.bullets && (
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                      {mode.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                    </ul>
                  )}
                </>
              );
              return index === 0 ? (
                <article key={mode.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                  <h3 className="text-xl font-bold text-emerald-950">{mode.title}</h3>
                  {details}
                  <Link href="/chp-enclave#layout-plan" className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-900 underline underline-offset-4">
                    See the CHP Enclave layout plan <ArrowRight size={16} aria-hidden />
                  </Link>
                </article>
              ) : (
                <details key={mode.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                  <summary className="cursor-pointer font-semibold text-emerald-950">{mode.title}</summary>
                  {details}
                </details>
              );
            })}
          </div>
          <Image
            src="/investment.png" alt="Investment opportunities in CHP" width={1254} height={1254}
            className="mx-auto h-auto w-full max-w-sm rounded-2xl"
          />
        </div>
      </section>
      <details className="bg-white">
        <summary className="mx-auto max-w-6xl cursor-pointer px-5 py-6 font-semibold text-emerald-950 sm:px-8">
          More about CHP’s market, facilities and revenue streams
        </summary>
      {/* ── 2. Strategic Advantages Section (light amber shade) ── */}
      <section className="py-10 lg:py-12 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge – violet combo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-green-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Competitive Edge</span>
            </div>

            <h2 className={SECTION_TITLE_BASE}>
              Strategic{" "}
              <span className="text-green-800">
                Advantages
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light mb-6 text-justify">
              CHP combines the pristine beauty of the Himalayas with a{" "}
              <Key>thoughtfully planned, integrated ecosystem</Key> for tourism, wellness, business,
              and community living. Backed by strong market demand, strategic connectivity, and local
              community support, it offers a distinctive opportunity for sustainable growth and{" "}
              <Key>long-term value</Key>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Pristine Himalayan Location",
                "Strong Market Demand",
                "Strategic Connectivity",
                "Local Community Support",
                "Thoughtfully Planned Ecosystem",
                "Sustainable Long-Term Growth",
              ].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2.5 text-sm font-medium p-3 rounded-xl border ${TILE_COLORS[i % TILE_COLORS.length].box}`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${TILE_COLORS[i % TILE_COLORS.length].icon}`} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. Target Market Opportunities Section (light emerald shade) ── */}
      <section className="py-10 lg:py-12 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge – rose combo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-green-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Target className="w-3.5 h-3.5" />
              <span>Market Growth</span>
            </div>

            <h2 className={SECTION_TITLE_BASE}>
              Target Market{" "}
              <span className="text-green-800">
                Opportunities
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light mb-6 text-justify">
              CHP caters to a wide range of customer segments, including students, families,
              corporates, pilgrims, wellness seekers, tourists, and event planners. Its integrated
              Himalayan ecosystem creates <Key>year-round opportunities</Key> across education,
              tourism, hospitality, wellness, adventure, and destination celebrations.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                "Students & Youth",
                "Families & Couples",
                "Corporates & Offsites",
                "Pilgrims & Devotees",
                "Wellness Seekers",
                "Event Planners",
              ].map((segment, i) => (
                <div
                  key={segment}
                  className={`p-3.5 rounded-xl border text-center text-xs font-semibold ${TILE_COLORS[i % TILE_COLORS.length].box}`}
                >
                  {segment}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. Revenue Streams Section (light teal shade) ── */}
      <section className="py-10 lg:py-12 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge – indigo combo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-green-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <PieChart className="w-3.5 h-3.5" />
              <span>Financial Sustainability</span>
            </div>

            <h2 className={SECTION_TITLE_BASE}>
              Revenue{" "}
              <span className="text-green-800">
                Streams
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light mb-6 text-justify">
              CHP is designed with <Key>multiple year-round revenue streams</Key>, creating a
              diversified and sustainable business model. From tourism, hospitality, adventure,
              wellness, and events to corporate programs, educational partnerships, and guided
              experiences, the integrated ecosystem generates <Key>recurring income</Key> from a wide
              range of customer segments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Tourism & Stays",
                "Hospitality & Dining",
                "Adventure & Treks",
                "Wellness & Retreats",
                "Corporate Programs",
                "Events & Celebrations",
              ].map((stream, i) => (
                <div
                  key={stream}
                  className={`flex items-center gap-2.5 text-sm font-medium p-3 rounded-xl border ${TILE_COLORS[i % TILE_COLORS.length].box}`}
                >
                  <TrendingUp className={`w-4 h-4 shrink-0 ${TILE_COLORS[i % TILE_COLORS.length].icon}`} />
                  <span>{stream}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 5. CHP Advantage for Hospitality Entrepreneurs (light blue shade) ── */}
      <section className="py-10 lg:py-12 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge – orange combo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-green-800 text-xs font-semibold uppercase tracking-wider mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>Entrepreneur Benefits</span>
            </div>

            <h2 className={SECTION_TITLE_BASE}>
              CHP Advantage for{" "}
              <span className="text-green-800">
                Hospitality Entrepreneurs
              </span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light mb-6 text-justify">
              CHP offers a <Key>smarter way to own in the Himalayas</Key>—offering affordable costs,
              managed maintenance, easy construction, shared infrastructure, and year-round programs
              that maximize occupancy and investment potential.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Affordable Entry & Setup Costs",
                "Hassle-Free Managed Maintenance",
                "Easy & Streamlined Construction",
                "Shared Community Infrastructure",
                "Year-Round Programmed Occupancy",
                "Maximized Return on Investment",
              ].map((benefit, i) => (
                <div
                  key={benefit}
                  className={`flex items-center gap-2.5 text-sm font-medium p-3 rounded-xl border ${TILE_COLORS[i % TILE_COLORS.length].box}`}
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${TILE_COLORS[i % TILE_COLORS.length].icon}`} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      </details>

      {/* ── 6. Inquiry / Application Form Section ── */}
      <section
        id="inquiry"
        className="py-10 lg:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20 bg-white"
      >
        <div className="text-center mb-8">
          <span className="text-amber-600 text-xs font-semibold uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Inquire About Business & Investment
          </h2>
          <p className="text-slate-600 text-sm mt-3 max-w-xl mx-auto text-justify">
            Connect with our strategy and investment team to discuss plot options and facility
            co-ownership.
          </p>
        </div>

        {formSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-center"
          >
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-slate-900">Inquiry Received!</h3>
            <p className="text-slate-600 text-sm mt-2 max-w-md mx-auto text-justify">
              Thank you for reaching out. Our Investment Relations team will contact you shortly to
              provide detailed documentation.
            </p>
            <button
              onClick={() => setFormSubmitted(false)}
              className="mt-6 text-xs text-amber-700 hover:underline font-semibold"
            >
              Submit another inquiry
            </button>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="p-8 sm:p-10 rounded-2xl bg-stone-100 border border-stone-200 shadow-md space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 99499 94989"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">
                  Investment Mode Interest
                </label>
                <select
                  value={formData.investmentType}
                  onChange={(e) => setFormData({ ...formData, investmentType: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                >
                  <option value="Plot-Based Investment">Plot-Based Investment</option>
                  <option value="Facility-Based Investment">Facility-Based Investment</option>
                  <option value="Hospitality Venture">Hospitality Venture</option>
                  <option value="Other Business Venture">Other Business Venture</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">
                Message / Specific Questions
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your investment scope, land preferences, or specific questions..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
              />
            </div>

            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button
              type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 text-base"
            >
              <Send className="w-5 h-5" />
              <span>Submit Investment Inquiry</span>
            </button>
          </form>
        )}
      </section>

      {/* ── Back to Home ── */}
      <section className="pb-10 pt-2 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}