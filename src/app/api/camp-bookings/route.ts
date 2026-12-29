import { readLimitedBody } from "@/lib/readLimitedBody";
import { saveEnquiryBody } from "@/lib/forwardEnquiry";
import { campActivityCatalog } from "@/data/campActivities";
import { isBookableActivity, isRecord, validateBooking } from "@/lib/campBookingRules";

export const runtime = "nodejs";

const activityIds = new Set(campActivityCatalog.filter(isBookableActivity).map((activity) => activity.slug));

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 64_000) return Response.json({ message: "The booking request is too large." }, { status: 413 });

  const raw = await readLimitedBody(request, 64_000);
  if (raw === null) return Response.json({ message: "Submission too large." }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return Response.json({ message: "The booking request could not be read." }, { status: 400 }); }
  const preview = process.env.CHP_CAMP_PREVIEW === "true";
  const validationError = validateBooking(body, activityIds);
  if (validationError || !isRecord(body) || !isRecord(body.participants)) {
    return Response.json({ message: validationError || "Invalid booking request." }, { status: 400 });
  }

  if (preview) {
    return Response.json({ preview: true });
  }

  const backendUrl = process.env.CHP_BOOKING_API_URL;
  const bookingKey = process.env.CHP_BOOKING_API_KEY;
  const saved = await saveEnquiryBody(raw, "camp-bookings");
  if (!saved.ok || !backendUrl || !bookingKey) return saved;

  let endpoint: URL;
  try {
    endpoint = new URL("/camp-bookings", backendUrl);
    if (endpoint.protocol !== "https:" && endpoint.hostname !== "localhost" && endpoint.hostname !== "127.0.0.1") throw new Error("HTTPS is required");
  } catch {
    return Response.json({ message: "Camp booking is temporarily unavailable. Please contact CHP directly." }, { status: 503 });
  }

  // The optional Nest service only accepts Individual and Group, and saves
  // participant metadata as JSON. Keep a batch flag and pickup details there.
  const { transportation, participants, ...legacy } = body;
  const isBatch = participants.bookingType === "Batch";
  const secondary = {
    ...legacy,
    participants: {
      ...participants, transportation,
      ...(isBatch && { bookingType: "Group", batchBooking: true }),
    },
  };
  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json", "x-chp-booking-key": bookingKey },
      body: JSON.stringify(secondary),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    const result = await upstream.json().catch(() => null) as { success?: boolean; data?: { reference?: string }; message?: string } | null;
    if (!upstream.ok || !result?.data?.reference) {
      const message = upstream.status >= 500 ? "We could not save your request right now. Please try again shortly." : result?.message;
      return Response.json({ message: message || "We could not save your request. Please check your details and try again." }, { status: upstream.status >= 500 ? 502 : upstream.status });
    }
    return Response.json({ reference: result.data.reference }, { status: 201 });
  } catch {
    return Response.json({ message: "We could not reach the booking service. Your details have not been submitted; please try again shortly." }, { status: 502 });
  }
}
