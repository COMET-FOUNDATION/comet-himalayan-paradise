import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  House,
  Leaf,
  Mountain,
  Plus,
  Settings,
  Users,
} from "lucide-react";

const heroImage = "/images/exclusive-private-spaces/nri-community-hero.webp";
const serif = { fontFamily: 'Georgia, "Times New Roman", serif' };
const eyebrow = "text-[10px] font-semibold uppercase tracking-[0.24em] sm:text-xs";

export const metadata: Metadata = {
  title: "NRI Community",
  description:
    "Discover a Himalayan second-home community concept for overseas Indian families, bringing together family visits, shared experiences and professional operational support at CHP.",
  alternates: {
    canonical: "https://www.thehimalayancamp.com/nri-community",
  },
  openGraph: {
    title: "NRI Community | A Himalayan Homecoming at CHP",
    description:
      "A Himalayan second-home community envisioned for overseas Indian families. Stay connected with your roots, your people and the mountains.",
    url: "https://www.thehimalayancamp.com/nri-community",
    images: [{ url: heroImage, alt: "A welcoming Himalayan cottage community beneath the mountains" }],
  },
};

const principles = [
  { icon: Leaf, title: "Rooted in India", text: "A continuing connection with home" },
  { icon: Users, title: "Connected by community", text: "Shared roots. New friendships." },
  { icon: HeartHandshake, title: "Supported by CHP", text: "A considered approach to local support" },
];

const benefits = [
  {
    icon: House,
    title: "Room for every generation",
    text: "Bring parents, children and extended family together for unhurried visits. Imagine a familiar mountain base for reunions, school holidays and longer seasonal stays.",
  },
  {
    icon: Users,
    title: "People who understand your journey",
    text: "Connect with other overseas Indian families who share an appreciation of community life, time with loved ones and an enduring relationship with India.",
  },
  {
    icon: Mountain,
    title: "A shared sense of discovery",
    text: "Introduce the next generation to Himalayan landscapes, local culture and life outdoors. Make space for simple moments, shared meals and experiences to remember together.",
  },
  {
    icon: Settings,
    title: "A plan for the practical details",
    text: "Explore property care, maintenance and stay coordination through CHP's wider operational services, with responsibilities and service arrangements discussed and agreed in advance.",
  },
];

const steps = [
  {
    title: "Share your vision",
    text: "Tell us about your family or group, your connection with India and how you would like to spend time in the Himalayas.",
  },
  {
    title: "Explore the possibilities",
    text: "Discuss the community concept, preferred spaces, patterns of visits and the local support that would matter to you.",
  },
  {
    title: "Shape a considered plan",
    text: "Work towards a proposal around your needs, with the scope, practical arrangements and next steps clearly discussed.",
  },
];

const questions = [
  {
    question: "Who is the NRI Community envisioned for?",
    answer: "The concept is for overseas Indians and their families who want a continuing connection with India through a Himalayan second-home community. It can also suit groups of friends living abroad and overseas Indian associations exploring a shared mountain base.",
  },
  {
    question: "Can we explore the idea as a family or a group?",
    answer: "Yes. A conversation can begin with an individual family, an existing circle of friends or a wider association. Share your preferred group size and how you would like to use the space so CHP can explore an approach around your needs.",
  },
  {
    question: "What support can we discuss while living overseas?",
    answer: "You can discuss property care, maintenance, local coordination and arrangements for planned stays. The services, responsibilities and operating details would be agreed as part of a proposal for your family or group.",
  },
  {
    question: "What should we share in our first enquiry?",
    answer: "A little about your family or community, the number of people involved, the kinds of stays you imagine and the support you would value is enough to begin. The community is an envisioned concept, with the details to be explored together.",
  },
];

