import "server-only";
import { cookies } from "next/headers";
import { anonKey, projectUrl } from "@/lib/chpSupabase";

export const cookieName = "chp_staff";
export const statuses = ["New", "Contacted", "Closed"];
export const forms: Record<string,string> = {
  query:"General query", journey:"Journey planning", cottage:"Cottage booking", dreamspace:"Dream space",
  gateways:"Gateways", "second-home":"Second home", "growth-partner":"Growth partnership",
  "business-investment":"Business investment", gauseva:"Gauseva", leads:"General lead",
  "trek-enquiries":"Trek enquiry", "camp-bookings":"Camp booking",
};
export type Enquiry = {reference:string; received_at:string; name:string; email:string|null; phone:string|null; form_type:string; details: Record<string,unknown>; follow_up_status:string; staff_note:string; revision:number};

export function api(path:string, token:string, init: RequestInit = {}) {
  return fetch(projectUrl + path, {
    ...init, cache:"no-store", signal:AbortSignal.timeout(12000),
    headers:{apikey:anonKey, Authorization:"Bearer "+token, "Content-Type":"application/json", ...init.headers},
  });
}

export async function isAdmin(token:string) {
  const res = await api("/rest/v1/rpc/chp_staff_access", token, {method:"POST",body:"{}"});
  if (res.status === 401 || res.status === 403) return false;
  if (!res.ok) throw new Error("Unable to check staff access");
  return (await res.json()) === true;
}

export async function staffToken() {
  const token = (await cookies()).get(cookieName)?.value;
  return token && await isAdmin(token) ? token : null;
}
