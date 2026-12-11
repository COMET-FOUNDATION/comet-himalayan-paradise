import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Coffee, HeartHandshake, House, Mountain, Trees, Users } from "lucide-react";

const pagePath = "/personalized-dream-space/friends-only-enclave";
const enquiryPath = "/contact?tab=dreamspace";

export const metadata: Metadata = {
  title: "Himalayan Friends Only Enclave",
  description: "Imagine a Himalayan second home surrounded by friends and family. Explore CHP’s Friends Only Enclave, a private community with professional operational support.",
  alternates: { canonical: pagePath },
  openGraph: {
    title: "Himalayan Friends Only Enclave | CHP",
    description: "Your own mountain home. Your favourite people, next door.",
    url: pagePath,
    images: [{ url: "/images/chp-enclave.png", width: 640, height: 640, alt: "Illustrative Himalayan cottage community" }],
  },
};

const benefits = [
  { icon: Users, title: "A circle you already know", description: "Build your neighbourhood through personal references and invitations, bringing friends and relatives into a shared Himalayan dream." },
  { icon: House, title: "A home of your own", description: "Enjoy the independence of your own second home, with familiar faces close by whenever you want company." },
  { icon: HeartHandshake, title: "Support behind the scenes", description: "CHP’s professional operational support connects second-home living with a wider hospitality and tourism ecosystem." },
];

const moments = [
  { icon: Coffee, title: "Unhurried mornings", text: "A cup of tea, a mountain view, and a familiar face across the table." },
  { icon: Trees, title: "Time outdoors, together", text: "Make room for nature walks, shared discoveries, and a slower Himalayan rhythm." },
  { icon: Users, title: "Gatherings that feel like home", text: "Bring everyone together for holidays, family occasions, and long overdue catch-ups." },
  { icon: Mountain, title: "Space for your next chapter", text: "Imagine longer stays, a change of pace, or peaceful retirement days among friends." },
];

const questions = [
  ["What makes this enclave different?", "The Friends Only Enclave is centred on people you already know. Instead of joining an unfamiliar residential community, friends and families can gradually shape their own neighbourhood through personal references and invitations."],
  ["Do we need to bring a complete group?", "The concept allows a community to grow gradually. Start a conversation with CHP about your initial circle and how you would like to invite others."],
  ["Is this a second home or a holiday stay?", "This is a second-home ownership concept within CHP’s Personalized Dream Space offering. It is intended for weekends, vacations, family gatherings, and longer stays. Discuss available ownership arrangements directly with the CHP team."],
  ["What does professional management include?", "The concept builds on CHP’s second-home model and its professional operational support. Ask the team to explain the proposed services, responsibilities, and ongoing charges for your chosen arrangement."],
  ["How can we explore availability and costs?", "Use the Dream Space enquiry form to share your group’s interests. The CHP team can discuss the proposed location, cottage options, availability, costs, and next steps with you."],
];

