import { failure, save } from "./save.ts";
import { bookableCampActivities } from "../../../src/data/campActivities.ts";
import { isRecord, validateBooking } from "../../../src/lib/campBookingRules.ts";

const activityIds = new Set(bookableCampActivities.map((activity) => activity.slug));

export async function submit(body: unknown) {
  const error = validateBooking(body, activityIds);
  if (error || !isRecord(body) || !isRecord(body.contact)) return failure(error || "Invalid contact details.");
  return save("camp-bookings", body, body.contact);
}
