import { failure, save } from "./save.ts";

import { bookingAlert } from "./booking-alert.ts";
import { cottages, interests, meals, nightlyRate, rupees, stayNights, todayInIndia } from "../../../src/lib/homestay.ts";

const forms = {
  homestay: ["cottageType", "checkIn", "checkOut", "guests", "childrenUnder5", "aadhaarLast4",
    "mealPreference", "interests", "requirements"],
  plot: ["message"],
  query: ["query"], journey: ["interest", "days", "dates", "message"],
  cottage: ["cottageType", "checkIn", "checkOut", "guests", "requirements"],
  dreamspace: ["spaceType", "duration", "checkIn", "vision"],
  gateways: ["interest", "message"], "second-home": ["stayType", "checkIn", "guests", "message"],
  "growth-partner": ["city", "interest", "message"], "business-investment": ["investmentType", "message"],
  gauseva: ["interest", "message"],
};

export async function submit(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return failure("Invalid form.");
  const { form, idempotencyKey, ...fields } = body as Record<string, unknown>;
  if (typeof form !== "string" || !Object.hasOwn(forms, form)) return failure("Unknown form.");
  if (typeof idempotencyKey !== "string" || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(idempotencyKey)) return failure("Refresh the form and try again.");
  const allowed = ["name", "email", "phone", ...forms[form as keyof typeof forms]];
  const data: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (!allowed.includes(key) || typeof value !== "string" || value.length > 4000) return failure("Please check your fields and keep each answer under 4,000 characters.");
    data[key] = value.trim();
  }
  if (!data.name || data.name.length > 120) return failure("Please enter your full name.");
  if (!data.email || data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return failure("Please enter a valid email.");
  if ((data.phone || !["query", "journey"].includes(form)) && (!data.phone || data.phone.length > 40 || data.phone.replace(/\D/g, "").length < 7)) return failure("Please enter a valid phone number.");
  if ((form === "query" && !data.query) || (form === "dreamspace" && !data.vision) || (form === "growth-partner" && !data.city) || (form === "gauseva" && !data.interest)) return failure("Please complete all required fields.");
  if (form === "cottage" && (!/^\d{4}-\d{2}-\d{2}$/.test(data.checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(data.checkOut) || data.checkOut <= data.checkIn)) return failure("Choose a check-out date after check-in.");
  if (form === "homestay") {
    const nights = stayNights(data.checkIn, data.checkOut);
    if (!nights || data.checkIn < todayInIndia()) return failure("Choose valid future dates or check in today.");
    if (!cottages.includes(data.cottageType)) return failure("Please select a cottage.");
    if (!/^[1-9]\d*$/.test(data.guests) || !Number.isSafeInteger(Number(data.guests)) ||
        !/^\d+$/.test(data.childrenUnder5) || Number(data.childrenUnder5) > Number(data.guests)) {
      return failure("Include children under five in the total guest count.");
    }
    if (data.aadhaarLast4 && !/^\d{4}$/.test(data.aadhaarLast4)) return failure("Enter only the last four digits.");
    if (!meals.includes(data.mealPreference)) return failure("Please choose a meal preference.");
    if (data.interests && data.interests.split(", ").some(choice => !interests.includes(choice))) {
      return failure("Please check your selected interests.");
    }
    data.nights = String(nights);
    data.nightlyRate = rupees(nightlyRate);
    data.totalAmount = rupees(nights * nightlyRate);
  }

  // The existing cottage category also contains earlier booking requests.
  const category = form === "homestay" ? "cottage" : form;
  const response = await save(category, { ...data, idempotencyKey }, data);
  if (response.ok && (form === "homestay" || form === "plot")) {
    const { reference } = await response.clone().json();
    EdgeRuntime.waitUntil(bookingAlert(reference, form));
  }
  return response;
}
