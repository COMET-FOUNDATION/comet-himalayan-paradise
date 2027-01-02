import Link from "next/link";
import { BedDouble, BusFront, ExternalLink, MapPin } from "lucide-react";
import { boardingPoints, type CampTransport } from "@/lib/campBookingRules";

const input = "mt-2 block w-full min-w-0 border bg-[#fcfdfb] px-3.5 py-2.5 text-base font-normal text-stone-800 sm:text-sm";
export const pickupLabel = (value: CampTransport) =>
  value.needed ? value.point === "Other" ? value.other : value.point : "Arranging my own travel";

export default function CampStay({ value, onChange, trek = false }: {
  trek?: boolean;
  value: CampTransport | null; onChange: (next: CampTransport) => void;
}) {
  return (
    <section aria-labelledby="stay-heading">
      <h2 id="stay-heading" className="font-serif text-3xl text-chp-forest">Stay & Transportation</h2>
      <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#f6f5ef] p-4 text-sm leading-6">
        <BedDouble size={22} className="shrink-0 text-chp-forest" aria-hidden />
        <div>
          <h3 className="font-semibold text-chp-forest">Accommodation</h3>
          <p className="mt-1">
            Please visit{" "}
            <Link href="/bookings/cottage" target="_blank" rel="noopener noreferrer" prefetch={false}
              className="font-semibold text-chp-forest underline underline-offset-4">
              Homestay Booking<ExternalLink className="mx-1 inline" size={13} aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>{" "}for accommodation.
          </p>
          <p className="mt-1 text-stone-600">Overnight stays are booked separately.</p>
        </div>
      </div>
      <fieldset className="mt-7 min-w-0">
        <legend className="flex items-center gap-2 font-semibold text-chp-forest">
          <BusFront size={20} className="shrink-0" aria-hidden /> Do you need transportation?
        </legend>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          {trek ? "CHP will confirm your pickup arrangements and fare before you book."
            : "Transportation is not included in the camp fee. CHP will confirm the fare before you book."}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[true, false].map((needed) => (
            <label key={String(needed)} className="relative cursor-pointer">
              <input type="radio" name="transportation" className="peer sr-only" required
                checked={value?.needed === needed}
                onChange={() => onChange({ needed, point: null, other: null })} />
              <span className="flex min-h-12 items-center justify-center rounded-xl border border-stone-300 text-sm font-semibold text-chp-forest peer-checked:border-chp-forest peer-checked:bg-chp-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-chp-forest peer-focus-visible:ring-offset-2">
                {needed ? "Yes" : "No"}
              </span>
            </label>
          ))}
        </div>
        {value?.needed && (
          <div className="mt-5 space-y-4 text-sm font-medium text-chp-forest">
            <label className="block">
              <MapPin size={15} className="mr-1 inline" aria-hidden /> Boarding point
              <select value={value.point ?? ""} required className={input}
                onChange={(event) => onChange({ ...value, point: event.target.value, other: null })}>
                <option value="">Choose your pickup location</option>
                {boardingPoints.map((place) => <option key={place}>{place}</option>)}
              </select>
            </label>
            {value.point === "Other" && (
              <label className="block">
                Other boarding point
                <input required value={value.other ?? ""} className={input} maxLength={160} placeholder="Town and pickup landmark"
                  onChange={(event) => onChange({ ...value, other: event.target.value })} />
              </label>
            )}
          </div>
        )}
      </fieldset>
    </section>
  );
}
