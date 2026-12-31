import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, ExternalLink, Plus, Search } from "lucide-react";
import type { Trek } from "@/data/treks";

export type TrekChoice = Pick<Trek, "id" | "name" | "image" | "slug" | "duration" | "difficulty">;

export function TrekPicker({ treks, chosen, onToggle }: {
  treks: TrekChoice[]; chosen: string[]; onToggle: (id: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const levels = Array.from(new Set(treks.map((trek) => trek.difficulty)));
  const shown = treks.filter((trek) =>
    (!difficulty || trek.difficulty === difficulty) &&
    trek.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <h2 className="font-serif text-3xl text-chp-forest">Choose treks</h2>
      <p className="mt-3 rounded-xl bg-[#edf5f1] px-4 py-3 text-sm leading-5 text-chp-forest">
        Choose one or more treks for your trip. CHP will confirm availability and pricing for your dates.
      </p>
      <div className="mt-4 grid min-w-0 gap-2 sm:grid-cols-2">
        <label className="relative min-w-0">
          <Search className="pointer-events-none absolute top-3.5 left-3.5 text-stone-500" size={17} aria-hidden />
          <input type="search" aria-label="Search treks" placeholder="Search treks"
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full border py-2 pr-3 pl-10 text-base sm:text-sm" />
        </label>
        <select aria-label="Filter by difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}
          className="w-full min-w-0 truncate border px-3 py-2 text-base sm:text-sm">
          <option value="">All difficulty levels</option>
          {levels.map((level) => <option key={level}>{level}</option>)}
        </select>
      </div>
      <div aria-live="polite" className="sticky top-16 z-10 mt-4 border-y border-green-900/10 bg-chp-sage px-3 py-3 text-sm font-semibold text-chp-forest">
        {chosen.length} {chosen.length === 1 ? "trek" : "treks"} selected
      </div>
      {!shown.length && (
        <p className="py-10 text-center text-sm text-stone-600">
          No matching treks.{" "}
          <button type="button" onClick={() => { setSearch(""); setDifficulty(""); }}
            className="font-semibold text-chp-forest underline">Clear filters</button>
        </p>
      )}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {shown.map((item) => {
          const selected = chosen.includes(item.id);
          return (
            <article key={item.id}
              className={`relative grid min-w-0 grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 rounded-xl border p-2.5 transition-colors ${
                selected ? "border-chp-forest bg-green-50/60 ring-1 ring-chp-forest"
                  : "border-stone-200 hover:border-green-800"
              }`}>
              <div className="relative h-20 overflow-hidden rounded-lg bg-chp-sage">
                <Image src={item.image} alt="" fill sizes="90px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <button type="button" onClick={() => onToggle(item.id)}
                  aria-pressed={selected} aria-label={item.name}
                  className="flex w-full items-start justify-between gap-2 py-1 text-left text-sm leading-snug font-semibold text-chp-forest after:absolute after:inset-0 after:rounded-xl">
                  {item.name}
                  <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                    selected ? "border-chp-forest bg-chp-forest text-white" : "border-stone-300 text-stone-600"
                  }`}>
                    {selected ? <Check size={14} /> : <Plus size={13} />}
                  </span>
                </button>
                <p className="my-1 text-xs text-stone-600">{item.duration} · {item.difficulty}</p>
                <Link href={`/treks/${item.slug}`} target="_blank" rel="noopener noreferrer" prefetch={false}
                  className="relative mt-1 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-green-900/20 px-2.5 text-xs font-semibold text-chp-forest hover:bg-chp-forest hover:text-white">
                  View Details<span className="sr-only"> for {item.name} in a new tab</span>
                  <ExternalLink size={13} aria-hidden />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
