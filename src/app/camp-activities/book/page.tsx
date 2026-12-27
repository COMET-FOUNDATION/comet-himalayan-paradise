import type { Metadata } from "next";
import { bookableCampActivities, getCampActivityBySlug } from "@/data/campActivities";
import CampBookingForm from "@/components/camp-activities/CampBookingForm";

export const metadata: Metadata = {
  title: "Holiday Camp Booking",
  description: "Plan a day or a longer visit to CHP Holiday Camp in the Kumaon Himalayas.",
};

interface Props {
  searchParams: Promise<{ activity?: string }>;
}

export default async function CampBookingPage({ searchParams }: Props) {
  const { activity } = await searchParams;
  const initial = bookableCampActivities.find((item) => item.slug === activity);
  const notice = activity && !initial
    ? getCampActivityBySlug(activity)
      ? "This session is already included in your camp."
      : "We couldn’t find that activity. You can choose another one in the next step."
    : undefined;

  return (
    <CampBookingForm
      activities={bookableCampActivities.map(({ title, thumbnailImage, slug, group }) => ({
        id: slug,
        title,
        image: thumbnailImage,
        category: group,
      }))}
      initialActivityId={initial?.slug}
      notice={notice}
      preview={process.env.CHP_CAMP_PREVIEW === "true"}
    />
  );
}
