import { CalendarDays, UserRound, UsersRound } from "lucide-react";
import { groupTypes } from "@/lib/campBookingRules";
import { todayInIndia } from "@/lib/homestay";

export const emptyContact = {
  name: "", age: "", phone: "", email: "", aadhaarLast4: "", city: "", preferredMethod: "Email",
  bookingType: "Individual", adults: "2", children: "0", groupType: "", organization: "", ageGroups: "",
  arrivalDate: "", departureDate: "",
};

export type Contact = typeof emptyContact;

export function participantsFor(data: Contact) {
  const group = data.bookingType === "Group";
  const child = data.age !== "" && Number(data.age) < 18;
  const needsName = group && (data.groupType === "Corporate" || data.groupType === "School/College");
  return {
    bookingType: data.bookingType,
    adults: group ? Number(data.adults) : child ? 0 : 1,
    children: group ? Number(data.children) : child ? 1 : 0,
    groupType: group ? data.groupType : null,
    organization: needsName ? data.organization.trim() : null,
    ageGroups: group ? data.ageGroups.trim() || null : null,
  };
}

const inputClass = "block w-full min-w-0 max-w-full border px-3 py-2.5 text-base text-stone-900 placeholder:text-stone-400 sm:text-sm";
const grid = "grid min-w-0 gap-4 sm:grid-cols-2";
const heading = "mb-5 flex items-center gap-2.5 text-lg font-semibold text-chp-forest";

function Field({ label, optional, children }: { label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-stone-700">
        {label}{optional && <span className="font-normal text-stone-500"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

export default function CampContact({ data, onChange }: { data: Contact; onChange: (data: Contact) => void }) {
  function field(key: keyof Contact) {
    return {
      id: key,
      name: key,
      className: inputClass,
      value: data[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const value = e.target.value;
        const next = { ...data, [key]: value };
        if (key === "arrivalDate" && (!value || data.departureDate < value)) next.departureDate = "";
        onChange(next);
      },
    };
  }

  return (
    <>
      <h2 className={heading}><UserRound size={20} aria-hidden /> Contact details</h2>
      <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-4 sm:grid-cols-[2fr_1fr]">
        <Field label="Full name">
          <input {...field("name")} autoComplete="name" required minLength={2} maxLength={120} />
        </Field>
        <Field label="Age">
          <input {...field("age")} type="number" inputMode="numeric" min={1} max={125} step={1} required />
        </Field>
      </div>
      <div className={`${grid} mt-4`}>
        <Field label="Mobile number">
          <input {...field("phone")} type="tel" autoComplete="tel" placeholder="+91" required maxLength={40} />
        </Field>
        <Field label="Email address">
          <input {...field("email")} type="email" autoComplete="email" required maxLength={254} />
        </Field>
        <Field label="Preferred contact method">
          <select {...field("preferredMethod")}>
            <option>Email</option><option>Phone</option><option>WhatsApp</option>
          </select>
        </Field>
        <Field label="City or country" optional>
          <input {...field("city")} autoComplete="address-level2" maxLength={200} />
        </Field>
        <Field label="Aadhaar · last 4 digits" optional>
          <input {...field("aadhaarLast4")} inputMode="numeric" autoComplete="off" pattern="[0-9]{4}"
            maxLength={4} placeholder="Last 4 digits only" title="Enter just the last four digits or leave blank" />
        </Field>
      </div>

      <hr className="my-6 border-stone-200" />
      <fieldset className="min-w-0">
        <legend className={heading}><UsersRound size={20} aria-hidden /> Booking type</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["Individual", "Group"] as const).map((type) => {
            const Icon = type === "Individual" ? UserRound : UsersRound;
            return (
              <label className="cursor-pointer" key={type}>
                <input type="radio" name="bookingType" value={type} checked={type === data.bookingType}
                  onChange={() => onChange({ ...data, bookingType: type })} className="peer sr-only" />
                <span className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-stone-200 text-sm font-semibold text-chp-forest transition-colors peer-checked:border-chp-forest peer-checked:bg-chp-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-green-700 peer-focus-visible:ring-offset-2">
                  <Icon size={17} aria-hidden /> {type}
                </span>
              </label>
            );
          })}
        </div>
        {data.bookingType === "Group" && (
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Adults">
                <input {...field("adults")} type="number" min={0} step={1} inputMode="numeric" required />
              </Field>
              <Field label="Children">
                <input {...field("children")} type="number" min={0} step={1} inputMode="numeric" required />
              </Field>
            </div>
            <p className="text-sm font-semibold text-chp-forest" aria-live="polite">
              Total participants · {Number(data.adults) + Number(data.children)}
            </p>
            <div className={grid}>
              <Field label="Group type">
                <select {...field("groupType")} required>
                  <option value="">Choose a group type</option>
                  {groupTypes.map((type) => <option key={type}>{type}</option>)}
                </select>
              </Field>
              {(data.groupType === "Corporate" || data.groupType === "School/College") && (
                <Field label="Organisation or institution">
                  <input {...field("organization")} maxLength={200} required />
                </Field>
              )}
              <Field label="Age groups" optional>
                <input {...field("ageGroups")} maxLength={300} placeholder="e.g. 8–12 years and adults" />
              </Field>
            </div>
          </div>
        )}
      </fieldset>

      <hr className="my-6 border-stone-200" />
      <h2 className={heading}><CalendarDays size={20} aria-hidden /> Camp dates</h2>
      <div className={grid}>
        <Field label="Arrival date">
          <input {...field("arrivalDate")} type="date" required onFocus={(e) => { e.currentTarget.min = todayInIndia(); }} />
        </Field>
        <Field label="Last day" optional>
          <input {...field("departureDate")} type="date" min={data.arrivalDate || undefined} disabled={!data.arrivalDate} />
          <span className="mt-1.5 block text-xs text-stone-500">Leave blank for a one-day visit.</span>
        </Field>
      </div>
    </>
  );
}
