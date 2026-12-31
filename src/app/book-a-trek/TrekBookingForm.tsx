"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, MapPin, Pencil } from "lucide-react";
import { BATCH_MINIMUM, campNotesError, photoIdError, transportError, type CampTransport } from "@/lib/campBookingRules";
import { todayInIndia, stayNights } from "@/lib/homestay";
import CampContact, { emptyContact, participantsFor } from "@/components/camp-activities/CampContact";
import { formatDate } from "@/components/camp-activities/CampActivityPicker";
import CampStay, { pickupLabel } from "@/components/camp-activities/CampStay";
import { TrekPicker, type TrekChoice } from "./TrekPicker";
import { TrekPayment, TrekPlan } from "./TrekSummary";

const steps = ["Contact Details", "Treks & Trails", "Stay & Transportation", "Review and Payment"] as const;
const shortLabels = ["Contact", "Treks & Trails", "Stay & travel", "Review & payment"];
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors disabled:opacity-60";
const primary = `${button} bg-chp-forest text-white hover:bg-green-900`;
const secondary = `${button} border border-stone-200 text-chp-forest hover:bg-stone-50`;

type Props = {
  treks: TrekChoice[];
  initialSelectedTrekIds: string[];
  preview: boolean;
};

export function TrekBookingForm({ treks, initialSelectedTrekIds, preview }: Props) {
  const [data, setData] = useState(emptyContact);
  const [method, setMethod] = useState("WhatsApp");
  const [selectedIds, setSelectedIds] = useState(initialSelectedTrekIds);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [step, setStep] = useState(0);
  const currentStep = steps[step];
  const [transport, setTransport] = useState<CampTransport | null>(null);
  const city = [data.city.trim(), data.country.trim()].filter(Boolean).join(", ");
  const [requests, setRequests] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ reference?: string; preview?: boolean } | null>(null);
  const retry = useRef({ payload: "", key: "" });
  const pending = useRef(false);
  const progress = useRef<HTMLElement>(null);

  const selectedTreks = treks.filter(({ id }) => selectedIds.includes(id));
  const people = participantsFor(data);
  const total = people.adults + people.children;
  const nights = stayNights(data.arrivalDate, data.departureDate);
  const when = nights ? `${formatDate(data.arrivalDate)} – ${formatDate(data.departureDate)}` : "Choose dates";

  function moveTo(next: number) {
    if (pending.current) return;
    setStep(next);
    setError("");
    requestAnimationFrame(() => {
      progress.current?.focus({ preventScroll: true });
      progress.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }

  function chooseTreks(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (data.name.trim().length < 2) return setError("Please enter your full name.");
    const idError = photoIdError(data.photoIdType);
    if (idError) return setError(idError);
    if (data.phone.replace(/\D/g, "").length < 7 || !/^[+()\d\s.-]+$/.test(data.phone)) {
      return setError("Please enter a valid mobile number.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return setError("Please enter a valid email address.");
    if (data.country.trim().length < 2) return setError("Please enter your country.");
    if (!Number.isSafeInteger(total)) return setError("Please check the participant count.");
    if (people.bookingType === "Group" && total < 2) {
      return setError("Enter at least two participants or choose Individual.");
    }
    if (people.bookingType === "Batch" && total < BATCH_MINIMUM) {
      return setError(`Batch bookings require at least ${BATCH_MINIMUM} participants.`);
    }
    if (people.organization === "") return setError("Please enter the organisation or institution name.");
    if (!nights || data.arrivalDate < todayInIndia()) {
      return setError("Choose an arrival date from today onwards and a later departure date.");
    }
    moveTo(1);
  }

  function toggleTrek(id: string) {
    setError("");
    setSelectedIds((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  }

  function chooseStay() {
    if (!selectedIds.length) return setError("Choose at least one trek to continue.");
    moveTo(2);
  }

  function review(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const issue = transportError(transport);
    if (issue) return setError(issue);
    moveTo(3);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || currentStep !== "Review and Payment" || !transport) return;
    const notesError = campNotesError(requests) || campNotesError(additionalInfo);
    if (notesError) return setError("Leave ID numbers out of your notes. Show your ID at check-in.");

    // The trek service accepts party and transport details in the enquiry notes.
    const additionalInformation = [
      `${people.bookingType} booking · ${people.adults} adults · ${people.children} children`,
      people.groupType, people.organization, people.ageGroups && `Age groups: ${people.ageGroups}`,
      `Age: ${data.age}`, data.city.trim() && `City: ${data.city.trim()}`,
      `Photo ID at check-in: ${data.photoIdType}`,
      transport.needed ? `Pickup: ${pickupLabel(transport)}` : pickupLabel(transport),
      additionalInfo.trim(),
    ].filter(Boolean).join("\n");
    if (additionalInformation.length > 4000) return setError("Please shorten the additional information.");
    const payload = {
      selectedTreks: selectedIds,
      arrivalDate: data.arrivalDate,
      departureDate: data.departureDate,
      fullName: data.name.trim(),
      email: data.email.trim(),
      mobile: data.phone.trim(),
      country: data.country.trim(),
      preferredContactMethod: method,
      specialRequests: requests.trim(),
      additionalInformation,
      consent: true,
    };
    const serialized = JSON.stringify(payload);
    if (retry.current.payload !== serialized) retry.current = { payload: serialized, key: crypto.randomUUID() };
    pending.current = true;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/trek-enquiries", {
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
    <ul className="divide-y divide-stone-100 text-sm">
      {selectedTreks.map((item) => (
        <li key={item.id} className="py-3">
          <p className="font-semibold text-chp-forest">{item.name}</p>
          <p className="mt-1 text-stone-600">{item.duration} · {item.difficulty}</p>
        </li>
      ))}
    </ul>
  );

  if (result) return (
    <section className="mx-auto max-w-xl px-5 pt-32 pb-24 text-center" role="status">
      <CheckCircle2 size={42} className="mx-auto text-chp-forest" aria-hidden />
      <h1 className="mt-5 font-serif text-4xl text-chp-forest">
        {result.preview ? "Preview complete" : "Trek enquiry received"}
      </h1>
      <p className="mt-3 text-stone-600">
        {result.preview ? "Your plan passed validation. No payment, booking or message was sent."
          : `CHP will contact you by ${method} to confirm availability and pricing. No payment has been taken.`}
      </p>
      {result.reference && <p className="mt-3 font-semibold">Reference · {result.reference}</p>}
      <div className="my-6 rounded-2xl border border-stone-200 bg-white px-6 py-4 text-left">
        <p className="font-semibold">{people.bookingType} · {total} {total === 1 ? "participant" : "participants"}</p>
        <p className="mt-1 text-sm text-stone-600">{when}</p>
        {itinerary}
        {transport?.needed && <p className="mt-3 text-sm text-stone-600">CHP will quote the pickup fare separately.</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button className={primary} onClick={() => window.location.reload()}>Start another request</button>
        <Link href="/treks" className={secondary}>Treks &amp; Trails</Link>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-chp-cream pt-16 pb-16 text-stone-800 [&_button:enabled]:cursor-pointer">
      <header className="relative isolate flex min-h-48 items-center overflow-hidden bg-chp-forest text-white sm:min-h-56 lg:min-h-[clamp(15rem,20vw,21rem)]">
        <Image src="/images/treks/milam-glacier-valley-detail.webp" alt="" fill loading="eager" sizes="100vw"
          className="-z-20 object-cover object-[65%_61%] sm:object-[50%_51%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#081f1d]/90 via-[#122824]/55 to-transparent sm:via-[#122824]/35" />
        <div className="mx-auto w-full max-w-[75rem] px-5 py-8 sm:px-8">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#ffebc9] uppercase sm:text-xs">
            <MapPin size={15} aria-hidden /> CHP Enclave · Pithoragarh
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.65rem)] leading-tight drop-shadow-sm">Treks &amp; Trails Booking</h1>
          <p className="mt-2 text-sm font-medium drop-shadow-md sm:text-base">
            Plan one or more treks · CHP confirms pricing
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
            {currentStep === "Contact Details" && (
              <form method="post" onSubmit={chooseTreks} id="trek-contact">
                <CampContact preview={preview} data={data} trek={{ method, onMethodChange: setMethod }}
                  onChange={(next) => { setData(next); setError(""); }} />
              </form>
            )}

            {currentStep === "Treks & Trails" && (
              <TrekPicker treks={treks} chosen={selectedIds} onToggle={toggleTrek} />
            )}

            {currentStep === "Stay & Transportation" && (
              <form id="trek-stay" onSubmit={review}>
                <CampStay trek value={transport} onChange={(next) => { setTransport(next); setError(""); }} />
              </form>
            )}

            {currentStep === "Review and Payment" && (
              <form id="trek-review" onSubmit={submit}>
                <h2 className="font-serif text-3xl text-chp-forest">Review your trek enquiry</h2>
                <div className="mt-6 space-y-5 divide-y divide-stone-200 text-sm">
                  <div className="pb-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-chp-forest">Contact details</h3>
                      <button type="button" onClick={() => moveTo(0)} className="font-medium underline underline-offset-4">Edit details</button>
                    </div>
                    <div className="mt-2 space-y-1 text-stone-700 [overflow-wrap:anywhere]">
                      <p>{data.name} · Age {data.age}{city && ` · ${city}`}</p>
                      <p>{data.phone} · {data.email}</p>
                      <p>Contact via {method}</p>
                      <p>Photo ID at check-in · {data.photoIdType}</p>
                      <p>Trek dates · {when} · {nights} {nights === 1 ? "night" : "nights"}</p>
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
                      <h3 className="text-base font-semibold text-chp-forest">Selected treks</h3>
                      <button type="button" onClick={() => moveTo(1)} className="font-medium underline underline-offset-4">Edit treks</button>
                    </div>
                    {itinerary}
                  </div>
                </div>
                <label className="mt-5 block text-sm font-medium">
                  Special requests (optional)
                  <textarea rows={3} maxLength={4000} value={requests} disabled={submitting} placeholder="Leave out ID numbers."
                    onChange={(e) => { setRequests(e.target.value); setError(""); }} className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                </label>
                <label className="mt-5 block text-sm font-medium">
                  Additional information (optional)
                  <textarea rows={3} maxLength={4000} value={additionalInfo} disabled={submitting}
                    placeholder="Anything else about your trip"
                    onChange={(e) => { setAdditionalInfo(e.target.value); setError(""); }}
                    className="mt-2 block w-full border p-3 text-base font-normal sm:text-sm" />
                </label>
                <div className="mt-7 border-t border-stone-200 pt-7">
                  <TrekPayment preview={preview} />
                </div>
              </form>
            )}

            <div className={`mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-stone-200 bg-white pt-5 ${
              currentStep === "Treks & Trails" ? "sticky bottom-0 z-10 pb-3" : ""
            }`}>
              {error && <p role="alert" className="w-full rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
              {step > 0 && <button type="button" className={`${secondary} mr-auto max-sm:px-3`} onClick={() => moveTo(step - 1)} disabled={submitting}>
                <ArrowLeft size={16} aria-hidden /> Back
              </button>}
              {currentStep === "Contact Details" && <button type="submit" form="trek-contact" className={`${primary} w-full sm:w-auto`}>
                Choose treks <ArrowRight size={16} aria-hidden />
              </button>}
              {currentStep === "Treks & Trails" && (
                <button type="button" onClick={chooseStay} className={`${primary} max-sm:px-3`}>
                  Stay & travel <ArrowRight size={16} aria-hidden />
                </button>
              )}
              {currentStep === "Stay & Transportation" && (
                <button type="submit" form="trek-stay" className={`${primary} max-sm:px-3`}>
                  Review enquiry <ArrowRight size={16} aria-hidden />
                </button>
              )}
              {currentStep === "Review and Payment" && (
                <button type="submit" form="trek-review" disabled={submitting} className={`${primary} max-sm:px-3`}>
                  {submitting ? "Submitting…" : preview ? "Finish preview" : "Send trek enquiry"} <Check size={16} aria-hidden />
                </button>
              )}
            </div>
          </div>

          <TrekPlan count={total} trekCount={selectedTreks.length} type={people.bookingType} when={when}>
            {!!selectedTreks.length && <div className="mt-5 border-t border-stone-200">{itinerary}</div>}
          </TrekPlan>
        </div>
      </div>
    </div>
  );
}
