export async function save(form: string, data: Record<string, unknown>, contact: Record<string, unknown>) {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const response = await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/save_website_enquiry", {
    method: "POST",
    headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      source_form: form, submission_id: data.idempotencyKey,
      contact_name: contact.name, contact_email: contact.email || null,
      contact_phone: contact.phone || null, form_details: data,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    return failure(response.status === 409 ? "This request has already been submitted with different details." : "We couldn’t save your enquiry. Please try again.", response.status === 409 ? 409 : 502);
  }
  const reference = await response.json();
  if (typeof reference !== "string" || !reference) return failure("Please retry your submission.", 502);
  return Response.json({ reference }, { status: 201 });
}

export function failure(message: string, status = 400) {
  return Response.json({ message, error: message }, { status });
}
