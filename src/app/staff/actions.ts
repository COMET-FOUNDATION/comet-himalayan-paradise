"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { panelRpc } from "./data";

const cookieOptions = { path: "/staff", httpOnly: true, sameSite: "strict" as const, secure: process.env.NODE_ENV === "production" };

export async function unlock(form: FormData) {
  const code = form.get("code");
  const feedback = form.get("view") === "feedback";
  const retry = feedback ? "/staff?view=feedback&notice=" : "/staff?notice=";
  if (typeof code !== "string" || !code || code.length > 72) redirect(retry + "denied");
  const result = await panelRpc<{ status: string; ticket?: string }>("unlock", { code }).catch(() => null);
  if (!result?.ticket || !/^[a-f0-9]{64}$/.test(result.ticket)) {
    const notice = result?.status === "limited" ? "limited" : result?.status === "denied" ? "denied" : "unavailable";
    redirect(retry + notice);
  }
  (await cookies()).set("chp_panel", result.ticket, { ...cookieOptions, maxAge: 28800 });
  redirect(feedback ? "/staff/feedback" : "/staff");
}

export async function lock() {
  const jar = await cookies();
  const ticket = jar.get("chp_panel")?.value;
  if (ticket) await panelRpc("lock", { ticket });
  jar.set("chp_panel", "", { ...cookieOptions, maxAge: 0 });
  redirect("/staff");
}
