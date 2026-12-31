import Link from "next/link";
import { CalendarDays, ExternalLink, UsersRound } from "lucide-react";

export function TrekPlan({ count, type, when, trekCount, children }: {
  count: number; type: string; when: string; trekCount: number; children: React.ReactNode;
}) {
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
        <h2 className="font-serif text-[1.6rem]">Your trek plan</h2>
        <p className="mt-3 text-2xl font-semibold">
          {trekCount} {trekCount === 1 ? "trek" : "treks"}
        </p>
        <p className="text-xs text-white/85">selected</p>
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
              <CalendarDays className="shrink-0 text-chp-forest" size={18} aria-hidden /> Trek dates
            </dt>
            <dd className="mt-1 ml-[30px] font-medium text-chp-forest">{when}</dd>
          </div>
        </dl>
        <p className="mt-5 border-t border-stone-200 pt-4 text-sm leading-relaxed text-stone-600">
          CHP will confirm availability and pricing for your selected routes.
        </p>
        {children}
      </div>
    </aside>
  );
}

export function TrekPayment({ preview }: { preview: boolean }) {
  return (
    <section aria-labelledby="payment-heading">
      <h2 id="payment-heading" className="font-serif text-3xl text-chp-forest">Payment</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        CHP will confirm availability and pricing for your selected treks. No payment is collected here.
      </p>
      <Link href="/contact" target="_blank" rel="noopener noreferrer" prefetch={false}
        className="mt-5 flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#cddfd4] bg-[#f0f6f2] px-4 py-4 text-sm font-semibold text-chp-forest transition-colors hover:bg-chp-sage">
        <span><span className="underline underline-offset-4">Contact CHP</span> for payment instructions</span>
        <ExternalLink className="shrink-0" size={17} aria-hidden />
        <span className="sr-only"> (opens in a new tab)</span>
      </Link>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" required name="consent" className="mt-0.5 size-5 shrink-0 accent-chp-forest" />
        {preview ? "I’ve reviewed my trek details and understand this is a test enquiry."
          : "CHP may contact me using the details provided to discuss this trek enquiry."}
      </label>
    </section>
  );
}
