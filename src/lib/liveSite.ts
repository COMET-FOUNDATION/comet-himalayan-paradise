import "server-only";
import { headers } from "next/headers";

export async function isLiveSite() {
  if (process.env.CHP_LIVE_SITE !== "true") return false;
  const request = await headers();
  let host = request.get("host")?.toLowerCase() ?? "";
  // After a server action Next may render the destination over its loopback listener.
  // Never substitute a forwarded host on requests addressed to another public site.
  if (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) {
    host = request.get("x-forwarded-host")?.toLowerCase() ?? "";
  }
  return /^(www\.)?thehimalayancamp\.com(:443)?$/.test(host);
}

// Distinguish the current website from retired builds. Staff sessions are verified separately.
export const siteHeaders = { "X-CHP-Site": "www.thehimalayancamp.com" };
