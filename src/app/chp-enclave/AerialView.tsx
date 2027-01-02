"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

const views = [
  { label: "CHP Enclave", video: "2btkK1ktfCA" },
  { label: "Treehouse site", video: "RFgnRZ-6ih8" },
];

export function AerialView() {
  const [selected, setSelected] = useState(views[0]);

  return (
    <section id="aerial-tour" aria-labelledby="view-title" className="scroll-mt-16 bg-[#13382d] px-4 py-10 text-center text-white sm:px-7 sm:py-14">
      <div className="mx-auto w-full max-w-4xl">
        <h2 id="view-title" className="text-3xl font-bold sm:text-4xl">360° Aerial View</h2>
        <p className="mt-3 leading-relaxed text-white/80">Choose a location to watch CHP’s drone footage.</p>
        <div role="group" aria-label="Drone locations" className="mb-5 mt-4 flex flex-wrap justify-center gap-2">
          {views.map((view) => (
            <button
              key={view.video}
              type="button"
              onClick={() => setSelected(view)}
              aria-pressed={selected === view}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-white/35 px-3 py-2 text-xs font-semibold text-white transition hover:border-white focus-visible:outline-white aria-pressed:bg-[#f8f7f3] aria-pressed:text-green-950 sm:px-4 sm:text-sm"
            >
              <MapPin size={15} aria-hidden /> {view.label}
            </button>
          ))}
        </div>
        <iframe
          key={selected.video}
          className="block aspect-video w-full rounded-xl border-0 bg-slate-900 shadow-lg"
          src={`https://www.youtube-nocookie.com/embed/${selected.video}?rel=0`}
          title={`Aerial drone footage of ${selected.label}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
          allowFullScreen
        />
        <a
          href={`https://www.youtube.com/watch?v=${selected.video}`}
          target="_blank" rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#edce9d] hover:underline focus-visible:outline-white"
        >
          Watch {selected.label} on YouTube <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
