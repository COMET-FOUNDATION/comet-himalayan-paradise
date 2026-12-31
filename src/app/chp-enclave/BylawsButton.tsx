import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export function BylawsButton() {
  return (
    <Link
      href="/chp-enclave/bylaws"
      className="inline-flex items-center gap-2 rounded-full bg-green-900 px-7 py-3 font-semibold text-white hover:bg-green-800"
    >
      <FileText size={18} aria-hidden /> CHP Bylaws <ArrowRight size={16} aria-hidden />
    </Link>
  );
}
