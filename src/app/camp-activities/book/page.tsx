import type { Metadata } from "next";
import { isBookableActivity } from "@/lib/campBookingRules";
import { campActivityCatalog, getCampActivityBySlug } from "@/data/campActivities";
import CampBookingForm from "@/components/camp-activities/CampBookingForm";

export const metadata: Metadata = {
  title: "Holiday Camp Booking",
  description: "Plan a day or a longer visit to CHP Holiday Camp in the Kumaon Himalayas.",
};

interface Props {
  searchParams: Promise<{ activity?: string }>;
}

// These eight catalogue thumbnails live in remote storage. Keep the booking
// picker usable with CHP's corresponding bundled artwork during the outage.
const bookingArtwork: Record<string, string> = {
  "blindfold-challenges": "blindfold-courses",
  "rope-olympics": "rope-riders",
  "wheel-olympics": "tyre-games",
  "balloon-olympics": "balloon-olympic",
  "aqua-olympics": "water-games",
  "target-warriors": "toss-and-shot",
  "desi-khel-and-masti": "desi-khel",
  "musical-masti": "musical-arena",
};

export default async function CampBookingPage({ searchParams }: Props) {
  const { activity } = await searchParams;
  const choices = campActivityCatalog.filter(isBookableActivity);
  const initial = choices.find((item) => item.slug === activity);
  const notice = activity && !initial
    ? getCampActivityBySlug(activity)
      ? "This session is already included in your camp."
      : "We couldn’t find that activity. You can choose another one in Camp Activities."
    : undefined;

  return (
    <CampBookingForm
      kind="camp"
      activities={choices.map(({ title, thumbnailImage, slug, group }) => ({
        id: slug,
        title,
        image: bookingArtwork[slug] ? `/images/camp-activities/${bookingArtwork[slug]}.webp` : thumbnailImage,
        category: group,
        href: `/camp-activities/${slug}`,
      }))}
      initialActivityId={initial?.slug}
      notice={notice}
      preview={process.env.CHP_CAMP_PREVIEW === "true"}
    />
  );
}
