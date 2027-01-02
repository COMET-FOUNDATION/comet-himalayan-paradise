import { CalendarDays, Check, Flag, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import { BATCH_MINIMUM, campPhotoIds, groupTypes } from "@/lib/campBookingRules";
import { todayInIndia } from "@/lib/homestay";

export const emptyContact = {
  name: "", age: "", phone: "", email: "", photoIdType: "", city: "", country: "",
  bookingType: "Individual", adults: "2", children: "0", groupType: "", organization: "", ageGroups: "",
  arrivalDate: "", departureDate: "",
};

export type Contact = typeof emptyContact;

export function participantsFor(data: Contact) {
  const group = data.bookingType !== "Individual";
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

const inputClass = "block w-full min-w-0 max-w-full bg-[#fcfdfb] border px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 sm:text-sm";
const grid = "grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2";
const heading = "mb-4 flex items-center gap-2.5 text-lg font-semibold text-chp-forest";

const types = [
  { type: "Individual", subtitle: "1 person", Icon: UserRound },
  { type: "Group", subtitle: "2+ people", Icon: UsersRound },
  { type: "Batch", subtitle: `${BATCH_MINIMUM}+ people`, Icon: Flag },
];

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

function followingDay(start: string) {
  return new Date(Date.parse(start) + 86_400_000).toISOString().slice(0, 10);
}

export default function CampContact({ data, onChange, preview, trek }: {
  data: Contact; onChange: (data: Contact) => void; preview: boolean;
  trek?: { method: string; onMethodChange: (value: string) => void };
}) {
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
        if (trek && key === "arrivalDate" && data.departureDate === value) next.departureDate = "";
        onChange(next);
      },
    };
  }

  function fillSample() {
    onChange({
      ...data, name: "Asha Verma", phone: "0000000000", email: "asha@example.com",
      city: "Hyderabad", country: "India", age: "28", arrivalDate: data.arrivalDate || todayInIndia(),
      groupType: data.groupType || "Friends",
      ...(trek && {
        departureDate: data.departureDate || followingDay(data.arrivalDate || todayInIndia()),
        photoIdType: data.photoIdType || "Passport",
      }),
    });
  }

  const batch = data.bookingType === "Batch";
  const count = Number(data.adults) + Number(data.children);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-[1.85rem] leading-tight text-chp-forest">Contact Details</h2>
        {preview && <button type="button" onClick={fillSample}
          className="min-h-9 rounded-full border border-chp-forest/25 px-3.5 text-xs font-semibold text-chp-forest hover:bg-chp-sage">
          Use sample details
        </button>}
      </div>
      <p className="mb-5 flex items-start gap-2.5 rounded-xl bg-[#edf5f1] px-3.5 py-3 text-[13px] leading-5 text-chp-forest">
        <ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
        {preview ? "* Preview only. Use sample details. CHP won’t save this request, contact you or take payment."
          : trek ? "CHP uses these details to plan your treks and contact you about your enquiry."
          : "CHP uses these details to plan your visit and contact you on WhatsApp about this booking."}
      </p>
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-semibold text-chp-forest">Booking type</legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {types.map(({ type, subtitle, Icon }) => (
            <label className="relative min-w-0 cursor-pointer" key={type}>
              <input type="radio" name="bookingType" value={type} checked={type === data.bookingType}
                onChange={() => onChange({
                  ...data, bookingType: type,
                  adults: type === "Batch" && count < BATCH_MINIMUM ? String(BATCH_MINIMUM - Number(data.children)) : data.adults,
                })} className="peer sr-only" />
              <span className="flex h-full min-h-20 flex-col items-center justify-center gap-1 rounded-xl border border-[#d9e2dc] px-1.5 py-3 text-center text-chp-forest transition-colors hover:border-chp-forest peer-checked:border-chp-forest peer-checked:bg-chp-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-green-700 peer-focus-visible:ring-offset-2 sm:flex-row sm:justify-start sm:gap-3 sm:px-4 sm:text-left">
                <Icon className="size-5 shrink-0 sm:size-6" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold min-[380px]:text-sm">{type}<span className="sr-only"> booking</span></span>
                  <span className="mt-0.5 block text-[11px] opacity-85 sm:text-xs">{subtitle}</span>
                </span>
              </span>
              <Check size={14} aria-hidden className="absolute top-2 right-2 hidden text-[#ffdc9c] peer-checked:block" />
            </label>
          ))}
        </div>
        {data.bookingType !== "Individual" && (
          <div className="mt-4 space-y-4 rounded-xl bg-[#f8f8f4] p-4">
            {batch && <p className="text-sm leading-5 text-chp-forest">
              <strong>Batch booking</strong> · {trek
                ? `Plan a trek for at least ${BATCH_MINIMUM} people.`
                : `Reserve an entire batch for at least ${BATCH_MINIMUM} people. CHP reviews these requests first.`}
            </p>}
            <div className="grid grid-cols-2 gap-4">
              <Field label="Adults">
                <input {...field("adults")} type="number" min={0} step={1} inputMode="numeric" required />
              </Field>
              <Field label="Children">
                <input {...field("children")} type="number" min={0} step={1} inputMode="numeric" required />
              </Field>
            </div>
            <p className="text-sm font-semibold text-chp-forest" aria-live="polite">
              Total participants · {count}
              {count < (batch ? BATCH_MINIMUM : 2) && <span className="font-normal text-red-800"> · Minimum {batch ? BATCH_MINIMUM : 2} required</span>}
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

      <div className={`${grid} mt-6`}>
        <Field label="Full name">
          <input {...field("name")} autoComplete={preview ? "off" : "name"} placeholder="Your full name" required minLength={2} maxLength={120} />
        </Field>
        {preview && !trek ? (
          <div className="min-w-0">
            <Field label="Aadhaar number (required)">
              {/* Intentionally unnamed and uncontrolled. Digits stay in this input until the step unmounts. */}
              <input id="aadhaarNumber" type="text" inputMode="numeric" autoComplete="off" spellCheck={false}
                className={`${inputClass} tabular-nums [&:not(:focus):not(:placeholder-shown)]:[-webkit-text-security:disc]`}
                placeholder="Enter 12 digits" required maxLength={12} pattern="[0-9]{12}"
                title="Enter exactly 12 digits" aria-describedby="camp-id-hint"
                onInput={({ currentTarget }) => {
                  currentTarget.value = currentTarget.value.replace(/\D/g, "");
                }}
                onPaste={(event) => {
                  const digits = event.clipboardData.getData("text").replace(/[\s-]/g, "");
                  if (/^[0-9]{12}$/.test(digits)) {
                    event.preventDefault();
                    event.currentTarget.value = digits;
                  } else if (!/^[0-9]{1,11}$/.test(digits)) {
                    event.preventDefault();
                  }
                }}
              />
            </Field>
            <p id="camp-id-hint" className="mt-1.5 text-xs leading-5 text-stone-600">
              Use test digits only. The number clears when you continue.
            </p>
          </div>
        ) : (
          <div className="min-w-0">
            <Field label="Photo ID at check-in (required)">
              <select {...field("photoIdType")} required aria-describedby="camp-id-hint">
                <option value="" disabled>Choose a photo ID</option>
                {campPhotoIds.map((type) => <option key={type}>{type}</option>)}
              </select>
            </Field>
            <p id="camp-id-hint" className="mt-1.5 text-xs leading-5 text-stone-600" aria-live="polite">
              {data.photoIdType === "Aadhaar"
                ? "Show the secure QR code on your Aadhaar at check-in."
                : trek ? "Bring the selected ID to check-in." : "Bring the selected ID to camp."} Do not enter your ID number here.
            </p>
          </div>
        )}
        <Field label="Mobile number">
          <input {...field("phone")} type="tel" autoComplete={preview ? "off" : "tel"} placeholder="+91" required maxLength={40} />
        </Field>
        <Field label="Email address">
          <input {...field("email")} type="email" autoComplete={preview ? "off" : "email"} placeholder="name@example.com" required maxLength={254} />
        </Field>
      </div>
      <div className="mt-4 grid min-w-0 grid-cols-[minmax(4rem,1fr)_2fr] gap-4 sm:grid-cols-[1fr_2fr_2fr] sm:gap-5">
        <Field label="Age">
          <input {...field("age")} type="number" inputMode="numeric" min={1} max={125} step={1} required />
        </Field>
        <Field label="City">
          <input {...field("city")} autoComplete="address-level2" maxLength={96} />
        </Field>
        <div className="col-span-2 sm:col-span-1">
          <Field label="Country">
            <input {...field("country")} autoComplete="country-name" maxLength={96} required={!!trek} minLength={trek ? 2 : undefined} />
          </Field>
        </div>
      </div>
      {trek && (
        <div className="mt-4">
          <Field label="Preferred contact method">
            <select className={inputClass} name="preferredContactMethod" required value={trek.method}
              onChange={(event) => trek.onMethodChange(event.target.value)}>
              <option>WhatsApp</option>
              <option>Phone</option>
              <option>Email</option>
            </select>
          </Field>
        </div>
      )}
      <hr className="my-6 border-stone-200" />
      <h3 className={heading}><CalendarDays size={19} aria-hidden /> {trek ? "Trek dates" : "Camp dates"}</h3>
      <div className={grid}>
        <Field label="Arrival date">
          <input {...field("arrivalDate")} type="date" required onFocus={(e) => { e.currentTarget.min = todayInIndia(); }} />
        </Field>
        <Field label={trek ? "Departure date" : "Last day"} optional={!trek}>
          <input {...field("departureDate")} type="date" required={!!trek} disabled={!data.arrivalDate}
            min={trek && data.arrivalDate ? followingDay(data.arrivalDate) : data.arrivalDate || undefined} />
          <span className="mt-1.5 block text-xs text-stone-500">
            {trek ? "Choose a date after arrival for the whole trip." : "Leave blank for a one-day visit."}
          </span>
        </Field>
      </div>
    </>
  );
}
