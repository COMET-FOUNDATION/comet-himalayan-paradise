"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarDays, Check, House, UserRound, Utensils } from "lucide-react";
import { useEnquiry } from "@/lib/useEnquiry";
import { cottages, interests, meals, nightlyRate, rupees, stayNights, todayInIndia } from "@/lib/homestay";
import { inputCls, labelCls, SubmitButton } from "./FormElements";
import { BookingHeading, BookingReceived, ContactFields } from "./BookingFields";

const heading = "mb-5 flex items-center gap-3 text-lg font-semibold text-chp-forest";
const divider = "my-7 border-stone-200";

function StaySummary({ cottage, nights }: { cottage: string; nights: number }) {
  return (
    <aside className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className="relative h-44 sm:h-64 lg:h-72">
        <Image src="/chp-social.jpg" alt="Illustration of cottages overlooking the Himalayas"
          fill loading="eager" className="object-cover object-[65%_center]" />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-5 pt-12 text-white">
          <p className="text-xs tracking-wide">Illustrative view</p>
          <h2 className="mt-1 font-serif text-3xl">{cottage}</h2>
        </div>
      </div>
      <div className="p-5 sm:p-7">
        <dl className="space-y-3 text-sm text-stone-600" aria-live="polite">
          <div className="flex justify-between"><dt>Base fare per night</dt><dd>{rupees(nightlyRate)}</dd></div>
          <div className="flex justify-between"><dt>Length of stay</dt>
            <dd>{nights ? nights + (nights === 1 ? " night" : " nights") : "Choose dates"}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-stone-200 pt-4 font-semibold text-chp-forest">
            <dt>Total Amount to Be Paid</dt><dd className="text-2xl">{nights ? rupees(nightlyRate * nights) : "—"}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-stone-600">
          CHP will confirm availability before you pay.
        </p>
      </div>
    </aside>
  );
}

export default function CottageBookingForm() {
  const [cottage, setCottage] = useState(cottages[0]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [sent, setSent] = useState(false);
  const { submit, loading, error } = useEnquiry("homestay");
  const nights = stayNights(checkIn, checkOut);
  const earliestCheckout = checkIn
    ? new Date(Date.parse(checkIn) + 86400000).toISOString().slice(0, 10)
    : undefined;

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields = Object.fromEntries(data) as Record<string, string>;
    fields.interests = data.getAll("interests").join(", ");
    if (await submit(fields)) {
      setSent(true);
      window.scrollTo(0, 0);
    }
  }

  function reset() {
    setCheckIn("");
    setCheckOut("");
    setCottage(cottages[0]);
    setGuests("2");
    setSent(false);
  }

  if (sent) return (
    <BookingReceived reset={reset}>
      We’ve received your request for {cottage}. Our team will contact you to confirm availability.
    </BookingReceived>
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-8 sm:pt-28">
      <BookingHeading title="Homestay Booking">Choose a cottage and your dates to request a stay.</BookingHeading>
      <form onSubmit={send} className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-9">
        <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <fieldset>
            <legend className={heading}><House size={20} />Select Cottage</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {cottages.map((name) => (
                <label key={name} className="cursor-pointer">
                  <input type="radio" name="cottageType" value={name} checked={cottage === name}
                    onChange={() => setCottage(name)} className="peer sr-only" />
                  <span className="flex min-h-12 items-center justify-center gap-1 rounded-xl border border-stone-200 text-xs font-medium text-stone-700 hover:border-green-800 peer-checked:border-chp-forest peer-checked:bg-chp-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-green-700 peer-focus-visible:ring-offset-2">
                    {name === cottage && <Check size={14} />}{name}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <hr className={divider} />
          <h2 className={heading}><CalendarDays size={20} />Your stay</h2>
          <div className="grid grid-cols-2 gap-4">
            <label className="min-w-0">
              <span className={labelCls}>Check-in date</span>
              <input name="checkIn" type="date" onFocus={event => { event.currentTarget.min = todayInIndia(); }} required className={inputCls + " min-w-0 max-sm:px-2"}
                value={checkIn} onChange={event => {
                  setCheckIn(event.target.value);
                  if (event.target.value >= checkOut) setCheckOut("");
                }} />
            </label>
            <label className="min-w-0">
              <span className={labelCls}>Check-out date</span>
              <input name="checkOut" type="date" required className={inputCls + " min-w-0 max-sm:px-2"}
                min={earliestCheckout} disabled={!checkIn} value={checkOut} onChange={event => setCheckOut(event.target.value)} />
            </label>
            <label>
              <span className={labelCls}>Total guests</span>
              <input name="guests" type="number" required min={1} inputMode="numeric" className={inputCls}
                value={guests} onChange={event => setGuests(event.target.value)} />
            </label>
            <label>
              <span className={labelCls}>Children under 5</span>
              <input name="childrenUnder5" type="number" required min={0} max={Number(guests) || 0}
                inputMode="numeric" className={inputCls} defaultValue="0" />
            </label>
          </div>
          {checkIn && checkOut && !nights && (
            <p className="mt-3 text-sm text-red-700" role="alert">Check-out must be after check-in.</p>
          )}
          <div className="mt-6 lg:hidden"><StaySummary cottage={cottage} nights={nights} /></div>
          <hr className={divider} />
          <h2 className={heading}><UserRound size={20} />Guest details</h2>
          <ContactFields guest />
          <hr className={divider} />
          <h2 className={heading}><Utensils size={19} />Preferences</h2>
          <fieldset>
            <legend className={labelCls}>Meal preference</legend>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {meals.map(meal => (
                <label key={meal} className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                  <input type="radio" name="mealPreference" value={meal} required className="size-4 accent-green-900" />
                  {meal}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className={labelCls}>Your interests (optional)</legend>
            <div className="grid sm:grid-cols-2">
              {interests.map(interest => (
                <label key={interest} className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" name="interests" value={interest} className="size-4 accent-green-900" />
                  {interest}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="my-5 block">
            <span className={labelCls}>Special requirements (optional)</span>
            <textarea name="requirements" maxLength={4000} rows={3} className={inputCls} />
          </label>
          {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
          <SubmitButton loading={loading} label="Submit My Booking" />
        </div>
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <StaySummary cottage={cottage} nights={nights} />
        </div>
      </form>
    </section>
  );
}
