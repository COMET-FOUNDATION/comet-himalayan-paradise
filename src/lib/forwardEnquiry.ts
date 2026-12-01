import { readLimitedBody } from "./readLimitedBody";

const endpoint = "https://duhvjxxyipcfeywsminh.supabase.co/functions/v1/chp-enquiries";
// This public anonymous key authenticates to the Edge gateway. It has no table privileges.
const anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1aHZqeHh5aXBjZmV5d3NtaW5oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwOTQ3OTAsImV4cCI6MjExMTY3MDc5MH0.BP3Hm7xfsNdoFBsmWN2LIU9XW4CjdWdt4zgvo1KnsM8";

export async function forwardEnquiry(request: Request, route: string, maxBytes: number) {
  const body = await readLimitedBody(request, maxBytes);
  if (body === null) return Response.json({ error: "Submission too large.", message: "Submission too large." }, { status: 413 });
  return saveEnquiryBody(body, route);
}

export async function saveEnquiryBody(body: string, route: string) {
  try {
    const upstream = await fetch(endpoint + "/" + route, {
      method: "POST",
      headers: { Authorization: "Bearer " + anonKey, "Content-Type": "application/json" },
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
