import { CheckCircle2, MapPin } from "lucide-react";
import { inputCls, labelCls } from "./FormElements";

export function BookingHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="mb-7">
      <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-widest text-green-800 uppercase">
        <MapPin size={15} /> CHP Enclave · Pithoragarh
      </p>
      <h1 className="font-serif text-4xl text-chp-forest sm:text-5xl">{title}</h1>
      <p className="mt-2 text-sm text-stone-600 sm:text-base">{children}</p>
    </header>
  );
}

export function ContactFields({ guest = false }: { guest?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className={guest ? "" : "sm:col-span-2"}>
        <span className={labelCls}>Full name</span>
        <input name="name" required autoComplete="name" maxLength={120} className={inputCls} />
      </label>
      <label>
        <span className={labelCls}>Phone number</span>
        <input name="phone" required type="tel" autoComplete="tel" maxLength={40} className={inputCls} />
      </label>
      <label>
        <span className={labelCls}>Email address</span>
        <input name="email" required type="email" autoComplete="email" maxLength={254} className={inputCls} />
      </label>
      {guest && (
        <label>
          <span className={labelCls}>Aadhaar · Last 4 digits (optional)</span>
          <input name="aadhaarLast4" inputMode="numeric" autoComplete="off" pattern="[0-9]{4}"
            maxLength={4} placeholder="Last 4 digits only" className={inputCls} />
        </label>
      )}
    </div>
  );
}

export function BookingReceived({ children, reset }: { children: React.ReactNode; reset: () => void }) {
  return (
    <section className="mx-auto max-w-lg px-6 py-40 text-center" role="status">
      <CheckCircle2 className="mx-auto mb-5 text-green-800" size={40} />
      <h1 className="font-serif text-4xl text-chp-forest">Request received</h1>
      <p className="mt-3 text-stone-600">{children}</p>
      <button onClick={reset} className="mt-6 rounded-xl border border-green-900 px-5 py-3 text-chp-forest">
        Start another request
      </button>
    </section>
  );
}
