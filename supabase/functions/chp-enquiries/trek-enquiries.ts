import { failure, save } from "./save.ts";
import { treks } from "../../../src/data/treks.ts";

const trekById = new Map(treks.map((trek) => [trek.id, trek]));
const preferredMethods = new Set(["Email", "Phone", "WhatsApp"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function todayInIndia() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function validateBody(body: unknown):
  | { error: string }
  | {
      idempotencyKey: string;
      selectedTreks: { trekId: string; trekName: string }[];
      arrivalDate: string;
      departureDate: string;
      fullName: string;
      email: string;
      mobile: string;
      country: string;
      preferredContactMethod: string;
      specialRequests?: string;
      additionalInformation?: string;
      consent: true;
    } {
  if (!isRecord(body)) return { error: "The trek enquiry is invalid." };
  const allowedKeys = [
    "idempotencyKey",
    "selectedTreks",
    "arrivalDate",
    "departureDate",
    "fullName",
    "email",
    "mobile",
    "country",
    "preferredContactMethod",
    "specialRequests",
    "additionalInformation",
    "consent",
  ];
  if (Object.keys(body).some((key) => !allowedKeys.includes(key))) {
    return { error: "The trek enquiry contains unsupported fields." };
  }
  if (
    typeof body.idempotencyKey !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      body.idempotencyKey,
    )
  ) {
    return { error: "Refresh the enquiry form and submit again." };
  }

  if (
    !Array.isArray(body.selectedTreks) ||
    body.selectedTreks.length === 0 ||
    body.selectedTreks.length > trekById.size ||
    body.selectedTreks.some((id) => typeof id !== "string" || !trekById.has(id))
  ) {
    return { error: "Choose at least one valid trek." };
  }
  const selectedIds = body.selectedTreks as string[];
  if (new Set(selectedIds).size !== selectedIds.length) {
    return { error: "A trek can only be selected once." };
  }
  if (!isIsoDate(body.arrivalDate) || body.arrivalDate < todayInIndia()) {
    return { error: "Choose an arrival date that is today or later." };
  }
  if (!isIsoDate(body.departureDate) || body.departureDate <= body.arrivalDate) {
    return { error: "Departure date must be later than arrival date." };
  }
  if (typeof body.fullName !== "string" || body.fullName.trim().length < 2 || body.fullName.length > 120) {
    return { error: "Enter a valid full name." };
  }
  if (
    typeof body.email !== "string" ||
    body.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    return { error: "Enter a valid email address." };
  }
  if (
    typeof body.mobile !== "string" ||
    body.mobile.length > 40 ||
    !/^[+()\d\s.-]+$/.test(body.mobile) ||
    body.mobile.replace(/\D/g, "").length < 7
  ) {
    return { error: "Enter a valid mobile number." };
  }
  if (typeof body.country !== "string" || body.country.trim().length < 2 || body.country.length > 100) {
    return { error: "Enter your country." };
  }
  if (typeof body.preferredContactMethod !== "string" || !preferredMethods.has(body.preferredContactMethod)) {
    return { error: "Choose a preferred contact method." };
  }
  if (body.specialRequests !== undefined && (typeof body.specialRequests !== "string" || body.specialRequests.length > 4000)) {
    return { error: "Keep special requests under 4,000 characters." };
  }
  if (body.additionalInformation !== undefined && (typeof body.additionalInformation !== "string" || body.additionalInformation.length > 4000)) {
    return { error: "Keep additional information under 4,000 characters." };
  }
  if (body.consent !== true) {
    return { error: "Please confirm CHP may contact you about this enquiry." };
  }

  return {
    idempotencyKey: body.idempotencyKey,
    selectedTreks: selectedIds.map((id) => ({
      trekId: id,
      trekName: trekById.get(id)!.name,
    })),
    arrivalDate: body.arrivalDate,
    departureDate: body.departureDate,
    fullName: body.fullName.trim(),
    email: body.email.trim(),
    mobile: body.mobile.trim(),
    country: body.country.trim(),
    preferredContactMethod: body.preferredContactMethod,
    specialRequests: typeof body.specialRequests === "string" ? body.specialRequests.trim() : undefined,
    additionalInformation:
      typeof body.additionalInformation === "string" ? body.additionalInformation.trim() : undefined,
    consent: true,
  };
}

export async function submit(body: unknown) {
  const data = validateBody(body);
  if ("error" in data) return failure(data.error);
  return save("trek-enquiries", data, { name: data.fullName, email: data.email, phone: data.mobile });
}
