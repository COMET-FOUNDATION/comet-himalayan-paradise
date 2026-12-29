// Shared by the Next.js route and Supabase. Callers pass the public activity IDs.
type JsonRecord = Record<string, unknown>;
export const MAX_ACTIVITIES_PER_DAY = 4;
export const BATCH_MINIMUM = 10;
export const CAMP_RATE = 1499;
// The booking records which document to bring. Identification takes place at check-in.
export const campPhotoIds = ["Aadhaar", "Passport", "Driving licence", "Voter ID"] as const;

export function photoIdError(value: unknown) {
  if (!campPhotoIds.some((type) => type === value)) return "Choose the photo ID you’ll show at check-in.";
}

export function campNotesError(notes: string) {
  if (/(?:^|[^\d+])\d{4}[\s-]*\d{4}[\s-]*\d{4}(?!\d)/.test(notes)) {
    return "Remove the 12-digit number from special requests. Show your ID at check-in instead.";
  }
}

export const boardingPoints = [
  "Delhi Airport", "Delhi Railway Station", "Bareilly Airport", "Pantnagar Airport",
  "Pithoragarh Airport", "Pithoragarh City", "Other",
] as const;

export function campQuote(people: number, days: number) {
  if (!Number.isSafeInteger(days) || days < 1 || !Number.isSafeInteger(people) || people < 1) return null;
  const total = CAMP_RATE * 100 * people * days;
  if (!Number.isSafeInteger(total) || total <= 0) return null;
  // Round once to the nearest paisa, then derive the balance by subtraction.
  const deposit = Math.round(total / 3);
  return { total, deposit, balance: total - deposit };
}

export type CampTransport = { needed: boolean; point: string | null; other: string | null };

export function transportError(value: unknown) {
  if (!isRecord(value) || !onlyKeys(value, ["needed", "point", "other"]) || typeof value.needed !== "boolean") {
    return "Tell us if you need transportation.";
  }
  if (!value.needed) {
    if (value.point !== null || value.other !== null) return "Remove the boarding point if you do not need a pickup.";
    return;
  }
  if (!boardingPoints.some((place) => place === value.point)) return "Choose a boarding point.";
  if (value.point === "Other") {
    if (typeof value.other !== "string" || !value.other.trim() || value.other.length > 160) return "Enter your boarding point.";
  } else if (value.other !== null) return "Check your boarding point.";
}

export const groupTypes = ["Family", "Friends", "Corporate", "School/College", "Other"] as const;
const dayMs = 24 * 60 * 60 * 1000;

// Both sessions are included by default. Only filter the booking choices.
export function isBookableActivity({ slug }: { slug: string }) {
  return slug !== "ice-breakers" && slug !== "closing-ceremony";
}

