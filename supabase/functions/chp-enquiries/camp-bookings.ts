import { failure, save } from "./save.ts";
import { campActivityCatalog } from "../../../src/data/campActivities.ts";
import { CAMP_RATE, campQuote, isBookableActivity, isRecord, validateBooking } from "../../../src/lib/campBookingRules.ts";

const activityIds = new Set(campActivityCatalog.filter(isBookableActivity).map((activity) => activity.slug));

export async function submit(body: unknown) {
  const error = validateBooking(body, activityIds, { allowLegacy: true });
  if (error || !isRecord(body) || !isRecord(body.contact)) return failure(error || "Invalid contact details.");
  // Preserve the exact payload for retries from the previous website.
  if (!("transportation" in body)) return save("camp-bookings", body, body.contact);
  if (!isRecord(body.participants) || !Array.isArray(body.dates)) return failure("Invalid camp plan.");
  const { adults, children, bookingType } = body.participants;
  const quote = campQuote(Number(adults) + Number(children), body.dates.length);
  if (!quote) return failure("Check the participant count and dates.");
  // Prices come from validated counts and dates, never from browser input.
  const details = {
    ...body,
    ...(bookingType === "Batch" && { priority: "Entire batch" }),
    bookingEstimate: {
      dailyRateINR: CAMP_RATE, totalINR: quote.total / 100,
      depositINR: quote.deposit / 100, balanceAfterDepositINR: quote.balance / 100,
      status: "Awaiting confirmation · no payment collected",
    },
  };
  return save("camp-bookings", details, body.contact);
}
