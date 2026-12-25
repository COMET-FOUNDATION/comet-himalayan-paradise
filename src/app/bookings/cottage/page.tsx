import type { Metadata } from "next";
import CottageBookingForm from "@/components/enquiries/CottageBookingForm";

export const metadata: Metadata = { title: "Cottage Booking" };

export default function CottageBookingPage() {
  return (
    <section className="min-h-screen bg-stone-50 px-4 pb-16 pt-28">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <CottageBookingForm />
        </div>
      </div>
    </section>
  );
}