export function isRecord(value: unknown): value is JsonRecord {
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

export function validateBooking(body: unknown, activityIds: ReadonlySet<string>, { allowLegacy = false } = {}): string | undefined {
  if (!isRecord(body)) return "The booking request is invalid.";
  const fields = ["idempotencyKey", "mode", "arrivalDate", "departureDate", "dates", "participants", "activitySelections", "accommodation", "transportation", "contact", "specialRequests", "termsAccepted"];
  if (!onlyKeys(body, fields)) return "The booking request contains unsupported fields.";
  if (typeof body.idempotencyKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.idempotencyKey)) return "Refresh the page and submit again.";
  if (body.mode !== "activities" || body.accommodation !== null) return "Please use Homestay Booking for accommodation.";
  if (!isIsoDate(body.arrivalDate)) return "Choose a valid arrival date.";
  const departure = body.departureDate === null ? body.arrivalDate : body.departureDate;
  if (!isIsoDate(departure) || departure < body.arrivalDate) return "Departure date must be on or after arrival.";

  const arrivalMs = Date.parse(`${body.arrivalDate}T00:00:00.000Z`);
  const departureMs = Date.parse(`${departure}T00:00:00.000Z`);
  const expectedDayCount = (departureMs - arrivalMs) / dayMs + 1;
  if (!Array.isArray(body.dates) || body.dates.length !== expectedDayCount) return "The requested dates must be consecutive dates between arrival and departure.";
  const expectedDates = body.dates.map((_, index) => new Date(arrivalMs + index * dayMs).toISOString().slice(0, 10));
  if (body.dates.some((date, index) => date !== expectedDates[index])) return "The requested dates must be consecutive dates between arrival and departure.";

  if (!isRecord(body.participants) || !onlyKeys(body.participants, ["bookingType", "adults", "children", "groupType", "organization", "ageGroups"])) return "Add valid participant details.";
  const { bookingType, adults, children, groupType, organization, ageGroups } = body.participants;
  // Old clients submit only Individual and Group bookings, without transport.
  if (!allowLegacy || "transportation" in body || bookingType === "Batch") {
    const error = transportError(body.transportation);
    if (error) return error;
  }
  if (typeof adults !== "number" || typeof children !== "number" ||
      !Number.isSafeInteger(adults) || !Number.isSafeInteger(children) ||
      adults < 0 || children < 0 || !Number.isSafeInteger(adults + children)) {
    return "Enter valid adult and child counts.";
  }
  if (bookingType === "Individual") {
    if (adults + children !== 1 || groupType !== null || organization !== null || ageGroups !== null) {
      return "Individual bookings are for one participant.";
    }
  } else if (bookingType === "Group" || bookingType === "Batch") {
    if (bookingType === "Batch" && adults + children < BATCH_MINIMUM) return `Batch bookings require at least ${BATCH_MINIMUM} participants.`;
    if (adults + children < 2) return "Add at least two participants or choose Individual.";
    if (!groupTypes.some((type) => type === groupType)) return "Choose a valid group type.";
    if ((groupType === "Corporate" || groupType === "School/College") &&
        (typeof organization !== "string" || !organization.trim())) return "Enter the organisation name.";
    if ((organization != null && (typeof organization !== "string" || organization.length > 200)) ||
        (ageGroups != null && (typeof ageGroups !== "string" || ageGroups.length > 300))) return "Participant notes are too long.";
  } else {
    return "Choose a valid booking type.";
  }
  if (!campQuote(adults + children, expectedDayCount)) return "Check the participant count and dates.";

  if (!Array.isArray(body.activitySelections) || body.activitySelections.length !== expectedDates.length) return "Add activity selections for each date.";
  const selectionsSeen = new Set<string>();
  for (const selection of body.activitySelections) {
    if (!isRecord(selection) || !onlyKeys(selection, ["date", "activityIds"]) || !isIsoDate(selection.date) || !expectedDates.includes(selection.date) || selectionsSeen.has(selection.date)) return "The activity date selections are invalid.";
    selectionsSeen.add(selection.date);
    if (!Array.isArray(selection.activityIds) || selection.activityIds.length > MAX_ACTIVITIES_PER_DAY) return `Choose up to ${MAX_ACTIVITIES_PER_DAY} activities per day.`;
    const unique = new Set(selection.activityIds);
    if (unique.size !== selection.activityIds.length) return "An activity cannot be selected more than once on the same day.";
    if (selection.activityIds.some((id) => typeof id !== "string" || !activityIds.has(id))) return "One or more selected activities are not available in the activity list.";
  }

  if (!isRecord(body.contact) || !onlyKeys(body.contact, ["name", "age", "email", "phone", "city", "photoIdType", "preferredMethod"])) return "Add valid contact details without ID numbers.";
  const { name, email, phone, age, photoIdType } = body.contact;
  if (typeof age !== "number" || !Number.isInteger(age) || age < 1 || age > 125) return "Enter a valid age.";
  const idError = photoIdError(photoIdType);
  if (idError) return idError;
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) return "Enter a valid full name.";
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (typeof phone !== "string" || phone.length > 40 || phone.replace(/\D/g, "").length < 7) return "Enter a valid phone number.";
  if (typeof body.contact.preferredMethod !== "string" || !["Email", "Phone", "WhatsApp"].includes(body.contact.preferredMethod)) return "Choose a valid contact method.";
  if (body.contact.city !== null && body.contact.city !== undefined && (typeof body.contact.city !== "string" || body.contact.city.length > 200)) return "City or country value is too long.";
  if (body.termsAccepted !== true) return "Acknowledge the booking terms before submitting.";
  if (body.specialRequests != null && (typeof body.specialRequests !== "string" || body.specialRequests.length > 4000)) return "Special requests are too long.";
  if (typeof body.specialRequests === "string") return campNotesError(body.specialRequests);
  return undefined;
}
