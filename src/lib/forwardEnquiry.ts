import { isLiveSite, siteHeaders } from "./liveSite";
import { readLimitedBody } from "./readLimitedBody";

import { projectUrl, anonKey } from "./chpSupabase";

const endpoint = projectUrl + "/functions/v1/chp-enquiries";

export async function forwardEnquiry(request: Request, route: string, maxBytes: number) {
  const body = await readLimitedBody(request, maxBytes);
  if (body === null) return Response.json({ error: "Submission too large.", message: "Submission too large." }, { status: 413 });
  return saveEnquiryBody(body, route);
}

export async function saveEnquiryBody(body: string, route: string) {
  if (!(await isLiveSite())) {
    const message = "Please submit your request on www.thehimalayancamp.com.";
    return Response.json({ error: message, message }, { status: 403 });
  }
  try {
    const upstream = await fetch(endpoint + "/" + route, {
      method: "POST",
      headers: { ...siteHeaders, Authorization: "Bearer " + anonKey, "Content-Type": "application/json" },
      body, cache: "no-store", signal: AbortSignal.timeout(15000),
    });
    const result = await upstream.json();
    if (upstream.ok && typeof result?.reference === "string") return Response.json({ reference: result.reference }, { status: 201 });
    if ([400, 409, 413, 429].includes(upstream.status)) {
      const message = result.message || result.error || "Please check your submission.";
      return Response.json({ message, error: message }, { status: upstream.status });
    }
  } catch { /* An unconfirmed save must remain retryable. */ }
  const message = "We couldn’t confirm your submission. Please try again.";
  return Response.json({ message, error: message }, { status: 502 });
}
