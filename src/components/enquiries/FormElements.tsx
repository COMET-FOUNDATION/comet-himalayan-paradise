"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";

export const inputCls =
  "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-green-900/20 focus:border-green-700 transition-colors";
export const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

/* ─── Success message ────────────────────────────────────────────── */
export function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center py-16"
    >
      <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
        <CheckCircle2 className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="text-slate-800 text-xl font-bold mb-2">Request Sent!</h3>
      <p className="text-slate-500 text-sm max-w-xs leading-relaxed mb-6">
        Thank you for reaching out. Our team will get back to you within 24
        hours with a personalised response.
      </p>
      <button
        onClick={onReset}
        className="text-green-800 border border-green-800 text-sm font-semibold px-5 py-2 rounded-xl hover:bg-green-50 transition-colors"
      >
        Submit Another
      </button>
    </motion.div>
  );
}

export function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <button type="submit" disabled={loading}
      className="w-full bg-green-900 hover:bg-green-800 disabled:opacity-60 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Sending…
        </>
      ) : (
        <>
          <Send className="w-4 h-4" />
          {label}
        </>
      )}
    </button>
  );
}

export function FooterNote() {
  return (
    <p className="text-slate-400 text-xs text-center">
      We respond within 24 hours · No spam · Your information is secure
    </p>
  );
}
