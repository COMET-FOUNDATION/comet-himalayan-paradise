"use client";

import { useRef, useState } from "react";

export function useEnquiry(form: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(false);
  const retry = useRef({ payload: "", key: "" });

  async function submit(fields: Record<string, string>) {
    if (pending.current) return false;
    pending.current = true;
    setLoading(true);
    setError("");
    try {
      const payload = JSON.stringify(fields);
      if (retry.current.payload !== payload) retry.current = { payload, key: crypto.randomUUID() };
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, form, idempotencyKey: retry.current.key }),
      });
      const result = await response.json();
      if (!response.ok || !result.reference) throw new Error(result.message || "Please try again.");
      retry.current = { payload: "", key: "" };
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please check your connection and try again.");
      return false;
    } finally {
      pending.current = false;
      setLoading(false);
    }
  }

  return { submit, loading, error };
}
