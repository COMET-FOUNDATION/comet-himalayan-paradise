import { save } from "./save.ts";

const areas = new Set([
  "Cottages",
  "Holiday camps",
  "Camp activities",
  "Facilities and amenities",
  "Treks and outdoor experiences",
  "Yoga and wellness",
  "Organic farming and Gauseva",
  "Other",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function submit(body: unknown) {
  if (!isRecord(body)) return Response.json({ error: "The enquiry is invalid." }, { status: 400 });

  const allowedKeys = ["idempotencyKey", "name", "email", "phone", "areaOfInterest", "message", "consent"];
  if (Object.keys(body).some((key) => !allowedKeys.includes(key))) return Response.json({ error: "The enquiry contains unsupported fields." }, { status: 400 });
  const { idempotencyKey, name, email, phone, areaOfInterest, message, consent } = body;
  if (typeof idempotencyKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) return Response.json({ error: "Refresh the enquiry form and submit again." }, { status: 400 });
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) return Response.json({ error: "Enter a valid name." }, { status: 400 });
  if (email !== undefined && email !== "" && (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (phone !== undefined && phone !== "" && (typeof phone !== "string" || phone.length > 40 || !/^[+()\d\s.-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) return Response.json({ error: "Enter a valid phone number." }, { status: 400 });
  if (!(typeof email === "string" && email.trim()) && !(typeof phone === "string" && phone.trim())) return Response.json({ error: "Provide a phone number or email address." }, { status: 400 });
  if (typeof areaOfInterest !== "string" || !areas.has(areaOfInterest)) return Response.json({ error: "Choose a valid area of interest." }, { status: 400 });
  if (message !== undefined && message !== "" && (typeof message !== "string" || message.length > 1500)) return Response.json({ error: "Keep your message under 1,500 characters." }, { status: 400 });
  if (consent !== true) return Response.json({ error: "Consent is required before CHP can respond to the enquiry." }, { status: 400 });

  return save("leads", body, { name: name.trim(), email, phone });
}
