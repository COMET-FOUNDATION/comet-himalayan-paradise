import "server-only";
import { projectUrl, anonKey } from "@/lib/chpSupabase";

export async function panelRpc<T>(action: "unlock" | "lock" | "feed", args: Record<string, unknown>): Promise<T> {
  const response = await fetch(projectUrl + "/rest/v1/rpc/chp_panel_" + action, {
    method: "POST", cache: "no-store", headers: { apikey: anonKey, Authorization: "Bearer " + anonKey, "Content-Type": "application/json" },
    body: JSON.stringify(args), signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error("The dashboard is temporarily unavailable.");
  if (action === "lock") return undefined as T;
  return response.json();
}
