import { failure, save } from "./save.ts";

const forms = {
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
  return save(form, { ...data, idempotencyKey }, data);
}
