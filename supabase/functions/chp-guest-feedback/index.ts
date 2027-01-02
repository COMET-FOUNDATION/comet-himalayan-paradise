import { readLimitedBody } from "../../../src/lib/readLimitedBody.ts";

const rest = Deno.env.get("SUPABASE_URL") + "/rest/v1/";
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
const table = rest + "chp_guest_feedback";
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const headers = (key: string) => ({
  "X-CHP-Site": "www.thehimalayancamp.com", apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json",
});
function reply(data: object, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}
const fail = (error: string, status = 400) => reply({ error }, status);

async function inbox({ ticket, page }: Record<string, unknown>) {
  if (typeof ticket !== "string" || !/^[a-f0-9]{64}$/.test(ticket)) return fail("Sign in first.", 401);
  if (typeof page !== "number" || !Number.isSafeInteger(page) || page < 1 || page > 100000) return fail("Invalid page.");

  // Validate the existing staff session on every request. Never return booking data here.
  const session = await fetch(rest + "rpc/chp_panel_feed", {
    method: "POST", headers: headers(anon),
    body: JSON.stringify({ ticket, page_number: 1, category: "guest-feedback" }),
    signal: AbortSignal.timeout(5000),
  });
  if (!session.ok) return fail("Could not check the staff session.", 503);
  const staff = await session.json();
  if (!staff || !Array.isArray(staff.items)) return fail("Sign in first.", 401);

  const offset = (page - 1) * 20;
  const list = await fetch(table + "?select=request_id,received_at,full_name,location,message" +
    "&order=received_at.desc,request_id.asc&limit=21&offset=" + offset, {
    headers: headers(service), signal: AbortSignal.timeout(5000),
  });
  if (!list.ok) return fail("Feedback is temporarily unavailable.", 503);
  const rows = await list.json();
  return reply({ items: rows.slice(0, 20), hasNext: rows.length > 20 });
}

async function submit(fields: Record<string, unknown>) {
  const { requestId, fullName, location, message, website } = fields;
  if (typeof requestId !== "string" || !uuid.test(requestId) || website ||
      Object.keys(fields).some(k => !["requestId", "fullName", "location", "message", "website"].includes(k))) {
    return fail("Invalid submission. Refresh the page and try again.");
  }
  if (typeof fullName !== "string" || !fullName.trim() || fullName.length > 120 || /[\r\n]/.test(fullName)) {
    return fail("Enter your full name.");
  }
  if (typeof location !== "string" || !location.trim() || location.length > 120 || /[\r\n]/.test(location)) {
    return fail("Enter your location.");
  }
  if (typeof message !== "string" || !message.trim() || message.length > 2000) {
    return fail("Enter feedback of up to 2,000 characters.");
  }
  if ([fullName, location, message].some(value => value.includes("\0"))) return fail("Invalid text.");
  const entry = { request_id: requestId, full_name: fullName.trim(), location: location.trim(), message: message.trim() };
  const saved = await fetch(table, {
    method: "POST", headers: headers(service),
    body: JSON.stringify(entry), signal: AbortSignal.timeout(6000),
  });
  if (saved.status === 409) {
    // A lost response may lead to a retry. Do not create a duplicate or overwrite an earlier submission.
    const prior = await fetch(table + "?select=full_name,location,message&request_id=eq." + requestId, {
      headers: headers(service), signal: AbortSignal.timeout(4000),
    });
    if (!prior.ok) return fail("Please try again.", 503);
    const [row] = await prior.json();
    if (!row || row.full_name !== entry.full_name || row.location !== entry.location || row.message !== entry.message) {
      return fail("Your message has changed. Please edit it and try again.", 409);
    }
  } else if (!saved.ok) {
    return fail("Could not save feedback. Please try again.", 503);
  }
  return reply({ reference: requestId }, 201);
}

Deno.serve(async (request) => {
  if (request.method !== "POST") return fail("Use POST.", 405);
  if (request.headers.get("X-CHP-Site") !== "www.thehimalayancamp.com") {
    return fail("Use the live CHP website.", 403);
  }
  const route = new URL(request.url).pathname.split("/").pop();
  if (route !== "submit" && route !== "staff") return fail("Unknown route.", 404);
  try {
    const body = await readLimitedBody(request, 14000);
    if (body === null) return fail("Feedback is too long.", 413);
    const fields = JSON.parse(body);
    if (!fields || typeof fields !== "object" || Array.isArray(fields)) return fail("Invalid submission.");
    return await (route === "submit" ? submit(fields) : inbox(fields));
  } catch (err) {
    if (err instanceof SyntaxError) return fail("Invalid submission.");
    return fail("Feedback is temporarily unavailable.", 503);
  }
});
