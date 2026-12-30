import Image from "next/image";
import Link from "next/link";
import { Check, ExternalLink, Minus, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MAX_ACTIVITIES_PER_DAY as limit } from "@/lib/campBookingRules";
import { dailyRate } from "./CampPayment";

export type Activity = { id: string; title: string; image: string; category: string; href: string; detail?: string };
export type Selections = Record<string, string[]>;

export function formatDate(value: string) {
  return new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

type CampDays = {
  dates: string[];
  selections: Selections;
  day: string;
  onDay: (day: string) => void;
  onChangeDays: (change: 1 | -1) => void;
};

function DaySelector({ dates, selections, day, onDay, onChangeDays }: CampDays) {
  const active = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const button = active.current;
    const strip = button?.parentElement;
    if (strip && button) {
      strip.scrollLeft = button.offsetLeft - (strip.clientWidth - button.clientWidth) / 2;
    }
  }, [day]);
  return (
    <>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-stone-600">Choose up to {limit} activities per day.</p>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-chp-forest sm:text-sm">
          <button type="button" onClick={() => onChangeDays(1)} className="flex min-h-11 items-center gap-1 rounded-xl bg-chp-forest px-3 text-white hover:bg-green-900">
            <Plus size={15} aria-hidden /> Add a Day
          </button>
          <button type="button" onClick={() => onChangeDays(-1)} disabled={dates.length === 1} title="Remove the last day"
            className="flex min-h-11 items-center gap-1 rounded-xl border border-chp-forest/30 px-3 enabled:hover:bg-chp-sage disabled:opacity-45">
            <Minus size={15} aria-hidden /> Remove a Day
          </button>
        </div>
      </div>

      <div className="relative mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Choose a camp day">
        {dates.map((date, index) => (
          <button key={date} ref={date === day ? active : undefined} type="button" aria-pressed={date === day} onClick={() => onDay(date)}
            className="shrink-0 rounded-xl border border-stone-200 px-4 py-2.5 text-left text-sm text-stone-700 hover:border-green-800 aria-pressed:border-chp-forest aria-pressed:bg-chp-forest aria-pressed:text-white">
            <span className="block font-semibold">Day {index + 1} · {formatDate(date)}</span>
            <span className="text-xs">{selections[date]?.length ?? 0} of {limit} selected</span>
          </button>
        ))}
      </div>
    </>
  );
}

type Props = {
  activities: Activity[];
  camp?: CampDays;
  chosen: string[];
  onToggle: (id: string) => void;
};

export default function ActivityPicker({ activities, camp, chosen, onToggle }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(activities.map((item) => item.category)));
  const shown = activities.filter((item) =>
    (!category || category === item.category) &&
    `${item.title} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  const full = !!camp && chosen.length >= limit;
  const searchLabel = camp ? "Search activities" : "Search treks";

  return (
    <>
      <h2 className="font-serif text-3xl text-chp-forest">{camp ? "Camp Activities" : "Treks & Trails Details"}</h2>
      <p className="mt-3 rounded-xl bg-[#edf5f1] px-4 py-3 text-sm leading-5 text-chp-forest">
        {camp ? <><strong>{dailyRate} per person per day</strong> includes food. Transportation costs extra.</>
          : "Choose one or more treks for your travel dates. Open View Details to explore each route."}
      </p>
      {camp && <DaySelector {...camp} />}

      <div className="mt-4 grid min-w-0 gap-2 sm:grid-cols-2">
        <label className="relative min-w-0">
          <Search className="pointer-events-none absolute top-3.5 left-3.5 text-stone-500" size={17} aria-hidden />
          <input type="search" aria-label={searchLabel} placeholder={searchLabel}
            onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }}
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full border py-2 pr-3 pl-10 text-base sm:text-sm" />
        </label>
        <select aria-label={camp ? "Filter by category" : "Filter by difficulty"} value={category} onChange={(e) => setCategory(e.target.value)}
          className="w-full min-w-0 truncate border px-3 py-2 text-base sm:text-sm">
          <option value="">{camp ? "All categories" : "All difficulty levels"}</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <div aria-live="polite" className="sticky top-16 z-10 mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-green-900/10 bg-chp-sage px-3 py-3 text-sm text-chp-forest">
        <strong>{camp ? `${formatDate(camp.day)} · ${chosen.length} of ${limit} selected`
          : `${chosen.length} ${chosen.length === 1 ? "trek" : "treks"} selected`}</strong>
        {camp && (full
          ? <span className="text-xs">Daily limit reached. Remove one to swap.</span>
          : <div className="flex gap-1.5" aria-hidden>{Array.from({ length: limit }, (_, i) =>
              <span key={i} className={`h-1.5 w-6 rounded-full ${i < chosen.length ? "bg-chp-forest" : "bg-green-950/15"}`} />
            )}</div>)}
      </div>

      {shown.length === 0 && (
        <p className="py-10 text-center text-sm text-stone-600">
          No matching {camp ? "activities" : "treks"}.{" "}
          <button type="button" onClick={() => { setSearch(""); setCategory(""); }}
            className="font-semibold text-chp-forest underline">Clear filters</button>
        </p>
      )}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {shown.map((item) => {
          const selected = chosen.includes(item.id);
          const disabled = full && !selected;
          return (
            <article key={item.id}
              className={`relative grid min-w-0 grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3 rounded-xl border p-2.5 transition-colors ${
                selected ? "border-chp-forest bg-green-50/60 ring-1 ring-chp-forest"
                  : disabled ? "border-stone-200" : "border-stone-200 hover:border-green-800"
              }`}>
              <div className="relative h-20 overflow-hidden rounded-lg bg-chp-sage">
                <Image src={item.image} alt="" fill sizes="90px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <button type="button" disabled={disabled} onClick={() => onToggle(item.id)}
                  aria-pressed={selected} aria-label={item.title}
                  className="flex w-full items-start justify-between gap-2 py-1 text-left text-sm leading-snug font-semibold text-chp-forest after:absolute after:inset-0 after:rounded-xl disabled:cursor-not-allowed disabled:text-stone-500">
                  {item.title}
                  <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                    selected ? "border-chp-forest bg-chp-forest text-white" : "border-stone-300 text-stone-600"
                  }`}>
                    {selected ? <Check size={14} /> : !disabled && <Plus size={13} />}
                  </span>
                </button>
                {item.detail && <p className="my-1 text-xs text-stone-600">{item.detail}</p>}
                <Link href={item.href} target="_blank" rel="noopener noreferrer" prefetch={false}
                  className="relative mt-1 inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-green-900/20 px-2.5 text-xs font-semibold text-chp-forest hover:bg-chp-forest hover:text-white">
                  View Details<span className="sr-only"> for {item.title} in a new tab</span>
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
