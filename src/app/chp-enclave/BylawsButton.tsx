"use client";

import { useRef } from "react";
import { FileText, Mail, X } from "lucide-react";
import { siteEmails } from "@/lib/siteContact";

export function BylawsButton() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-green-900 px-7 py-3 font-semibold text-white hover:bg-green-800"
      >
        <FileText size={18} aria-hidden /> CHP Bylaws
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="bylaws-title"
        aria-describedby="bylaws-info"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="bylaws-title" className="text-2xl font-bold text-emerald-950">CHP Bylaws</h2>
          <button
            type="button" aria-label="Close bylaws" onClick={() => dialog.current?.close()}
            className="cursor-pointer rounded-full p-2 text-emerald-950 hover:bg-stone-100"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <p className="mt-4 leading-relaxed text-slate-600" id="bylaws-info">
          The bylaws are not available online yet. You can request a copy from CHP at {siteEmails.contactPage}.
        </p>
        <a
          href={`mailto:${siteEmails.contactPage}?subject=CHP%20Enclave%20bylaws&body=Please%20share%20the%20current%20CHP%20Enclave%20bylaws.`}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-900 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
        >
          <Mail size={16} aria-hidden /> Request a copy
        </a>
      </dialog>
    </>
  );
}
