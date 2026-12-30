import BookingForm from "@/components/camp-activities/CampBookingForm";
import { homeImage } from "@/components/home/homeImage";
import type { Trek } from "@/data/treks";

interface Props {
  treks: Trek[];
  initialSelectedTrekIds: string[];
}

// Use CHP's bundled artwork for the catalogue images unavailable in remote storage.
const bookingArtwork: Record<string, string> = {
  "gaushala-and-medicine-farm-visit": "/images/treks/booking/gaushala-and-medicine-farm.webp",
  "mountain-cycling": "/images/treks/booking/mountain-cycling.webp",
  "ram-ganga-river-camping": "/images/treks/booking/ram-ganga-river-camping.webp",
  "adi-kailash-om-parvat-trek": "/images/treks/booking/adi-kailash-om-parvat.webp",
  "panchachuli-base-camp-trek": "/images/treks/booking/panchachuli-base-camp.webp",
};

export function TrekBookingForm({ treks, initialSelectedTrekIds }: Props) {
  return (
    <BookingForm
      kind="trek"
      activities={treks.map(({ id, slug, name, image, difficulty, duration }) => ({
        id,
        title: name,
        image: bookingArtwork[id] ?? homeImage(image),
        category: difficulty,
        detail: `${duration} · ${difficulty}`,
        href: `/treks/${slug}`,
      }))}
      initialSelectedTrekIds={initialSelectedTrekIds}
      preview={process.env.CHP_CAMP_PREVIEW === "true"}
    />
  );
}
