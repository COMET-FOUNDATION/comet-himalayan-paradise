import { isLiveSite } from "@/lib/liveSite";
import { guestFeedback } from "@/lib/guestFeedback";
import { readLimitedBody } from "@/lib/readLimitedBody";

export async function POST(request: Request) {
  if (!(await isLiveSite())) return new Response(null, { status: 404 });
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return Response.json({ error: "Use the feedback form on this page." }, { status: 400 });
  }
  try {
    const body = await readLimitedBody(request, 14000);
    if (body === null) return Response.json({ error: "Your message is too long." }, { status: 413 });
    const response = await guestFeedback("submit", body);
    const result = await response.json();
    if (response.ok && typeof result.reference === "string" && result.reference) {
      return Response.json({ reference: result.reference }, { status: 201 });
    }
    if ([400, 409, 413, 429].includes(response.status) && typeof result.error === "string") {
      return Response.json({ error: result.error }, { status: response.status });
    }
  } catch {
    // A retry uses the same request ID when the save could not be confirmed.
  }
  return Response.json({ error: "We couldn’t confirm your feedback. Please try again." }, { status: 503 });
}
