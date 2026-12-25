"use client";

import Image from "next/image";
import { useState } from "react";
import { useEnquiry } from "@/lib/useEnquiry";
import { inputCls, labelCls, SubmitButton } from "./FormElements";
import { BookingHeading, BookingReceived, ContactFields } from "./BookingFields";

export default function PlotBookingForm() {
  const { submit, loading, error } = useEnquiry("plot");
  const [sent, setSent] = useState(false);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (await submit(Object.fromEntries(data) as Record<string, string>)) setSent(true);
  }

  if (sent) return (
    <BookingReceived reset={() => setSent(false)}>
      Our team will contact you to discuss available plots at CHP Enclave.
    </BookingReceived>
  );

  return (
    <section className="mx-auto max-w-5xl px-4 pt-28 pb-20 sm:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-stone-200 bg-white md:grid-cols-[2fr_3fr]">
        <div className="relative min-h-48">
          <Image src="/gallery/soar-morning.webp" alt="Morning in the Pithoragarh valley" fill className="object-cover" />
        </div>
        <form onSubmit={send} className="p-6 sm:p-10">
          <BookingHeading title="Plot Booking">
            Ask our team about plot availability and the next steps for booking.
          </BookingHeading>
          <ContactFields />
          <label className="my-5 block">
            <span className={labelCls}>What would you like to know? (optional)</span>
            <textarea className={inputCls} name="message" rows={4} maxLength={4000} />
          </label>
          {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
          <SubmitButton loading={loading} label="Send Plot Enquiry" />
        </form>
      </div>
    </section>
  );
}
