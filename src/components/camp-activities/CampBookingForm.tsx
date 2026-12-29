"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, MapPin, Pencil } from "lucide-react";
import { BATCH_MINIMUM, MAX_ACTIVITIES_PER_DAY as limit, campNotesError, campQuote, photoIdError, transportError, type CampTransport } from "@/lib/campBookingRules";
import { todayInIndia } from "@/lib/homestay";
import CampContact, { emptyContact, participantsFor } from "./CampContact";
import CampActivityPicker, { type Activity, type Selections, formatDate } from "./CampActivityPicker";
import CampStay, { pickupLabel } from "./CampStay";
import CampPayment, { CampCost, CampPlan, dailyRate } from "./CampPayment";

const steps = ["Contact Details", "Activities", "Stay & Transportation", "Review", "Payment"] as const;
const shortLabels = ["Contact", "Activities", "Stay & travel", "Review", "Payment"];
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

type Props = {
  activities: Activity[];
  initialActivityId?: string;
  notice?: string;
  preview: boolean;
};

export default function CampBookingForm({ activities, initialActivityId, notice, preview }: Props) {
  const [data, setData] = useState(() => preview ? { ...emptyContact, photoIdType: "Aadhaar" } : emptyContact);
  const [step, setStep] = useState(0);
  const currentStep = steps[step];
  const [transport, setTransport] = useState<CampTransport | null>(null);
  const city = [data.city.trim(), data.country.trim()].filter(Boolean).join(", ");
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
    const idError = photoIdError(data.photoIdType);
    if (idError) return setError(idError);
    if (data.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return setError("Please enter a valid email address.");
    if (people.bookingType === "Group" && (total < 2 || !Number.isSafeInteger(total))) {
      return setError("Enter at least two participants or choose Individual.");
    }
    if (people.bookingType === "Batch" && total < BATCH_MINIMUM) {
      return setError(`Batch bookings require at least ${BATCH_MINIMUM} participants.`);
    }
    if (people.organization === "") return setError("Please enter the organisation or institution name.");
    if (!dates.length || dates[0] < todayInIndia()) return setError("Choose valid camp dates starting today or later.");

    if (!campQuote(total, dates.length)) return setError("Check your participant count and dates.");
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
    if (delta < 0 && dates.length < 2) return;
    const last = dates[dates.length - 1];
    const next = new Date(Date.parse(last) + delta * oneDay).toISOString().slice(0, 10);
    if (!getDates(data.arrivalDate, next).length) return setError("Check the last day of your visit.");
    setError("");
    if (!campQuote(total, dates.length + delta)) return setError("Check your participant count and dates.");
    setData({ ...data, departureDate: next === data.arrivalDate ? "" : next });
    if (delta < 0) {
      const kept = { ...selections };
      delete kept[last];
      setSelections(kept);
    }
    setActiveDay(next);
  }

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issue = transportError(transport);
    if (issue) return setError(issue);
    moveTo(3);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const notesError = campNotesError(requests);
    if (notesError) return setError(notesError);
    if (currentStep === "Review") return moveTo(4);
    if (currentStep !== "Payment" || !transport) return;
    const payload = {
      mode: "activities", accommodation: null, arrivalDate: data.arrivalDate, departureDate: data.departureDate || null,
      dates, participants: people,
      transportation: transport,
      activitySelections: dates.map((date) => ({ date, activityIds: selections[date] ?? [] })),
      contact: {
        name: data.name.trim(), age: Number(data.age), phone: data.phone.trim(), email: data.email.trim(),
        city: city || null, preferredMethod: "WhatsApp", photoIdType: data.photoIdType,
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
      if (!response.ok || !(preview ? answer?.preview : answer?.reference)) {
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
        {result.preview ? "Your plan passed validation. No payment, booking or message was sent."
          : "CHP will contact you on WhatsApp to confirm availability and share deposit instructions. No payment has been taken."}
      </p>
      {result.reference && <p className="mt-3 font-semibold">Reference · {result.reference}</p>}
      <div className="my-6 rounded-2xl border border-stone-200 bg-white px-6 py-4 text-left">
        <p className="font-semibold">{people.bookingType} · {total} {total === 1 ? "participant" : "participants"}</p>
        {itinerary}
        <div className="border-t border-stone-200 pt-4"><CampCost count={total} days={dates.length} /></div>
        {transport?.needed && <p className="mt-3 text-sm text-stone-600">CHP will quote the pickup fare separately.</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button className={primary} onClick={() => window.location.reload()}>Start another request</button>
        <Link href="/camp-activities" className={secondary}>Camp activities</Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-chp-cream pt-16 pb-16 text-stone-800 [&_button:enabled]:cursor-pointer">
      <header className="relative isolate flex min-h-48 items-center overflow-hidden bg-chp-forest text-white sm:min-h-56 lg:min-h-[clamp(15rem,20vw,21rem)]">
        <Image src="/images/camp-activities/holiday-camp-header-1.webp" alt="" fill loading="eager" sizes="100vw"
          className="-z-20 object-cover object-[65%_61%] sm:object-[50%_51%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#081f1d]/90 via-[#122824]/55 to-transparent sm:via-[#122824]/35" />
        <div className="mx-auto w-full max-w-[75rem] px-5 py-8 sm:px-8">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#ffebc9] uppercase sm:text-xs">
            <MapPin size={15} aria-hidden /> CHP Enclave · Pithoragarh
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-tight drop-shadow-sm">Holiday Camp Booking</h1>
          <p className="mt-2 text-sm font-medium drop-shadow-md sm:text-base">
            {dailyRate} per person per day <span className="hidden sm:inline">· </span>
            <span className="block sm:inline">Food included · Transport extra</span>
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[75rem] px-3 sm:px-8">
        <nav aria-label="Booking progress" ref={progress} tabIndex={-1}
          className="scroll-mt-16 py-5 focus:outline-none sm:py-7">
          <ol className="flex items-start justify-between lg:items-center">
            {steps.map((title, i) => (
              <li key={title} aria-current={step === i ? "step" : undefined}
                className={`relative flex min-w-0 flex-1 justify-center lg:items-center lg:justify-start ${i < steps.length - 1 ? "lg:flex-auto" : "lg:flex-none"}`}>
                <button type="button" disabled={i >= step || submitting} onClick={() => moveTo(i)}
                  aria-label={title} className={`flex flex-col items-center gap-1.5 text-[10px] font-semibold min-[370px]:text-[11px] sm:text-sm lg:flex-row lg:gap-2.5 ${
                    i > step ? "text-stone-500" : "text-chp-forest"
                  }`}>
                  <span className={`grid size-7 place-items-center rounded-full text-xs sm:size-8 sm:text-sm ${
                    i < step ? "bg-chp-forest text-white" : i === step ? "bg-chp-forest text-white ring-4 ring-chp-forest/10" : "border border-stone-300 bg-white/50"
                  }`}>{i < step ? <Check size={15} aria-hidden /> : i + 1}</span>
                  <span className="hidden sm:block">{title}</span><span className="sm:hidden">{shortLabels[i]}</span>
                </button>
                {i < steps.length - 1 && (
                  <span aria-hidden className={`absolute top-3.5 left-[calc(50%+1.375rem)] h-px w-[calc(100%-2.75rem)] sm:top-4 lg:static lg:mx-5 lg:w-auto lg:grow ${i < step ? "bg-chp-forest" : "bg-stone-300"}`} />
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] xl:gap-8 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 sm:p-7 lg:p-8">
            {currentStep === "Contact Details" && notice && <p className="mb-4 text-sm text-stone-700" role="status">{notice}</p>}

            {currentStep === "Contact Details" && (
              <form method="post" onSubmit={chooseActivities} id="contact-details">
                <CampContact preview={preview} data={data} onChange={(next) => { setData(next); setError(""); }} />
              </form>
            )}

            {currentStep === "Activities" && (
              <CampActivityPicker activities={activities} dates={dates} selections={selections} day={day}
                onDay={setActiveDay} onChangeDays={changeDays} onToggle={toggle} />
            )}

            {currentStep === "Stay & Transportation" && (
              <form id="camp-stay" onSubmit={review}>
                <CampStay value={transport} onChange={(next) => { setTransport(next); setError(""); }} />
              </form>
            )}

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
                      <p>{data.name} · Age {data.age}{city && ` · ${city}`}</p>
                      <p>{data.phone} · {data.email}</p>
                      <p>Contact via WhatsApp</p>
                      <p>Photo ID at check-in · {data.photoIdType}</p>
                    </div>
                  </div>
                  <div className="space-y-1 pb-5 [overflow-wrap:anywhere]">
                    <h3 className="mb-2 text-base font-semibold text-chp-forest">
                      {people.bookingType} booking · {total} {total === 1 ? "participant" : "participants"}
                    </h3>
                    {people.bookingType === "Batch" && <p className="font-semibold text-chp-forest">Priority · Entire batch</p>}
                    {people.groupType && <p>{people.groupType} · {people.adults} adults · {people.children} children</p>}
                    {people.organization && <p>{people.organization}</p>}
                    {people.ageGroups && <p>Age groups · {people.ageGroups}</p>}
                  </div>
                  {transport && (
                    <div className="pb-5">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-chp-forest">Stay & Transportation</h3>
                        <button type="button" onClick={() => moveTo(2)} className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4">
                          <Pencil size={13} aria-hidden /> Edit travel
                        </button>
                      </div>
                      <p className="[overflow-wrap:anywhere]">{transport.needed && "Boarding point · "}{pickupLabel(transport)}</p>
                      {transport.needed && <p className="mt-1 text-stone-600">Pickup costs extra. CHP will confirm the fare separately.</p>}
                      <p className="mt-1 text-stone-600">Accommodation booked separately.</p>
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-chp-forest">Activities by day</h3>
                      <button type="button" onClick={() => moveTo(1)} className="font-medium underline underline-offset-4">Edit activities</button>
                    </div>
                    {itinerary}
                  </div>
                </div>
                <div className="mt-4 rounded-xl bg-[#f0f6f2] p-4 lg:hidden"><CampCost count={total} days={dates.length} /></div>
                <label className="mt-5 block text-sm font-medium">
                  Special requests (optional)
                  <textarea rows={3} maxLength={4000} value={requests} disabled={submitting} placeholder="Leave out ID numbers."
                    onChange={(e) => { setRequests(e.target.value); setError(""); }} className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                </label>
              </form>
            )}

            {currentStep === "Payment" && (
              <form id="camp-payment" onSubmit={submit}>
                <CampPayment count={total} days={dates.length} preview={preview} />
              </form>
            )}

            {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
            <div className={`mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-stone-200 bg-white pt-5 ${
              currentStep === "Activities" ? "sticky bottom-0 z-10 pb-3" : ""
            }`}>
              {step > 0 && <button type="button" className={`${secondary} mr-auto max-sm:px-3`} onClick={() => moveTo(step - 1)} disabled={submitting}>
                <ArrowLeft size={16} aria-hidden /> Back
              </button>}
              {currentStep === "Contact Details" && <button type="submit" form="contact-details" className={`${primary} w-full sm:w-auto`}>
                Choose activities <ArrowRight size={16} aria-hidden />
              </button>}
              {currentStep === "Activities" && (
                <button type="button" onClick={() => moveTo(2)} className={`${primary} max-sm:px-3`}>
                  Stay & travel <ArrowRight size={16} aria-hidden />
                </button>
              )}
              {currentStep === "Stay & Transportation" && (
                <button type="submit" form="camp-stay" className={`${primary} max-sm:px-3`}>
                  Review booking <ArrowRight size={16} aria-hidden />
                </button>
              )}
              {currentStep === "Review" && (
                <button type="submit" form="camp-review" disabled={submitting} className={`${primary} max-sm:px-3`}>
                  Continue to payment
                </button>
              )}
              {currentStep === "Payment" && (
                <button type="submit" form="camp-payment" disabled={submitting} className={`${primary} max-sm:px-3`}>
                  {submitting ? "Submitting…" : preview ? "Finish preview" : "Request booking"} <Check size={16} aria-hidden />
                </button>
              )}
            </div>
          </div>

          <CampPlan count={total} days={dates.length} type={people.bookingType} when={when}>
            {currentStep === "Activities" && <div className="mt-5 border-t border-stone-200">{itinerary}</div>}
          </CampPlan>
        </div>
      </div>
    </div>
  );
}