export default function FriendsOnlyEnclavePage() {
  return (
    <div className="bg-[#f8f7f3] pt-20 text-[#26352f]">
      <section aria-labelledby="enclave-title" className="relative isolate overflow-hidden bg-[#112f27] text-white">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[57%]">
          <Image src="/images/chp-enclave.png" alt="Illustrative mountain cottages arranged along a landscaped path beneath Himalayan peaks" fill priority sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#112f27] via-[#112f27]/80 to-[#112f27]/30 lg:via-[#112f27]/25 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#112f27] via-transparent to-[#112f27]/20" />
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-7 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
            <Link href="/dream-spaces" className="hover:text-white hover:underline">Dream Spaces</Link>
            <span aria-hidden="true">/</span>
            <Link href="/personalized-dream-space" className="hover:text-white hover:underline">Personalized Dream Space</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">Friends Only Enclave</span>
          </nav>
          <div className="max-w-2xl pb-16 pt-20 sm:pb-24 sm:pt-28 lg:pt-32">
            <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-[#dfbc8b]"><span className="h-px w-9 bg-[#dfbc8b]" /> Himalayan Friends Only Enclave</p>
            <h1 id="enclave-title" className="max-w-xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">Your mountain home.<br /><span className="italic text-[#e8d3b4]">Your kind of people.</span></h1>
            <p className="mt-7 max-w-md text-lg leading-8 text-white/85">A second home in the Himalayas, surrounded by the friends and family who make life feel like home.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={enquiryPath} className="rounded-full bg-[#e8d3b4] px-7 py-3.5 text-base font-semibold text-[#112f27] transition hover:bg-white">Explore your enclave</Link>
              <a href="#the-concept" className="rounded-full border border-white/40 bg-[#112f27]/30 px-7 py-3.5 text-base font-medium text-white transition hover:bg-white/15">Discover the concept</a>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-9 gap-y-4 border-t border-white/20 pt-6 text-sm font-medium text-white/85">
            {[
              { icon: Users, text: "A community of familiar faces" },
              { icon: House, text: "Independent second homes" },
              { icon: HeartHandshake, text: "Professional operational support" },
            ].map(({ icon: Icon, text }) => (
              <p key={text} className="flex items-center gap-2.5"><Icon aria-hidden="true" size={18} className="text-[#dfbc8b]" />{text}</p>
            ))}
          </div>
          <p className="mt-4 text-xs text-white/60">Concept imagery for illustration.</p>
        </div>
      </section>

      <section id="the-concept" aria-labelledby="concept-title" className="mx-auto grid max-w-7xl scroll-mt-28 gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#976037]">A familiar circle. A fresh perspective.</p>
          <h2 id="concept-title" className="mt-4 font-serif text-4xl leading-tight text-[#173f32] sm:text-5xl">Some places bring you closer.<br /><span className="italic">This one starts there.</span></h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-[#56635c] sm:text-lg">
          <p>Imagine a Himalayan neighbourhood where the people next door are already part of your story. Old friends. Extended family. The people you have always wanted to spend more time with.</p>
          <p>CHP Himalayan Friends Only Enclave offers individuals, families, and groups of friends an opportunity to own professionally managed second homes while creating a private community through personal references and invitations.</p>
          <p>Your own space, a shared sense of belonging, and the support of the wider CHP hospitality ecosystem.</p>
        </div>
        <div className="grid gap-5 lg:col-span-2 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-[#173f32]/10 bg-white p-7 sm:p-8">
              <Icon aria-hidden="true" size={28} strokeWidth={1.5} className="text-[#976037]" />
              <h3 className="mt-6 text-xl font-semibold text-[#173f32]">{title}</h3>
              <p className="mt-3 text-base leading-7 text-[#56635c]">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="living-title" className="bg-[#e8eee8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10">
          <figure className="relative overflow-hidden rounded-[2rem] bg-[#173f32]">
            <Image src="/images/chp-enclave.png" alt="Concept illustration of independent cottages and shared green spaces in a Himalayan neighbourhood" width={640} height={640} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/5] w-full object-cover sm:aspect-square" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-7 pb-7 pt-20 text-sm text-white/90">A vision of Himalayan neighbourhood living. Concept illustration.</figcaption>
          </figure>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#976037]">Life, at a different pace</p>
            <h2 id="living-title" className="mt-4 font-serif text-4xl leading-tight text-[#173f32] sm:text-5xl">More time together.<br /><span className="italic">More room to be you.</span></h2>
            <div className="mt-9 space-y-7">
              {moments.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#173f32]/15 bg-white/60"><Icon aria-hidden="true" size={21} strokeWidth={1.5} className="text-[#173f32]" /></span>
                  <div><h3 className="text-lg font-semibold text-[#173f32]">{title}</h3><p className="mt-1 text-base leading-7 text-[#56635c]">{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="begin-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#976037]">From a shared idea to a shared place</p><h2 id="begin-title" className="mt-4 font-serif text-4xl leading-tight text-[#173f32] sm:text-5xl">Begin with your people.</h2><p className="mt-5 text-lg leading-8 text-[#56635c]">You do not need to have every detail worked out. Start with the people, the possibilities, and a conversation.</p></div>
        <div className="mt-10 grid gap-8 border-t border-[#173f32]/15 pt-9 md:grid-cols-3">
          {[
            ["Bring your circle", "Think about the friends and relatives you would love to have as neighbours. Share your vision for time in the Himalayas."],
            ["Explore the possibilities", "Speak with CHP about location, cottage options, ownership arrangements, and the operational support available."],
            ["Shape your neighbourhood", "Discuss how your community could grow through personal invitations, with clear expectations for your homes and shared spaces."],
          ].map(([title, text]) => <article key={title}><Check aria-hidden="true" className="mb-4 text-[#976037]" size={24} /><h3 className="text-xl font-semibold text-[#173f32]">{title}</h3><p className="mt-3 text-base leading-7 text-[#56635c]">{text}</p></article>)}
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-y border-[#173f32]/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#976037]">A little more clarity</p><h2 id="faq-title" className="mt-4 font-serif text-4xl leading-tight text-[#173f32]">Good questions.<br /><span className="italic">Thoughtful beginnings.</span></h2><p className="mt-5 text-base leading-7 text-[#56635c]">Get to know the idea before you take the next step.</p></div>
          <div className="divide-y divide-[#173f32]/15">
            {questions.map(([question, answer]) => <details key={question} className="group py-5 first:pt-0"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-semibold text-[#173f32] [&::-webkit-details-marker]:hidden">{question}<ChevronDown aria-hidden="true" size={20} className="shrink-0 transition-transform group-open:rotate-180" /></summary><p className="mt-4 pr-6 text-base leading-8 text-[#56635c]">{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="enquiry-title" className="bg-[#112f27] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#dfbc8b]">Your next chapter, together</p>
        <h2 id="enquiry-title" className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">The best neighbours might already be <span className="italic text-[#e8d3b4]">in your life.</span></h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/80">Tell us about your circle and your idea of a Himalayan home. Let’s explore what your Friends Only Enclave could look like.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4"><Link href={enquiryPath} className="rounded-full bg-[#e8d3b4] px-8 py-4 text-base font-semibold text-[#112f27] transition hover:bg-white">Start a conversation</Link><Link href="/personalized-dream-space" className="rounded-full border border-white/35 px-8 py-4 text-base font-medium text-white transition hover:bg-white/10">Explore all dream spaces</Link></div>
      </section>
    </div>
  );
}
