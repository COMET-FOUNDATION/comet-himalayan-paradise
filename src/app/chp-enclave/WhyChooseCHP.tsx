import { BookOpen, Clock, Compass, HandHeart, Heart, Home, Laptop, Leaf, Map, Mountain, Route, Shield, Sparkles, Users } from "lucide-react";

type Audience = "enclave" | "camps" | "treks";

const sections = {
  enclave: {
    title: "Why Choose CHP Enclave?",
    intro: "A Himalayan second home, designed around the way you want to live.",
    features: [
      { icon: Home, title: "Your Own Mountain Home", description: "Create a second home that reflects your preferences and gives you a place to return to.", color: "bg-amber-50 text-amber-600", surface: "bg-amber-50/70" },
      { icon: Mountain, title: "Peaceful Himalayan Living", description: "Enjoy cool summers, fresh mountain air and expansive views away from city life.", color: "bg-teal-50 text-teal-600", surface: "bg-teal-50/70" },
      { icon: Users, title: "A Community to Belong To", description: "Connect with like-minded neighbours in a thoughtfully planned mountain community.", color: "bg-orange-50 text-orange-600", surface: "bg-orange-50/70" },
      { icon: Shield, title: "Shared Services", description: "Benefit from planned security, housekeeping, gardening and shared infrastructure.", color: "bg-sky-50 text-sky-600", surface: "bg-sky-50/70" },
      { icon: Laptop, title: "Work and Recharge", description: "Make room for remote work, wellness and a slower pace of life in the mountains.", color: "bg-cyan-50 text-cyan-600", surface: "bg-cyan-50/70" },
      { icon: HandHeart, title: "Rooted in Local Life", description: "Build meaningful connections with Kumaoni culture, traditions and nearby communities.", color: "bg-emerald-50 text-emerald-600", surface: "bg-emerald-50/70" },
      { icon: Sparkles, title: "Distinctive Dream Spaces", description: "Explore spaces for creativity, wellness, leisure and shared experiences within the CHP ecosystem.", color: "bg-violet-50 text-violet-600", surface: "bg-violet-50/70" },
      { icon: Map, title: "A Base for Himalayan Discovery", description: "Return to your mountain base and explore nearby villages, temples and destinations at your own pace.", color: "bg-green-50 text-green-600", surface: "bg-green-50/70" },
    ],
  },
  camps: {
    title: "Why Choose CHP Holiday Camps?",
    intro: "A flexible Himalayan holiday for families, friends, groups and solo travellers.",
    features: [
      { icon: Compass, title: "Your Holiday, Your Way", description: "Choose from a range of activities and shape each day around your interests.", color: "bg-purple-50 text-purple-600", surface: "bg-purple-50/70" },
      { icon: Clock, title: "Easy Trip Planning", description: "Plan meals, accommodation and transport options alongside your camp activities.", color: "bg-amber-50 text-amber-600", surface: "bg-amber-50/70" },
      { icon: Users, title: "Experiences for Every Group", description: "Explore programmes for families, students, corporate groups and solo visitors.", color: "bg-orange-50 text-orange-600", surface: "bg-orange-50/70" },
      { icon: Heart, title: "Wellness in Nature", description: "Slow down with yoga, meditation and time outdoors amid mountain surroundings.", color: "bg-rose-50 text-rose-600", surface: "bg-rose-50/70" },
      { icon: BookOpen, title: "Learn and Discover", description: "Explore local culture, farming, birds and wildlife through curated activities.", color: "bg-green-50 text-green-600", surface: "bg-green-50/70" },
      { icon: Sparkles, title: "Memorable Camp Evenings", description: "Make time for stories, campfires and stargazing, depending on your programme.", color: "bg-violet-50 text-violet-600", surface: "bg-violet-50/70" },
      { icon: Map, title: "Guided Local Experiences", description: "Discover Himalayan trails and traditions through activities informed by local knowledge.", color: "bg-teal-50 text-teal-600", surface: "bg-teal-50/70" },
      { icon: Leaf, title: "Responsible Mountain Travel", description: "Enjoy nature and cultural experiences with respect for Himalayan communities and landscapes.", color: "bg-emerald-50 text-emerald-600", surface: "bg-emerald-50/70" },
    ],
  },
  treks: {
    title: "Why Choose CHP Treks & Trails?",
    intro: "Discover Himalayan routes that suit your interests and experience level.",
    features: [
      { icon: Route, title: "Trails for Different Abilities", description: "Choose from gentle nature walks, cultural trails and challenging expeditions.", color: "bg-orange-50 text-orange-600", surface: "bg-orange-50/70" },
      { icon: Map, title: "Local Knowledge", description: "Explore the mountains with itineraries informed by local knowledge and experience.", color: "bg-green-50 text-green-600", surface: "bg-green-50/70" },
      { icon: Shield, title: "Thoughtful Preparation", description: "Review difficulty, distance and route details before choosing your trek.", color: "bg-sky-50 text-sky-600", surface: "bg-sky-50/70" },
      { icon: Mountain, title: "Remarkable Landscapes", description: "Discover forests, valleys, mountain viewpoints and Himalayan base camps.", color: "bg-teal-50 text-teal-600", surface: "bg-teal-50/70" },
      { icon: Leaf, title: "Respect for Nature", description: "Experience mountain environments with respect for local ecosystems.", color: "bg-emerald-50 text-emerald-600", surface: "bg-emerald-50/70" },
      { icon: HandHeart, title: "Authentic Himalayan Encounters", description: "Discover village traditions, local heritage and meaningful cultural experiences.", color: "bg-pink-50 text-pink-600", surface: "bg-pink-50/70" },
      { icon: Compass, title: "Discover at Your Own Pace", description: "Explore short walks, day hikes and multi-day routes according to your interests and ability.", color: "bg-purple-50 text-purple-600", surface: "bg-purple-50/70" },
      { icon: Clock, title: "Plan With Confidence", description: "Compare seasons, durations and route information, then connect with CHP for trek arrangements.", color: "bg-amber-50 text-amber-600", surface: "bg-amber-50/70" },
    ],
  },
};

export function WhyChooseCHP({ audience = "enclave" }: { audience?: Audience }) {
  const { title: heading, intro, features } = sections[audience];
  return (
    <section id="why-chp" aria-labelledby="why-chp-heading" className="scroll-mt-16 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="why-chp-heading" className="text-3xl font-bold text-slate-800 sm:text-4xl">{heading}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            {intro}
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ title, description, icon: Icon, color, surface }) => (
            <li key={title} className={`rounded-2xl border border-green-950/10 p-5 ${surface}`}>
              <div className="flex items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${color}`}>
                  <Icon size={25} strokeWidth={1.8} aria-hidden />
                </span>
                <h3 className="font-bold leading-tight text-[#10372b]">{title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
