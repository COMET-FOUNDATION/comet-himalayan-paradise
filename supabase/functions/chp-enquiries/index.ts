import { submit as lead } from "./leads.ts";
import { submit as trek } from "./trek-enquiries.ts";
import { submit as camp } from "./camp-bookings.ts";
import { submit as enquiry } from "./forms.ts";
import { failure } from "./save.ts";
import { readLimitedBody } from "../../../src/lib/readLimitedBody.ts";

const handlers = {
  leads: { submit: lead, bytes: 5000 },
  "trek-enquiries": { submit: trek, bytes: 16000 },
  "camp-bookings": { submit: camp, bytes: 64000 },
  enquiries: { submit: enquiry, bytes: 24000 },
};

Deno.serve(async (request) => {
  if (request.method !== "POST") return failure("Use POST.", 405);
  // Old Netlify copies predate this site marker. Keep validation and storage off for them.
  if (request.headers.get("X-CHP-Site") !== "www.thehimalayancamp.com") {
    return failure("Please submit your request on www.thehimalayancamp.com.", 403);
  }
  const route = new URL(request.url).pathname.split("/").pop() || "";
  if (!Object.hasOwn(handlers, route)) return failure("Unknown form route.", 404);
  const handler = handlers[route as keyof typeof handlers];
  try {
    const raw = await readLimitedBody(request, handler.bytes);
    if (raw === null) return failure("Submission too large.", 413);
    let data: unknown;
    try { data = JSON.parse(raw); } catch { return failure("Invalid submission."); }
    return await handler.submit(data);
  } catch {
    return failure("We couldn’t save your enquiry. Please try again.", 502);
  }
});
