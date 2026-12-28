"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, ExternalLink, MapPin, TentTree, UsersRound } from "lucide-react";
import { MAX_ACTIVITIES_PER_DAY as limit } from "@/lib/campBookingRules";
import { todayInIndia } from "@/lib/homestay";
import CampContact, { emptyContact, participantsFor } from "./CampContact";
import CampActivityPicker, { type Activity, type Selections, formatDate } from "./CampActivityPicker";

const steps = ["Contact", "Activities", "Stay", "Review"] as const;
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors disabled:opacity-60";
const primary = `${button} bg-chp-forest text-white hover:bg-green-900`;
const secondary = `${button} border border-stone-200 text-chp-forest hover:bg-stone-50`;
const oneDay = 86_400_000;

function getDates(start: string, end: string) {
  if (!start || !/^\d{4}-\d{2}-\d{2}$/.test(start) || (end && !/^\d{4}-\d{2}-\d{2}$/.test(end))) return [];
  const first = Date.parse(start);
  const length = (Date.parse(end || start) - first) / oneDay + 1;
  // A date and its selection record use at least 50 bytes of the 64 KB request.
  if (!Number.isInteger(length) || length < 1 || length > 64000 / 50) return [];
  return Array.from({ length }, (_, i) => new Date(first + i * oneDay).toISOString().slice(0, 10));
}

function Stay() {
  return (
    <section aria-labelledby="stay-heading" className="py-3 sm:py-5">
      <h2 id="stay-heading" className="font-serif text-3xl text-chp-forest">Accommodation</h2>
      <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
        Please visit{" "}
        <Link href="/bookings/cottage" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-chp-forest hover:text-green-800">
          <span className="underline underline-offset-4">Homestay Booking.</span>
          <ExternalLink size={15} aria-hidden />
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
      </p>
    </section>
  );
}

type Props = {
  activities: Activity[];
  initialActivityId?: string;
  notice?: string;
  preview: boolean;
};

