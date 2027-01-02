import "server-only";
import { anonKey, projectUrl } from "./chpSupabase";

export function previewFeedback(route: "submit" | "staff", body: string) {
  if (process.env.CHP_FEEDBACK_PREVIEW !== "true") throw new Error("Not a feedback preview.");
  return fetch(projectUrl + "/functions/v1/chp-preview-feedback/" + route, {
    method: "POST",
    headers: { Authorization: "Bearer " + anonKey, "Content-Type": "application/json" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
}
