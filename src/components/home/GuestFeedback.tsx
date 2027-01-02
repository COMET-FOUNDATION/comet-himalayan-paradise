"use client";

import { useRef, useState, type FormEvent } from "react";
import { Check, LoaderCircle, MessageSquareText, Send, X } from "lucide-react";

const fieldClass = "mt-1.5 block w-full rounded-xl border border-stone-300 bg-white px-3.5 py-3 text-base font-normal text-stone-900 placeholder:text-stone-400 focus:border-chp-forest";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-green-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-800 disabled:opacity-60";

export function GuestFeedback() {
  const dialog = useRef<HTMLDialogElement>(null);
  const requestId = useRef("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") || "").trim();
    if (!message) {
      setError("Please write your feedback before submitting.");
      form.querySelector("textarea")?.focus();
      return;
    }

    setStatus("sending");
    setError("");
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch("/api/guest-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), message, requestId: requestId.current }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.reference) {
        setError(result.error || "We couldn’t confirm your feedback. Please try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      requestId.current = "";
      setStatus("sent");
    } catch {
      setError("We couldn’t confirm your feedback. Your message is still here. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          if (status === "sent") setStatus("idle");
          dialog.current?.showModal();
        }}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-green-900 bg-white px-6 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-50"
      >
        <MessageSquareText size={17} aria-hidden="true" />
        Submit Your Feedback
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="feedback-heading"
        className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-left text-stone-900 shadow-2xl backdrop:bg-emerald-950/55 backdrop:backdrop-blur-xs"
      >
        <div className="relative p-5 sm:p-8">
          <button
            type="button"
            aria-label="Close feedback"
            onClick={() => dialog.current?.close()}
            className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-stone-600 hover:bg-stone-100"
          >
            <X size={20} aria-hidden="true" />
          </button>
          {status === "sent" ? (
            <div className="py-5 text-center" role="status">
              <Check aria-hidden="true" className="mx-auto mb-4 size-12 rounded-full bg-chp-sage p-3 text-green-900" />
              <h2 id="feedback-heading" className="text-2xl font-bold text-chp-forest">Thank you for your feedback</h2>
              <p className="mt-2 text-sm text-stone-600">The CHP team has received your message.</p>
              <button type="button" onClick={() => dialog.current?.close()} className={primary + " mt-6"}>Done</button>
            </div>
          ) : (
            <>
              <h2 id="feedback-heading" className="pr-9 text-2xl font-bold text-chp-forest">Share your feedback</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Your feedback goes privately to the CHP team. All fields are required.
              </p>
              <form
                onSubmit={submit}
                onInput={() => { requestId.current = ""; setError(""); }}
                aria-busy={status === "sending"}
                className="mt-5 space-y-4 text-sm font-semibold"
              >
                <label className="block">
                  Full name
                  <input name="fullName" autoComplete="name" placeholder="Your full name" className={fieldClass}
                    required maxLength={120} pattern=".*\S.*" title="Enter your full name." readOnly={status === "sending"} />
                </label>
                <label className="block">
                  Location
                  <input name="location" autoComplete="address-level2" placeholder="City or town" className={fieldClass}
                    required maxLength={120} pattern=".*\S.*" title="Enter your location." readOnly={status === "sending"} />
                </label>
                <label className="block">
                  Your feedback
                  <textarea name="message" placeholder="What did you enjoy? What could we improve?" className={fieldClass + " min-h-28 resize-y"}
                    rows={4} required maxLength={2000} readOnly={status === "sending"} />
                </label>
                <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
                <button className={primary + " w-full"} type="submit" disabled={status === "sending"}>
                  {status === "sending" ? <LoaderCircle className="animate-spin" size={16} aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                  {status === "sending" ? "Submitting…" : "Submit Feedback"}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
