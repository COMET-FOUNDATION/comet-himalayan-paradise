import Link from "next/link";
import { BusFront, CalendarDays, Check, Clock3, ExternalLink, UsersRound, Utensils } from "lucide-react";
import { CAMP_RATE, campQuote } from "@/lib/campBookingRules";

export function money(paise: number) {
  return (paise / 100).toLocaleString("en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: paise % 100 ? 2 : 0,
  });
}

export const dailyRate = money(CAMP_RATE * 100);
type CostProps = { count: number; days: number };

export function CampCost({ count, days }: CostProps) {
  const quote = campQuote(count, days);
  if (!quote) return <p className="mt-4 text-sm text-stone-600">Choose your dates and participants to see a total.</p>;
  return (
    <dl className="space-y-3 text-sm tabular-nums">
      <div className="flex flex-wrap justify-between gap-2 text-stone-600">
        <dt>{dailyRate} × {count} {count === 1 ? "person" : "people"} × {days} {days === 1 ? "day" : "days"}</dt>
        <dd className="font-medium text-stone-800">{money(quote.total)}</dd>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#bdcfc4] pt-3 font-semibold text-chp-forest">
        <dt>Camp total</dt><dd className="text-xl">{money(quote.total)}</dd>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 font-semibold text-chp-forest">
        <dt>Deposit (⅓)</dt><dd>{money(quote.deposit)}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-2 text-stone-600">
        <dt>Remaining balance</dt><dd>{money(quote.balance)}</dd>
      </div>
    </dl>
  );
}

export function BookingPlan({ count, days, type, when, trekCount, children }: CostProps & {
  type: string; when: string; trekCount?: number; children?: React.ReactNode;
}) {
  const trek = trekCount !== undefined;
  return (
    <aside className="sticky top-24 hidden max-h-[calc(100dvh-7.5rem)] overflow-auto rounded-2xl border border-stone-200 bg-white lg:block">
      <div className="relative isolate overflow-hidden bg-chp-forest px-6 pt-6 pb-7 text-white">
        <svg className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 w-full" viewBox="0 0 360 136" fill="none" aria-hidden>
          <circle cx="302" cy="36" r="15" fill="#efca8b" />
          <path d="M0 125 44 111 58 113 124 81 148 95 194 54 211 67 241 36 266 63 277 57 294 77 311 66 360 89V136H0Z" fill="#326052" />
          <path d="M201 79 241 36 266 63 247 51 244 58 238 48 232 60 229 56Z M181 66 194 54 211 67 198 63 194 67 191 61Z" fill="#cadccf" />
          <path d="M75 135 169 103 207 110 250 84 277 95 332 48 360 75V136Z" fill="#477464" />
          <path d="m0 115 35 10 52-7 31 9 50-10 48 10 43-17 27-2 18-12 16 1 40-17v56H0Z" fill="#112f27" />
        </svg>
        <h2 className="font-serif text-[1.6rem]">{trek ? "Your trek plan" : "Your camp plan"}</h2>
        <p className="mt-3 text-2xl font-semibold">
          {trek ? `${trekCount} ${trekCount === 1 ? "trek" : "treks"}` : dailyRate}
        </p>
        <p className="text-xs text-white/85">{trek ? "selected" : "per person per day"}</p>
      </div>
      <div className="p-6">
        <dl className="space-y-4 text-sm">
          <div>
            <dt className="flex items-center gap-3 text-xs text-stone-500">
              <UsersRound className="shrink-0 text-chp-forest" size={18} aria-hidden /> Booking type
            </dt>
            <dd className="mt-1 ml-[30px] font-medium text-chp-forest">{type} · {count} {count === 1 ? "participant" : "participants"}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-3 text-xs text-stone-500">
              <CalendarDays className="shrink-0 text-chp-forest" size={18} aria-hidden /> {trek ? "Travel dates" : "Camp dates"}
            </dt>
            <dd className="mt-1 ml-[30px] font-medium text-chp-forest">{when}</dd>
          </div>
        </dl>
        {trek ? (
          <p className="mt-5 border-t border-stone-200 pt-4 text-sm leading-relaxed text-stone-600">
            CHP will confirm availability and pricing for your selected routes.
          </p>
        ) : (
          <>
            <div className="my-5 space-y-2 border-y border-stone-200 py-4 text-[13px] text-chp-forest">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5"><Utensils size={15} aria-hidden /> Food</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold"><Check size={14} aria-hidden /> Included</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5"><BusFront size={16} aria-hidden /> Transport</span>
                <span className="text-xs font-semibold text-stone-600">Charged separately</span>
              </div>
            </div>
            <div aria-live="polite"><CampCost count={count} days={days} /></div>
          </>
        )}
        {children}
      </div>
    </aside>
  );
}

