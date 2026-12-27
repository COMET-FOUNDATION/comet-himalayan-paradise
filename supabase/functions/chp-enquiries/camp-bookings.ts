import { failure, save } from "./save.ts";
import { campActivityCatalog } from "../../../src/data/campActivities.ts";
import { isBookableActivity, isRecord, validateBooking } from "../../../src/lib/campBookingRules.ts";

const activityIds = new Set(campActivityCatalog.filter(isBookableActivity).map((activity) => activity.slug));

export async function submit(body: unknown) {
  const error = validateBooking(body, activityIds);
  if (error || !isRecord(body) || !isRecord(body.contact)) return failure(error || "Invalid contact details.");
  return save("camp-bookings", body, body.contact);
}
