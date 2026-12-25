import { siteEmails } from "../../../src/lib/siteContact.ts";

// Keep contact and identity details in the access-controlled panel.
export async function bookingAlert(reference: string, type: string) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const sender = Deno.env.get("CHP_BOOKING_FROM");
  if (!apiKey || !sender) {
    console.error("Booking alert unavailable: configure RESEND_API_KEY and CHP_BOOKING_FROM", reference);
    return;
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiKey,
          "Content-Type": "application/json",
          "Idempotency-Key": "chp-booking/" + reference,
        },
        body: JSON.stringify({
          from: sender,
          to: [siteEmails.contactPage],
          subject: "CHP · New " + type + " request",
          text: "A new " + type + " request is ready for review.\n\nReference: " + reference +
            "\nOpen the staff panel: https://www.thehimalayancamp.com/staff",
        }),
        signal: AbortSignal.timeout(5000),
      });
      await response.body?.cancel();
      if (response.ok) return;
      if (response.status < 500 && response.status !== 429) {
        console.error("Booking alert rejected", reference, response.status);
        return;
      }
    } catch {
      // Retry transient failures with the same message key.
    }
    if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
  }
  console.error("Booking alert failed after retries", reference);
}