function EnquiryLink({ children }: { children: ReactNode }) {
  return (
    <Link
      href="/contact?tab=query"
      className="group inline-flex min-h-13 items-center justify-center gap-5 bg-[#d8b583] px-6 py-3.5 text-sm font-semibold text-[#183d31] transition-colors hover:bg-[#eed6af] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8b583]"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function NriCommunityPage() {
  return (
    <main className="overflow-x-clip bg-[#f7f5ef] pt-16 text-[#243d31]">
      <section className="relative isolate overflow-hidden bg-[#14382c] text-white">
        <Image
          src={heroImage}
          alt="A welcoming Himalayan cottage community with mountain views"
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-[65%_center] lg:object-center"
        />
        <div className="absolute inset-0 -z-20 bg-[#0d251c]/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b241c]/95 via-[#0b241c]/65 to-[#0b241c]/15" />
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-5 border-b border-white/20 px-5 py-5 sm:px-8 lg:px-12">
          <Link href="/exclusive-private-spaces" className="inline-flex items-center gap-2 text-[10px] font-medium tracking-wide text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-xs">
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Exclusive Private Spaces
          </Link>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/70 sm:block">The Himalayas, India</span>
        </div>
        <div className="relative mx-auto grid min-h-[610px] max-w-7xl items-center gap-12 px-5 py-14 sm:min-h-[650px] sm:px-8 sm:py-20 lg:min-h-[710px] lg:grid-cols-[1fr_0.3fr] lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <p className={`${eyebrow} flex items-center gap-3 text-[#e7c796]`}>
              <span aria-hidden="true" className="h-px w-8 bg-[#d8b583]" />
              CHP NRI Community
            </p>
            <h1 style={serif} className="mt-6 text-[2.65rem] font-normal leading-[1.06] tracking-[-0.045em] sm:text-[4rem] lg:text-[4.8rem] xl:text-[5.5rem]">
              Your world is global.
              <span className="mt-2 block italic text-[#f0d4ad]">Your home is here.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              A Himalayan second-home community envisioned for overseas Indian
              families. A place to reconnect with your roots, spend time together
              and feel at home.
            </p>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <EnquiryLink>Discuss your vision</EnquiryLink>
              <a href="#the-community" className="inline-flex min-h-11 items-center justify-center gap-3 text-sm font-medium text-white/90 transition-colors hover:text-[#f0d4ad] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-start">
                Discover the community
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="hidden self-end border-l border-white/40 pl-5 pb-1 lg:block">
            <p style={serif} className="text-2xl leading-snug text-white/90">A different pace.<br />A familiar belonging.</p>
            <p className="mt-4 text-xs leading-6 text-white/65">A community concept within Comet Himalayan Paradise.</p>
          </div>
        </div>
      </section>

      <section aria-label="The community at a glance" className="border-b border-[#193e2f]/10 bg-[#edece3]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#193e2f]/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          {principles.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 py-6 sm:px-5 sm:py-8 first:sm:pl-0 last:sm:pr-0 lg:px-8">
              <Icon aria-hidden="true" strokeWidth={1.4} className="h-7 w-7 shrink-0 text-[#a47742]" />
              <div>
                <p className="text-sm font-semibold text-[#173d2f]">{title}</p>
                <p className="mt-1 text-xs leading-5 text-[#667369]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="the-community" className="scroll-mt-24 px-5 py-18 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.95fr_1fr] lg:gap-24">
          <div>
            <p className={`${eyebrow} text-[#9b7041]`}>A place to come back to</p>
            <h2 style={serif} className="mt-5 max-w-xl text-4xl font-normal leading-[1.15] tracking-[-0.025em] text-[#193e2f] sm:text-5xl">
              Closer to your roots.<br />Closer to each other.
            </h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-lg leading-8 text-[#364d40] sm:text-xl sm:leading-9">
              Life can take you across the world. The wish for a place that feels
              like home often stays with you.
            </p>
            <p className="mt-5 text-base leading-8 text-[#68756b]">
              CHP NRI Community brings the second-home concept to overseas
              Indian families who imagine returning to a familiar Himalayan
              neighbourhood. It is envisioned as a small community shaped by
              shared roots, family connections and an appreciation of mountain
              life, within the wider CHP ecosystem.
            </p>
            <p className="mt-4 text-base leading-8 text-[#68756b]">
              Explore the idea as a family, a circle of friends living abroad or
              an overseas Indian association. The spaces, ways of gathering and
              ongoing support can be discussed around the people who will use them.
            </p>
            <Link href="/group-ownership-model" className="mt-7 inline-flex items-center gap-3 border-b border-[#ac8454]/50 pb-2 text-sm font-semibold text-[#193e2f] transition-colors hover:text-[#9b7041] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193e2f]">
              Explore the Group Ownership Model
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#fffefa] px-5 py-18 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 border-b border-[#193e2f]/15 pb-10 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:gap-20">
            <div>
              <p className={`${eyebrow} text-[#9b7041]`}>The life you imagine here</p>
              <h2 style={serif} className="mt-5 max-w-2xl text-4xl font-normal leading-[1.15] tracking-[-0.025em] text-[#193e2f] sm:text-5xl">
                More time together.<br />More reasons to return.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[#68756b]">
              A personal mountain base, with the possibility of shared
              experiences and a community that makes each visit feel familiar.
            </p>
          </div>
          <div className="grid gap-x-14 md:grid-cols-2 lg:gap-x-24">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="border-b border-[#193e2f]/15 py-9 sm:py-11">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.16em] text-[#a47742]">0{index + 1}</span>
                  <Icon aria-hidden="true" strokeWidth={1.3} className="h-6 w-6 text-[#7b8b78]" />
                </div>
                <h3 style={serif} className="mt-5 text-[1.7rem] font-normal leading-snug text-[#193e2f] sm:text-3xl">{title}</h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-[#68756b]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#193e2f] px-5 py-18 text-white sm:px-8 sm:py-24 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-36 h-[30rem] w-[30rem] rounded-full border border-[#d8b583]/10" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
          <div>
            <p className={`${eyebrow} text-[#d8b583]`}>A thoughtful approach to support</p>
            <h2 style={serif} className="mt-5 max-w-xl text-4xl font-normal leading-[1.15] tracking-[-0.025em] sm:text-5xl">
              Enjoy the connection.<br />Plan the practicalities.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
              Living overseas brings practical questions. CHP&apos;s shared
              services offer a starting point for discussing local coordination,
              property care and arrangements for your visits. The scope and
              responsibilities would be agreed as part of your proposal.
            </p>
            <Link href="/chp-operations" className="mt-7 inline-flex items-center gap-3 border-b border-[#d8b583]/55 pb-2 text-sm font-medium text-[#eed2ab] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              CHP Operations and Common Services
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
          <div className="self-center border-y border-white/20">
            <div className="py-7 sm:py-8">
              <p className={`${eyebrow} text-[#d8b583]`}>While you are away</p>
              <h3 style={serif} className="mt-3 text-2xl font-normal sm:text-3xl">A considered plan for your place.</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">Discuss maintenance, property care and a clear approach to local responsibilities while you are living abroad.</p>
            </div>
            <div className="border-t border-white/20 py-7 sm:py-8">
              <p className={`${eyebrow} text-[#d8b583]`}>When you return</p>
              <h3 style={serif} className="mt-3 text-2xl font-normal sm:text-3xl">Make room for meaningful stays.</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">Explore coordination for planned visits, family gatherings and experiences within the wider CHP setting.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-18 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className={`${eyebrow} text-[#9b7041]`}>Your enquiry journey</p>
            <h2 style={serif} className="mt-5 text-4xl font-normal leading-[1.15] tracking-[-0.025em] text-[#193e2f] sm:text-5xl">
              It starts with a conversation.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#68756b]">No two families imagine home in quite the same way. Let&apos;s begin with what matters to yours.</p>
          </div>
          <ol className="mt-11 grid gap-9 md:grid-cols-3 md:gap-8 lg:gap-14">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-[#ac8454]/45 pt-6">
                <span className="text-xs font-medium tracking-[0.16em] text-[#a47742]">STEP 0{index + 1}</span>
                <h3 style={serif} className="mt-5 text-2xl font-normal leading-snug text-[#193e2f] sm:text-[1.7rem]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68756b]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-[#193e2f]/10 bg-[#fffefa] px-5 py-18 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[0.7fr_1fr] lg:gap-24">
          <div>
            <p className={`${eyebrow} text-[#9b7041]`}>A little more clarity</p>
            <h2 style={serif} className="mt-5 max-w-sm text-4xl font-normal leading-[1.15] tracking-[-0.025em] text-[#193e2f] sm:text-5xl">Before we begin.</h2>
            <p className="mt-5 max-w-sm text-base leading-8 text-[#68756b]">A few useful answers as you explore the community concept.</p>
          </div>
          <div className="border-t border-[#193e2f]/20">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group border-b border-[#193e2f]/20">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 text-base font-medium leading-7 text-[#193e2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193e2f] [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus aria-hidden="true" strokeWidth={1.4} className="mt-1 h-5 w-5 shrink-0 text-[#a47742] transition-transform group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-7 pr-7 text-sm leading-7 text-[#68756b]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e9e9df] px-5 py-18 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center lg:gap-20">
          <div>
            <p className={`${eyebrow} text-[#9b7041]`}>Your next homecoming</p>
            <h2 style={serif} className="mt-5 max-w-2xl text-4xl font-normal leading-[1.12] tracking-[-0.025em] text-[#193e2f] sm:text-5xl lg:text-[3.5rem]">
              Some connections<br />deserve a place of their own.
            </h2>
          </div>
          <div>
            <p className="max-w-xl text-base leading-8 text-[#5c6b60]">Tell us about your people, your plans and the kind of Himalayan homecoming you imagine. Let&apos;s explore what could take shape together.</p>
            <div className="mt-7">
              <EnquiryLink>Enquire about NRI Community</EnquiryLink>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-13 flex max-w-7xl flex-col gap-5 border-t border-[#193e2f]/15 pt-7 text-xs text-[#68756b] sm:flex-row sm:items-center sm:justify-between">
          <Link href="/exclusive-private-spaces" className="inline-flex items-center gap-2 font-medium text-[#193e2f] transition-colors hover:text-[#9b7041] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193e2f]">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All Exclusive Private Spaces
          </Link>
          <Link href="/contact?tab=query" className="inline-flex items-center gap-2 transition-colors hover:text-[#193e2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193e2f]">
            A question about the concept? Talk to CHP
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </section>
    </main>
  );
}
