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
    <section id="aerial-tour" aria-labelledby="view-title" className="min-w-0 scroll-mt-20">
      <h2 id="view-title" className="text-2xl font-bold text-slate-800 sm:text-3xl">360° Aerial View</h2>
      <p className="mt-3 leading-relaxed text-slate-600">Choose a location to watch CHP’s drone footage.</p>
      <div role="group" aria-label="Drone locations" className="my-5 flex flex-wrap gap-2">
        {views.map((view) => (
          <button
            key={view.video}
            type="button"
            onClick={() => setSelected(view)}
            aria-pressed={selected === view}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-900/20 bg-white px-4 py-3 text-sm font-semibold text-green-900 hover:border-green-900 aria-pressed:bg-green-900 aria-pressed:text-white"
          >
            <MapPin size={15} aria-hidden /> {view.label}
          </button>
        ))}
      </div>
      <iframe
        key={selected.video}
        className="aspect-video w-full rounded-2xl border-0 bg-slate-900 shadow-lg"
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
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-900 hover:underline"
      >
        Watch {selected.label} on YouTube <ArrowUpRight size={16} aria-hidden />
      </a>
    </section>
  );
}