function PaymentLink() {
  return (
    <Link href="/contact" target="_blank" rel="noopener noreferrer" prefetch={false}
      className="mt-5 flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#cddfd4] bg-[#f0f6f2] px-4 py-4 text-sm font-semibold text-chp-forest transition-colors hover:bg-chp-sage">
      <span><span className="underline underline-offset-4">Contact CHP</span> for payment instructions</span>
      <ExternalLink className="shrink-0" size={17} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}

export function TrekPayment({ preview }: { preview: boolean }) {
  return (
    <section aria-labelledby="payment-heading">
      <h2 id="payment-heading" className="font-serif text-3xl text-chp-forest">Payment</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        CHP will confirm availability and pricing for your selected treks. No payment is collected here.
      </p>
      <PaymentLink />
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" required name="consent" className="mt-0.5 size-5 shrink-0 accent-chp-forest" />
        {preview ? "I’ve reviewed my trek details and understand this is a test enquiry."
          : "CHP may contact me using the details provided to discuss this trek enquiry."}
      </label>
    </section>
  );
}

// Calendar days before the camp starts. Refunds apply to the deposit only.
const refunds = [
  ["7 days or more", 100],
  ["3–6 days", 50],
  ["1–2 days", 20],
  ["On the start date", 0],
] as const;

export default function CampPayment({ count, days, preview }: CostProps & { preview: boolean }) {
  const quote = campQuote(count, days);
  if (!quote) return null;

  return (
    <section aria-labelledby="payment-heading">
      <h2 id="payment-heading" className="font-serif text-3xl text-chp-forest">Payment</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        The deposit is one-third of the camp fee. Transportation is charged separately. CHP confirms deposits manually.
      </p>
      <div className="mt-5 rounded-xl bg-stone-50 p-4 lg:hidden"><CampCost count={count} days={days} /></div>
      <PaymentLink />
      <h3 className="mt-7 flex items-center gap-2 font-semibold text-chp-forest">
        <Clock3 size={18} aria-hidden /> Cancellation policy
      </h3>
      <p className="mt-1 text-sm text-stone-600">Refunds apply to the deposit you paid.</p>
      <table className="mt-3 w-full text-left text-[13px] tabular-nums sm:text-sm">
        <caption className="sr-only">Cancellation refunds based on days before camp starts</caption>
        <thead className="bg-[#f6f5ef] text-stone-600">
          <tr>
            <th scope="col" className="rounded-l-lg px-2 py-3 font-medium sm:px-3">Before camp</th>
            <th scope="col" className="px-1 text-right font-medium">Refund</th>
            <th scope="col" className="rounded-r-lg px-2 text-right font-medium sm:px-3">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {refunds.map(([period, percent]) => (
            <tr key={period}>
              <th scope="row" className="px-2 py-3 font-normal text-stone-700 sm:px-3">{period}</th>
              <td className="px-1 text-right font-semibold text-chp-forest">{percent}%</td>
              <td className="break-words px-2 text-right sm:px-3">{money(Math.round(quote.deposit * (percent / 100)))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" required name="termsAccepted" className="mt-0.5 size-5 shrink-0 accent-chp-forest" />
        {preview ? "I’ve reviewed the cancellation policy and understand this is a test booking."
          : "I’ve reviewed the cancellation policy and understand that CHP must confirm my booking."}
      </label>
    </section>
  );
}
