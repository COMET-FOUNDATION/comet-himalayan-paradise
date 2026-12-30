"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, MapPin } from "lucide-react";
import { BATCH_MINIMUM, MAX_ACTIVITIES_PER_DAY as limit, campNotesError, campQuote, photoIdError, transportError, type CampTransport } from "@/lib/campBookingRules";
import { stayNights, todayInIndia } from "@/lib/homestay";
import CampContact, { BookingDates, emptyContact, nextDate, participantsFor } from "./CampContact";
import ActivityPicker, { type Activity, type Selections, formatDate } from "./CampActivityPicker";
import CampStay, { pickupLabel, stayLabel } from "./CampStay";
import CampPayment, { BookingPlan, CampCost, TrekPayment, dailyRate } from "./CampPayment";
import { BookingReview } from "./BookingReview";

const CONTACT = 0, DATES = 1, SELECTION = 2, STAY = 3, REVIEW = 4;
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors disabled:opacity-60 max-[370px]:gap-1 max-[370px]:text-xs";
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

type Props = { activities: Activity[]; preview: boolean } & (
  | { kind: "camp"; initialActivityId?: string; notice?: string }
  | { kind: "trek"; initialSelectedTrekIds: string[] }
);

export default function BookingForm(props: Props) {
  const { activities, preview } = props;
  const trek = props.kind === "trek";
  const selectionTitle = trek ? "Treks & Trails Details" : "Camp Activities";
  const steps = ["Contact", "Dates", selectionTitle, "Stay Options", "Review and Payment"];
  const [data, setData] = useState(emptyContact);
  const [step, setStep] = useState(CONTACT);
  const nextLabel = ["Choose dates", trek ? "Choose treks" : "Choose activities", steps[STAY], steps[REVIEW]][step];
  const submitLabel = preview ? "Finish preview" : trek ? "Send trek enquiry" : "Request booking";
  const [trekIds, setTrekIds] = useState(trek ? props.initialSelectedTrekIds : []);
  const [stay, setStay] = useState("");
  const [extra, setExtra] = useState("");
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

  const dates = trek ? [] : getDates(data.arrivalDate, data.departureDate);
  const nights = trek ? stayNights(data.arrivalDate, data.departureDate) : 0;
  const days = trek ? (nights ? nights + 1 : 0) : dates.length;
  const day = dates.includes(activeDay) ? activeDay : dates[0];
  const people = participantsFor(data);
  const total = people.adults + people.children;
  const when = !days ? "Choose dates" : days === 1 ? formatDate(data.arrivalDate)
    : `${formatDate(data.arrivalDate)} – ${formatDate(data.departureDate)}`;
  const selectedTreks = trek ? activities.filter((item) => trekIds.includes(item.id)) : [];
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

  function validateContact() {
    if (data.name.trim().length < 2) return setError("Please enter your full name.");
    const idError = photoIdError(data.photoIdType);
    if (idError) return setError(idError);
    if (trek && data.country.trim().length < 2) return setError("Enter your country.");
    if (data.phone.replace(/\D/g, "").length < 7 || (trek && !/^[+()\d\s.-]+$/.test(data.phone))) return setError("Please enter a valid mobile number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return setError("Please enter a valid email address.");
    if (!Number.isSafeInteger(total)) return setError("Enter a valid number of participants.");
    if (people.bookingType === "Group" && total < 2) {
      return setError("Enter at least two participants or choose Individual.");
    }
    if (people.bookingType === "Batch" && total < BATCH_MINIMUM) {
      return setError(`Batch bookings require at least ${BATCH_MINIMUM} participants.`);
    }
    if (people.organization === "") return setError("Please enter the organisation or institution name.");
    moveTo(DATES);
  }

  function confirmDates() {
    if (!days || data.arrivalDate < todayInIndia()) return setError("Choose valid dates starting today or later.");
    if (trek) return moveTo(SELECTION);
    if (!campQuote(total, dates.length)) return setError("Check your participant count and dates.");
    const kept = Object.fromEntries(Object.entries(selections).filter(([date]) => dates.includes(date)));
    if (props.initialActivityId && !preselected.current) {
      kept[dates[0]] = [props.initialActivityId];
      preselected.current = true;
    }
    setSelections(kept);
    setActiveDay(day);
    moveTo(SELECTION);
  }

  function toggle(id: string) {
    setError("");
    if (trek) {
      setTrekIds((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
      return;
    }
    setSelections((current) => {
      const ids = current[day] ?? [];
      if (ids.includes(id)) return { ...current, [day]: ids.filter((key) => key !== id) };
      return ids.length < limit ? { ...current, [day]: [...ids, id] } : current;
    });
  }

  function changeDays(delta: 1 | -1) {
    if (delta < 0 && dates.length < 2) return;
    const last = dates[dates.length - 1];
    const next = nextDate(last, delta);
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

  async function advance(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    if (step === CONTACT) return validateContact();
    if (step === DATES) return confirmDates();
    if (step === SELECTION) {
      if (trek && !trekIds.length) return setError("Choose at least one trek to continue.");
      return moveTo(STAY);
    }
    if (step === STAY) {
      const issue = transportError(transport);
      if (issue) return setError(issue);
      return moveTo(REVIEW);
    }
    if (step !== REVIEW || !transport) return;

    const notesError = campNotesError(requests) || (trek && campNotesError(extra));
    if (notesError) return setError(notesError);
    // Both services accept a fixed set of fields. Keep preferences in their existing
    // notes fields, separate from any reservation made through Homestay Booking.
    const accommodation = stay && `Stay preference: ${stayLabel(stay)}`;
    const payload = trek ? {
      selectedTreks: trekIds,
      arrivalDate: data.arrivalDate, departureDate: data.departureDate,
      fullName: data.name.trim(), email: data.email.trim(), mobile: data.phone.trim(),
      country: data.country.trim(), preferredContactMethod: data.preferredMethod,
      specialRequests: requests.trim(),
      additionalInformation: [
        `${people.bookingType} booking · ${people.adults} adults · ${people.children} children`,
        people.groupType, people.organization, people.ageGroups && `Age groups: ${people.ageGroups}`,
        `Age: ${data.age}`, data.city.trim() && `City: ${data.city.trim()}`,
        `Photo ID at check-in: ${data.photoIdType}`, accommodation,
        transport.needed ? `Pickup: ${pickupLabel(transport)}` : pickupLabel(transport),
        extra.trim(),
      ].filter(Boolean).join("\n"),
      consent: true,
    } : {
      mode: "activities", accommodation: null, arrivalDate: data.arrivalDate, departureDate: data.departureDate || null,
      dates, participants: people,
      transportation: transport,
      activitySelections: dates.map((date) => ({ date, activityIds: selections[date] ?? [] })),
      contact: {
        name: data.name.trim(), age: Number(data.age), phone: data.phone.trim(), email: data.email.trim(),
        city: city || null, preferredMethod: data.preferredMethod, photoIdType: data.photoIdType,
      },
      specialRequests: [accommodation, requests.trim()].filter(Boolean).join("\n") || null, termsAccepted: true,
    };
    if ((payload.specialRequests?.length ?? 0) > 4000 || (payload.additionalInformation?.length ?? 0) > 4000) {
      return setError("Please shorten your notes to leave space for booking details.");
    }
    const serialized = JSON.stringify(payload);
    if (retry.current.payload !== serialized) retry.current = { payload: serialized, key: crypto.randomUUID() };
    pending.current = true;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(trek ? "/api/trek-enquiries" : "/api/camp-bookings", {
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

  const itinerary = trek ? (
    <ul className="divide-y divide-stone-100 text-sm">
      {selectedTreks.map((item) => (
        <li key={item.id} className="py-3">
          <p className="font-semibold text-chp-forest">{item.title}</p>
          <p className="mt-1 text-stone-600">{item.detail}</p>
        </li>
      ))}
    </ul>
  ) : (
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
        {result.preview ? "Preview complete" : trek ? "Trek enquiry received" : "Booking request received"}
      </h1>
      <p className="mt-3 text-stone-600">
        {result.preview ? "Your plan passed validation. No payment, booking or message was sent."
          : `CHP will contact you by ${data.preferredMethod} to confirm availability and pricing. No payment has been taken.`}
      </p>
      {result.reference && <p className="mt-3 font-semibold">Reference · {result.reference}</p>}
      <div className="my-6 rounded-2xl border border-stone-200 bg-white px-6 py-4 text-left">
        <p className="font-semibold">{people.bookingType} · {total} {total === 1 ? "participant" : "participants"}</p>
        <p className="mt-2 text-sm text-stone-600">{when} · {stayLabel(stay)}</p>
        {itinerary}
        {!trek && <div className="border-t border-stone-200 pt-4"><CampCost count={total} days={days} /></div>}
        {transport?.needed && <p className="mt-3 text-sm text-stone-600">CHP will quote the pickup fare separately.</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button className={primary} onClick={() => window.location.reload()}>Start another request</button>
        <Link href={trek ? "/treks" : "/camp-activities"} className={secondary}>{trek ? "Treks & Trails" : "Camp activities"}</Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-chp-cream pt-16 pb-16 text-stone-800 [&_button:enabled]:cursor-pointer">
      <header className="relative isolate flex min-h-48 items-center overflow-hidden bg-chp-forest text-white sm:min-h-56 lg:min-h-[clamp(15rem,20vw,21rem)]">
        <Image src={trek ? "/images/treks/milam-glacier-valley-detail.webp" : "/images/camp-activities/holiday-camp-header-1.webp"} alt="" fill loading="eager" sizes="100vw"
          className="-z-20 object-cover object-[65%_61%] sm:object-[50%_51%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#081f1d]/90 via-[#122824]/55 to-transparent sm:via-[#122824]/35" />
        <div className="mx-auto w-full max-w-[75rem] px-5 py-8 sm:px-8">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#ffebc9] uppercase sm:text-xs">
            <MapPin size={15} aria-hidden /> CHP Enclave · Pithoragarh
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-tight drop-shadow-sm">
            {trek ? "Treks & Trails Booking" : "Holiday Camp Booking"}
          </h1>
          <p className="mt-2 text-sm font-medium drop-shadow-md sm:text-base">
            {trek ? "Plan one or more treks · CHP confirms pricing" : (
              <>{dailyRate} per person per day <span className="hidden sm:inline">· </span>
                <span className="block sm:inline">Food included · Transport extra</span></>
            )}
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
                  aria-label={title} className={`flex w-full min-w-0 flex-col items-center gap-1.5 text-[10px] leading-tight lg:w-auto font-semibold min-[370px]:text-[11px] sm:text-sm lg:flex-row lg:gap-2.5 ${
                    i > step ? "text-stone-500" : "text-chp-forest"
                  }`}>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs sm:size-8 sm:text-sm ${
                    i < step ? "bg-chp-forest text-white" : i === step ? "bg-chp-forest text-white ring-4 ring-chp-forest/10" : "border border-stone-300 bg-white/50"
                  }`}>{i < step ? <Check size={15} aria-hidden /> : i + 1}</span>
                  <span className="text-balance">
                    {trek && i === SELECTION ? <>Treks &amp; Trails<span className="hidden sm:inline"> Details</span></> : title}
                  </span>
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
            <form key={step} method="post" onSubmit={advance}>
              {step === CONTACT && (
                <>
                  {!trek && props.notice && <p className="mb-4 text-sm text-stone-700" role="status">{props.notice}</p>}
                  <CampContact data={data} preview={preview} trek={trek}
                    onChange={(next) => { setData(next); setError(""); }} />
                </>
              )}

              {step === DATES && (
                <BookingDates data={data} trek={trek} days={days}
                  onChange={(next) => { setData(next); setError(""); }} />
              )}

              {step === SELECTION && (
                <ActivityPicker activities={activities} chosen={trek ? trekIds : selections[day] ?? []} onToggle={toggle}
                  camp={trek ? undefined : { dates, selections, day, onDay: setActiveDay, onChangeDays: changeDays }} />
              )}

              {step === STAY && (
                <CampStay value={transport} stay={stay} onStay={setStay}
                  onChange={(next) => { setTransport(next); setError(""); }} />
              )}

              {step === REVIEW && transport && (
                <fieldset className="min-w-0" disabled={submitting}>
                  <BookingReview data={data} when={when} stay={stay} transport={transport}
                    selectionTitle={selectionTitle} itinerary={itinerary}
                    editContact={() => moveTo(CONTACT)} editDates={() => moveTo(DATES)}
                    editSelection={() => moveTo(SELECTION)} editStay={() => moveTo(STAY)}>
                    <label className="block font-medium">
                      Special requests (optional)
                      <textarea rows={2} maxLength={4000} value={requests} placeholder="Leave out ID numbers."
                        onChange={(e) => { setRequests(e.target.value); setError(""); }}
                        className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                    </label>
                    {trek && (
                      <label className="block font-medium">
                        Additional information (optional)
                        <textarea rows={2} maxLength={4000} value={extra} placeholder="Anything else about your trip"
                          onChange={(e) => { setExtra(e.target.value); setError(""); }}
                          className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                      </label>
                    )}
                  </BookingReview>
                  {trek ? <TrekPayment preview={preview} /> : <CampPayment count={total} days={days} preview={preview} />}
                </fieldset>
              )}

              <div className={`mt-6 border-t border-stone-200 bg-white pt-5 ${
                step === SELECTION ? "sticky bottom-0 z-10 pb-3" : ""
              }`}>
                {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {step > CONTACT && (
                    <button type="button" className={`${secondary} mr-auto max-sm:px-3`}
                      onClick={() => moveTo(step - 1)} disabled={submitting}>
                      <ArrowLeft size={16} aria-hidden /> Back
                    </button>
                  )}
                  <button type="submit" disabled={submitting}
                    className={`${primary} max-sm:px-3 ${step === CONTACT ? "w-full sm:w-auto" : ""}`}>
                    {step === REVIEW ? (
                      <>{submitting ? "Submitting…" : submitLabel}
                        <Check size={16} aria-hidden /></>
                    ) : (
                      <>{nextLabel} <ArrowRight size={16} aria-hidden /></>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          <BookingPlan count={total} days={days} type={people.bookingType} when={when}
            trekCount={trek ? trekIds.length : undefined}>
            {(trek ? trekIds.length > 0 : step === SELECTION) && (
              <div className="mt-5 border-t border-stone-200">{itinerary}</div>
            )}
          </BookingPlan>
        </div>
      </div>
    </div>
  );
}
