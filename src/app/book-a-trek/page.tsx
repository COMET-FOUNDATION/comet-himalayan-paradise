import type { Metadata } from "next";
import { homeImage } from "@/components/home/homeImage";
import { treks } from "@/data/treks";
import { TrekBookingForm } from "./TrekBookingForm";

export const metadata: Metadata = {
  title: "Treks & Trails Booking",
  description:
    "Choose one or more CHP treks, share your travel dates, and send a trek enquiry to our team.",
};

// Use CHP's bundled artwork for the catalogue images unavailable in remote storage.
const bookingArtwork: Record<string, string> = {
  "gaushala-and-medicine-farm-visit": "/images/treks/booking/gaushala-and-medicine-farm.webp",
  "mountain-cycling": "/images/treks/booking/mountain-cycling.webp",
  "ram-ganga-river-camping": "/images/treks/booking/ram-ganga-river-camping.webp",
  "adi-kailash-om-parvat-trek": "/images/treks/booking/adi-kailash-om-parvat.webp",
  "panchachuli-base-camp-trek": "/images/treks/booking/panchachuli-base-camp.webp",
};

interface Props {
  searchParams: Promise<{ treks?: string | string[]; trek?: string | string[] }>;
}

export default async function BookATrekPage({ searchParams }: Props) {
  const params = await searchParams;
  const requested = [params.treks, params.trek]
    .flatMap((value) => (Array.isArray(value) ? value : value ? [value] : []))
    .flatMap((value) => value.split(","));
  const availableIds = new Set(treks.map((trek) => trek.id));
  const initialSelectedTrekIds = [...new Set(requested)].filter((id) =>
    availableIds.has(id),
  );

  return (
    <TrekBookingForm
      treks={treks.map(({ id, slug, name, image, difficulty, duration }) => ({
        id, slug, name, difficulty, duration, image: bookingArtwork[id] ?? homeImage(image),
      }))}
      preview={process.env.CHP_CAMP_PREVIEW === "true"}
      initialSelectedTrekIds={initialSelectedTrekIds}
    />
  );
}
