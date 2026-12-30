import { Pencil } from "lucide-react";
import type { CampTransport } from "@/lib/campBookingRules";
import { participantsFor, type Contact } from "./CampContact";
import { pickupLabel, stayLabel } from "./CampStay";

interface Props {
  data: Contact;
  when: string;
  stay: string;
  transport: CampTransport;
  selectionTitle: string;
  itinerary: React.ReactNode;
  editContact: () => void;
  editDates: () => void;
  editSelection: () => void;
  editStay: () => void;
  children: React.ReactNode;
}

function ReviewItem({ title, edit, children }: {
  title: string; edit: () => void; children: React.ReactNode;
}) {
  return (
    <div className="space-y-1 py-4">
      <div className="mb-1 flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-chp-forest">{title}</h3>
        <button type="button" onClick={edit} aria-label={`Edit ${title}`}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 px-1 font-medium text-chp-forest underline underline-offset-4">
          <Pencil size={13} aria-hidden /> Edit
        </button>
      </div>
      {children}
    </div>
  );
}

export function BookingReview({
  data, when, stay, transport, selectionTitle, itinerary, children, editContact, editDates, editSelection, editStay,
}: Props) {
  const people = participantsFor(data);
  const total = people.adults + people.children;
  const city = [data.city.trim(), data.country.trim()].filter(Boolean).join(", ");
  return (
    <section aria-labelledby="review-heading" className="mb-7 border-b border-stone-200 pb-7">
      <h2 id="review-heading" className="font-serif text-3xl text-chp-forest">Review your booking</h2>
      <div className="divide-y divide-stone-200 text-sm leading-relaxed text-stone-700 [overflow-wrap:anywhere]">
        <ReviewItem title="Contact" edit={editContact}>
          <p>{data.name} · Age {data.age}{city && ` · ${city}`}</p>
          <p>{data.phone} · {data.email}</p>
          <p>Contact via {data.preferredMethod}</p>
          <p>Photo ID at check-in · {data.photoIdType}</p>
          <p className="pt-2 font-semibold text-chp-forest">
            {people.bookingType} booking · {total} {total === 1 ? "participant" : "participants"}
          </p>
          {people.groupType && <p>{people.groupType} · {people.adults} adults · {people.children} children</p>}
          {people.organization && <p>{people.organization}</p>}
          {people.ageGroups && <p>Age groups · {people.ageGroups}</p>}
        </ReviewItem>
        <ReviewItem title="Dates" edit={editDates}><p>{when}</p></ReviewItem>
        <ReviewItem title={selectionTitle} edit={editSelection}>{itinerary}</ReviewItem>
        <ReviewItem title="Stay Options" edit={editStay}>
          <p>Accommodation · {stayLabel(stay)}</p>
          <p>{transport.needed && "Boarding point · "}{pickupLabel(transport)}</p>
          {transport.needed && <p>CHP will quote the pickup fare separately.</p>}
        </ReviewItem>
        <div className="space-y-4 pt-5">{children}</div>
      </div>
    </section>
  );
}