export default function CampBookingForm({ activities, initialActivityId, notice, preview }: Props) {
  const [data, setData] = useState(emptyContact);
  const [step, setStep] = useState(0);
  const currentStep = steps[step];
  const [activeDay, setActiveDay] = useState("");
  const [selections, setSelections] = useState<Selections>({});
  const [requests, setRequests] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ reference?: string; preview?: boolean } | null>(null);
  const retry = useRef({ payload: "", key: "" });
  const pending = useRef(false);
  const progress = useRef<HTMLElement>(null);
  const preselected = useRef(false);

  const dates = getDates(data.arrivalDate, data.departureDate);
  const day = dates.includes(activeDay) ? activeDay : dates[0];
  const people = participantsFor(data);
  const total = people.adults + people.children;
  const when = dates.length === 0 ? "Choose dates" : dates.length === 1 ? formatDate(dates[0])
    : `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`;
  const names = (date: string) => activities.filter((item) => selections[date]?.includes(item.id)).map((item) => item.title);

  function moveTo(next: number) {
    if (pending.current) return;
    setStep(next);
    setError("");
    requestAnimationFrame(() => {
      progress.current?.focus({ preventScroll: true });
      progress.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function chooseActivities(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (data.name.trim().length < 2) return setError("Please enter your full name.");
    if (data.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return setError("Please enter a valid email address.");
    if (people.bookingType === "Group" && (total < 2 || !Number.isSafeInteger(total))) {
      return setError("Enter at least two participants or choose Individual.");
    }
    if (people.organization === "") return setError("Please enter the organisation or institution name.");
    if (!dates.length || dates[0] < todayInIndia()) return setError("Choose valid camp dates starting today or later.");

    const kept = Object.fromEntries(Object.entries(selections).filter(([date]) => dates.includes(date)));
    if (initialActivityId && !preselected.current) {
      kept[dates[0]] = [initialActivityId];
      preselected.current = true;
    }
    setSelections(kept);
    setActiveDay(day);
    moveTo(1);
  }

  function toggle(id: string) {
    setSelections((current) => {
      const ids = current[day] ?? [];
      if (ids.includes(id)) return { ...current, [day]: ids.filter((key) => key !== id) };
      return ids.length < limit ? { ...current, [day]: [...ids, id] } : current;
    });
  }

  function changeDays(delta: 1 | -1) {
    const last = dates[dates.length - 1];
    const next = new Date(Date.parse(last) + delta * oneDay).toISOString().slice(0, 10);
    if (!getDates(data.arrivalDate, next).length) return setError("Check the last day of your visit.");
    setError("");
    setData({ ...data, departureDate: next === data.arrivalDate ? "" : next });
    if (delta < 0) {
      const kept = { ...selections };
      delete kept[last];
      setSelections(kept);
    }
    setActiveDay(next);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const payload = {
      mode: "activities", accommodation: null, arrivalDate: data.arrivalDate, departureDate: data.departureDate || null,
      dates, participants: people,
      activitySelections: dates.map((date) => ({ date, activityIds: selections[date] ?? [] })),
      contact: {
        name: data.name.trim(), age: Number(data.age), phone: data.phone.trim(), email: data.email.trim(),
        city: data.city.trim() || null, preferredMethod: data.preferredMethod, aadhaarLast4: data.aadhaarLast4 || null,
      },
      specialRequests: requests.trim() || null, termsAccepted: true,
    };
    const serialized = JSON.stringify(payload);
    if (retry.current.payload !== serialized) retry.current = { payload: serialized, key: crypto.randomUUID() };
    pending.current = true;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/camp-bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, idempotencyKey: retry.current.key }),
      });
      const answer = await response.json().catch(() => null);
      if (!response.ok || !(answer?.reference || answer?.preview)) {
        throw new Error(answer?.message || "We couldn’t confirm your request. Please try again.");
      }
      setResult(answer);
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please check your connection and try again.");
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  const itinerary = (
    <ol className="divide-y divide-stone-100">
      {dates.map((date, index) => {
        const items = names(date);
        return (
          <li key={date} className="py-3 text-sm">
            <div className="flex items-center justify-between gap-3 font-semibold text-chp-forest">
              <span>Day {index + 1} · {formatDate(date)}</span>
              <span className="shrink-0">{items.length} of {limit}</span>
            </div>
            <p className="mt-1 leading-relaxed text-stone-600">{items.join(", ") || "No activities selected"}</p>
          </li>
        );
      })}
    </ol>
  );

  if (result) return (
    <section className="mx-auto max-w-xl px-5 pt-32 pb-24 text-center" role="status">
      <CheckCircle2 size={42} className="mx-auto text-chp-forest" aria-hidden />
      <h1 className="mt-5 font-serif text-4xl text-chp-forest">
        {result.preview ? "Preview complete" : "Booking request received"}
      </h1>
      <p className="mt-3 text-stone-600">
        {result.preview ? "Your details passed validation. No booking was saved or sent to CHP."
          : "CHP will contact you to confirm the dates and activities."}
      </p>
      {result.reference && <p className="mt-3 font-semibold">Reference · {result.reference}</p>}
      <div className="my-6 rounded-2xl border border-stone-200 bg-white px-6 py-4 text-left">
        <p className="font-semibold">{people.bookingType} · {total} {total === 1 ? "participant" : "participants"}</p>
        {itinerary}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button className={primary} onClick={() => window.location.reload()}>Start another request</button>
        <Link href="/camp-activities" className={secondary}>Camp activities</Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-chp-cream pt-16 pb-16 text-stone-800">
      <header className="relative isolate flex min-h-44 items-center overflow-hidden bg-chp-forest text-white sm:min-h-56 lg:min-h-60">
        <Image src="https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/38f2e4c5-2d33-48f0-9695-8f607faf69d8-scaled-holiday-camp-header-1.webp"
          alt="" fill loading="eager" sizes="100vw" className="-z-20 object-cover object-[57%_58%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0c271f]/90 via-[#0c271f]/55 to-black/10 sm:via-[#0c271f]/30" />
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-orange-100 uppercase sm:text-xs">
            <MapPin size={15} aria-hidden /> CHP Enclave · Pithoragarh
          </p>
          <h1 className="mt-3 font-serif text-[clamp(1.8rem,7.5vw,3.5rem)] leading-tight drop-shadow-sm">Holiday Camp Booking</h1>
          <p className="mt-2 text-sm font-medium sm:text-base">Choose up to {limit} activities per day.</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <nav aria-label="Booking progress" ref={progress} tabIndex={-1}
          className="scroll-mt-16 py-5 focus:outline-none sm:py-7">
          <ol className="grid grid-cols-4 sm:flex sm:items-center sm:gap-4">
            {steps.map((title, i) => (
              <li key={title} aria-current={step === i ? "step" : undefined}
                className={`relative flex items-center justify-center sm:gap-4 ${i < steps.length - 1 ? "sm:grow" : ""}`}>
                <button type="button" disabled={i >= step || submitting} onClick={() => moveTo(i)}
                  className={`flex flex-col items-center gap-1.5 text-xs font-semibold sm:flex-row sm:gap-2.5 sm:text-sm ${
                    i > step ? "text-stone-500" : "text-chp-forest"
                  }`}>
                  <span className={`grid size-6 place-items-center rounded-full text-xs sm:size-8 sm:text-sm ${
                    i <= step ? "bg-chp-forest text-white" : "border border-stone-300"
                  }`}>{i < step ? <Check size={15} aria-hidden /> : i + 1}</span>
                  {title}
                </button>
                {i < steps.length - 1 && (
                  <span aria-hidden className={`absolute top-3 left-[calc(50%+1.125rem)] h-px w-[calc(100%-2.25rem)] sm:static sm:w-auto sm:grow ${i < step ? "bg-chp-forest" : "bg-stone-300"}`} />
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 sm:p-7">
            {preview && <p className="mb-5 border-l-2 border-chp-orange pl-3 text-sm text-stone-600">
              <strong className="text-chp-forest">Preview</strong> · Use sample details. Camp requests won’t be saved.
            </p>}
            {currentStep === "Contact" && notice && <p className="mb-4 text-sm text-stone-700" role="status">{notice}</p>}

            {currentStep === "Contact" && (
              <form onSubmit={chooseActivities} id="contact-details">
                <CampContact data={data} onChange={(next) => { setData(next); setError(""); }} />
              </form>
            )}

            {currentStep === "Activities" && (
              <CampActivityPicker activities={activities} dates={dates} selections={selections} day={day}
                onDay={setActiveDay} onChangeDays={changeDays} onToggle={toggle} />
            )}

            {currentStep === "Stay" && <Stay />}

            {currentStep === "Review" && (
              <form id="camp-review" onSubmit={submit}>
                <h2 className="font-serif text-3xl text-chp-forest">Review your request</h2>
                <div className="mt-6 space-y-5 divide-y divide-stone-200 text-sm">
                  <div className="pb-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-chp-forest">Contact details</h3>
                      <button type="button" onClick={() => moveTo(0)} className="font-medium underline underline-offset-4">Edit details</button>
                    </div>
                    <div className="mt-2 space-y-1 text-stone-700 [overflow-wrap:anywhere]">
                      <p>{data.name} · Age {data.age}{data.city.trim() && ` · ${data.city.trim()}`}</p>
                      <p>{data.phone} · {data.email}</p>
                      <p>Preferred contact · {data.preferredMethod}</p>
                      {data.aadhaarLast4 && <p>Aadhaar · Last four digits provided</p>}
                    </div>
                  </div>
                  <div className="space-y-1 pb-5 [overflow-wrap:anywhere]">
                    <h3 className="mb-2 text-base font-semibold text-chp-forest">
                      {people.bookingType} booking · {total} {total === 1 ? "participant" : "participants"}
                    </h3>
                    {people.groupType && <p>{people.groupType} · {people.adults} adults · {people.children} children</p>}
                    {people.organization && <p>{people.organization}</p>}
                    {people.ageGroups && <p>Age groups · {people.ageGroups}</p>}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-chp-forest">Activities by day</h3>
                      <button type="button" onClick={() => moveTo(1)} className="font-medium underline underline-offset-4">Edit activities</button>
                    </div>
                    {itinerary}
                  </div>
                </div>
                <label className="mt-5 block text-sm font-medium">
                  Special requests (optional)
                  <textarea rows={3} maxLength={4000} value={requests} disabled={submitting}
                    onChange={(e) => setRequests(e.target.value)} className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                </label>
                <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed">
                  <input type="checkbox" name="termsAccepted" required disabled={submitting}
                    className="mt-0.5 size-5 shrink-0 accent-chp-forest" />
                  I understand that CHP needs to confirm my camp dates and activities.
                </label>
              </form>
            )}

            {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
            <div className={`mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-stone-200 bg-white pt-5 ${
              currentStep === "Activities" ? "sticky bottom-0 z-10 pb-3" : ""
            }`}>
              {step > 0 && <button type="button" className={`${secondary} mr-auto max-sm:px-3`} onClick={() => moveTo(step - 1)} disabled={submitting}>
                <ArrowLeft size={16} aria-hidden /> Back
              </button>}
              {currentStep === "Contact" && <button type="submit" form="contact-details" className={`${primary} w-full sm:w-auto`}>
                Choose activities <ArrowRight size={16} aria-hidden />
              </button>}
              {(currentStep === "Activities" || currentStep === "Stay") && (
                <button type="button" onClick={() => moveTo(step + 1)} className={`${primary} max-sm:px-3`}>
                  {currentStep === "Activities" ? "Continue to Stay" : "Review booking"}
                  <ArrowRight size={16} aria-hidden />
                </button>
              )}
              {currentStep === "Review" && <button type="submit" form="camp-review" disabled={submitting} className={`${primary} max-sm:px-3`}>
                {submitting ? "Submitting…" : "Submit My Booking"}
              </button>}
            </div>
          </div>

          <aside className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 lg:block">
            <h2 className="flex items-center gap-2.5 font-serif text-2xl text-chp-forest"><TentTree size={24} aria-hidden /> Your camp plan</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="flex items-center gap-2 text-stone-500"><UsersRound size={16} aria-hidden /> Booking type</dt>
                <dd className="mt-1 font-semibold">{people.bookingType} · {total} {total === 1 ? "participant" : "participants"}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-stone-500"><CalendarDays size={16} aria-hidden /> Camp dates</dt>
                <dd className="mt-1 font-semibold">{when}</dd>
              </div>
            </dl>
            {currentStep === "Activities" && <div className="mt-5 border-t border-stone-200">{itinerary}</div>}
          </aside>
        </div>
      </div>
    </div>
  );
}
