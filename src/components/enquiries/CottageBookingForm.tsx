"use client";

import { useState } from "react";
import { useEnquiry } from "@/lib/useEnquiry";
import { inputCls, labelCls, SuccessState, SubmitButton, FooterNote } from "@/components/enquiries/FormElements";

const cottageTypes = [
  "Hilltop Cottage",
  "Forest Cottage",
  "Valley View Cottage",
  "Luxury Cottage",
  "Budget Cottage",
];

export default function CottageBookingForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", cottageType: "",
    checkIn: "", checkOut: "", guests: "", requirements: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { submit, loading, error } = useEnquiry("cottage");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await submit(form)) setSubmitted(true);
  };

  if (submitted) return <SuccessState onReset={() => setSubmitted(false)} />;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h1 className="mb-2 text-3xl font-bold text-green-950">Book a Cottage</h1>
        <p className="text-slate-400 text-sm">
          Share your dates and preferences so the CHP team can confirm availability.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cottage-name" className={labelCls}>Full Name *</label>
          <input id="cottage-name" autoComplete="name" required type="text" value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Your name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cottage-email" className={labelCls}>Email Address *</label>
          <input id="cottage-email" autoComplete="email" required type="email" value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="your@email.com" className={inputCls} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cottage-phone" className={labelCls}>Phone Number *</label>
          <input id="cottage-phone" autoComplete="tel" required type="tel" value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            placeholder="+91 XXXXX XXXXX" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cottage-guests" className={labelCls}>Number of Guests</label>
          <select id="cottage-guests" value={form.guests}
            onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
            className={inputCls}>
            <option value="">Select guests</option>
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3–4 Guests</option>
            <option>5–6 Guests</option>
            <option>7+ Guests</option>
          </select>
        </div>
      </div>

      <div>
        <p id="cottage-types-label" className={labelCls}>Preferred Cottage Type</p>
        <div role="group" aria-labelledby="cottage-types-label" className="flex flex-wrap gap-2">
          {cottageTypes.map((ct) => (
            <button key={ct} type="button"
              onClick={() => setForm((f) => ({ ...f, cottageType: f.cottageType === ct ? "" : ct }))}
              aria-pressed={form.cottageType === ct}
              className={`min-h-10 text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors ${form.cottageType === ct
                  ? "bg-green-900 text-white border-green-900"
                  : "bg-white text-slate-600 border-slate-200 hover:border-green-900/30 hover:text-green-900"
                }`}>
              {ct}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cottage-checkin" className={labelCls}>Check-In Date *</label>
          <input id="cottage-checkin" required type="date" value={form.checkIn}
            onChange={(e) => setForm((f) => ({ ...f, checkIn: e.target.value }))}
            className={inputCls} />
        </div>
        <div>
          <label htmlFor="cottage-checkout" className={labelCls}>Check-Out Date *</label>
          <input id="cottage-checkout" required type="date" value={form.checkOut}
            onChange={(e) => setForm((f) => ({ ...f, checkOut: e.target.value }))}
            className={inputCls} />
        </div>
      </div>

      <div>
        <label htmlFor="cottage-requirements" className={labelCls}>Special Requirements</label>
        <textarea id="cottage-requirements" rows={3} value={form.requirements}
          onChange={(e) => setForm((f) => ({ ...f, requirements: e.target.value }))}
          placeholder="Dietary preferences, accessibility needs, celebration setup, etc."
          className={`${inputCls} resize-none`} />
      </div>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <SubmitButton loading={loading} label="Book My Cottage" />
      <FooterNote />
    </form>
  );
}
