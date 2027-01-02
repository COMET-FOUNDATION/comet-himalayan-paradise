import "server-only";
import { siteHeaders } from "./liveSite";
import { anonKey, projectUrl } from "./chpSupabase";

export function guestFeedback(route: "submit" | "staff", body: string) {
  return fetch(projectUrl + "/functions/v1/chp-guest-feedback/" + route, {
    method: "POST",
    headers: { ...siteHeaders, Authorization: "Bearer " + anonKey, "Content-Type": "application/json" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
}
