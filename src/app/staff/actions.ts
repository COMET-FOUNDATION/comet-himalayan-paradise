"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { anonKey, projectUrl } from "@/lib/chpSupabase";
import { api, cookieName, isAdmin, staffToken, statuses } from "./data";

export async function requestCode(form:FormData) {
  const email=String(form.get("email")||"").trim().toLowerCase();
  const res=await api("/functions/v1/chp-staff-code",anonKey,{method:"POST",body:JSON.stringify({email})});
  if (!res.ok) redirect("/staff?notice="+(res.status===429?"slow":"delivery"));
  redirect("/staff?step=verify");
}

export async function finishEmailLink(form:FormData) {
  const token=String(form.get("token")||"");
  if (token.length>12000 || !token || !await isAdmin(token)) redirect("/staff?notice=login");
  (await cookies()).set(cookieName,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/staff",maxAge:3600});
  redirect("/staff");
}

export async function signIn(form:FormData) {
  const email = String(form.get("email") || "").trim().toLowerCase();
  const code = String(form.get("code") || "").trim();
  let verification: Record<string,string> = {email,token:code,type:"email"};
  if (code.startsWith("https://")) {
    let link: URL;
    try { link=new URL(code); } catch { redirect("/staff?step=verify&notice=login"); }
    const hash=link.searchParams.get("token");
    if (link.origin!==projectUrl || link.pathname!=="/auth/v1/verify" || !hash)
      redirect("/staff?step=verify&notice=login");
    verification={token_hash:hash,type:"email"};
  }
  const result = await api("/auth/v1/verify", anonKey, {method:"POST",body:JSON.stringify(verification)});
  if (!result.ok) redirect("/staff?step=verify&notice="+(result.status===429?"slow":"login"));
  const session = await result.json();
  if (!session.access_token || !await isAdmin(session.access_token)) redirect("/staff?notice=login");
  (await cookies()).set(cookieName,session.access_token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/staff",maxAge:Math.min(session.expires_in,3600)});
  redirect("/staff");
}
export async function signOut() {
  const jar=await cookies();
  const token=jar.get(cookieName)?.value;
  jar.set(cookieName,"",{path:"/staff",maxAge:0});
  if (token) await api("/auth/v1/logout?scope=local", token,{method:"POST"}).catch(()=>null);
  redirect("/staff");
}
export async function saveFollowUp(form:FormData) {
  const token=await staffToken();
  if (!token) redirect("/staff?notice=expired");
  const id=String(form.get("reference"));
  const status=String(form.get("status"));
  const note=String(form.get("note")||"").trim();
  const revision=Number(form.get("revision"));
  if (!/^[a-f\d-]{36}$/i.test(id)||!statuses.includes(status)||note.length>4000||!Number.isSafeInteger(revision)||revision<0) redirect("/staff?notice=invalid");
  const res=await api("/rest/v1/website_enquiries?select=reference&reference=eq."+id+"&revision=eq."+revision,token,{
    method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({follow_up_status:status,staff_note:note,revision:revision+1}),
  });
  const saved=res.ok && (await res.json()).length===1;
  revalidatePath("/staff");
  redirect("/staff?notice="+(saved?"saved":"conflict"));
}
