import { failure, save } from "./save.ts";
import { campActivityCatalog } from "../../../src/data/campActivities.ts";

type JsonRecord = Record<string, unknown>;
const activityIds = new Set(campActivityCatalog.map((activity) => activity.slug));
const groupTypes = new Set(["Family", "Friends", "Corporate", "School/College", "Other"]);
const dayMs = 24 * 60 * 60 * 1000;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function onlyKeys(value: JsonRecord, keys: string[]) {
  return Object.keys(value).every((key) => keys.includes(key));
}

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function validateBooking(body: unknown): string | undefined {
  if (!isRecord(body)) return "The booking request is invalid.";
  if (!onlyKeys(body, ["idempotencyKey", "mode", "arrivalDate", "departureDate", "dates", "participants", "activitySelections", "accommodation", "contact", "specialRequests", "termsAccepted"])) return "The booking request contains unsupported fields.";
  if (typeof body.idempotencyKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.idempotencyKey)) return "Refresh the page and submit again.";
  if (body.mode !== "activities" && body.mode !== "stay") return "Choose a booking type.";
  if (!isIsoDate(body.arrivalDate)) return "Choose a valid arrival date.";
  const departure = body.departureDate === null ? body.arrivalDate : body.departureDate;
  if (!isIsoDate(departure) || departure < body.arrivalDate) return "Departure date must be on or after arrival.";

  const arrivalMs = Date.parse(`${body.arrivalDate}T00:00:00.000Z`);
  const departureMs = Date.parse(`${departure}T00:00:00.000Z`);
  const expectedDayCount = (departureMs - arrivalMs) / dayMs + 1;
  if (!Array.isArray(body.dates) || body.dates.length !== expectedDayCount) return "The requested dates must be consecutive dates between arrival and departure.";
  const expectedDates = body.dates.map((_, index) => new Date(arrivalMs + index * dayMs).toISOString().slice(0, 10));
  if (body.dates.some((date, index) => date !== expectedDates[index])) return "The requested dates must be consecutive dates between arrival and departure.";

  if (!isRecord(body.participants) || !onlyKeys(body.participants, ["adults", "children", "groupType", "organization", "ageGroups"])) return "Add valid participant details.";
  const { adults, children, groupType, organization } = body.participants;
  if (!Number.isSafeInteger(adults) || (adults as number) < 0 || !Number.isSafeInteger(children) || (children as number) < 0 || (adults as number) + (children as number) < 1) return "Participant counts are invalid.";
  if (typeof groupType !== "string" || !groupTypes.has(groupType)) return "Choose a valid group type.";
  if ((groupType === "Corporate" || groupType === "School/College") && (typeof organization !== "string" || !organization.trim())) return "An organization name is required for this group type.";
  if ((organization !== null && organization !== undefined && (typeof organization !== "string" || organization.length > 200)) || (body.participants.ageGroups !== null && body.participants.ageGroups !== undefined && (typeof body.participants.ageGroups !== "string" || body.participants.ageGroups.length > 300))) return "Participant notes are too long.";

  if (!Array.isArray(body.activitySelections) || body.activitySelections.length !== expectedDates.length) return "Add activity selections for each date.";
  const selectionsSeen = new Set<string>();
  for (const selection of body.activitySelections) {
    if (!isRecord(selection) || !onlyKeys(selection, ["date", "activityIds"]) || !isIsoDate(selection.date) || !expectedDates.includes(selection.date) || selectionsSeen.has(selection.date)) return "The activity date selections are invalid.";
    selectionsSeen.add(selection.date);
    if (!Array.isArray(selection.activityIds) || selection.activityIds.length > 6) return "You can request up to six activities per day.";
    const unique = new Set(selection.activityIds);
    if (unique.size !== selection.activityIds.length) return "An activity cannot be selected more than once on the same day.";
    if (selection.activityIds.some((id) => typeof id !== "string" || !activityIds.has(id))) return "One or more selected activities are not available in the activity list.";
  }

  if (body.mode === "stay" && (!isRecord(body.accommodation) || !onlyKeys(body.accommodation, ["preference", "rooms", "guests", "notes"]))) return "Add valid accommodation preferences for a stay request.";
  if (body.mode === "activities" && body.accommodation !== null) return "Accommodation details are only valid for a stay request.";
  if (isRecord(body.accommodation)) {
    for (const field of ["preference", "notes"] as const) if (body.accommodation[field] !== null && body.accommodation[field] !== undefined && (typeof body.accommodation[field] !== "string" || body.accommodation[field].length > 1500)) return "Accommodation notes are too long.";
    for (const field of ["rooms", "guests"] as const) if (body.accommodation[field] !== null && body.accommodation[field] !== undefined && (!Number.isSafeInteger(body.accommodation[field]) || (body.accommodation[field] as number) < 1)) return "Accommodation counts are invalid.";
    if (body.accommodation.guests !== null && body.accommodation.guests !== undefined && (body.accommodation.guests as number) > (adults as number) + (children as number)) return "Accommodation guests cannot exceed participant count.";
  }
  if (!isRecord(body.contact) || !onlyKeys(body.contact, ["name", "email", "phone", "city", "preferredMethod"])) return "Add valid contact details.";
  const { name, email, phone } = body.contact;
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) return "Enter a valid full name.";
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (typeof phone !== "string" || phone.length > 40 || phone.replace(/\D/g, "").length < 7) return "Enter a valid phone number.";
  if (typeof body.contact.preferredMethod !== "string" || !["Email", "Phone", "WhatsApp"].includes(body.contact.preferredMethod)) return "Choose a valid contact method.";
  if (body.contact.city !== null && body.contact.city !== undefined && (typeof body.contact.city !== "string" || body.contact.city.length > 200)) return "City or country value is too long.";
  if (body.termsAccepted !== true) return "Acknowledge the booking terms before submitting.";
  if (typeof body.specialRequests === "string" && body.specialRequests.length > 4000) return "Special requests are too long.";
  return undefined;
}

export async function submit(body: unknown) {
  const error = validateBooking(body);
  if (error || !isRecord(body) || !isRecord(body.contact)) return failure(error || "Invalid contact details.");
  return save("camp-bookings", body, body.contact);
}
