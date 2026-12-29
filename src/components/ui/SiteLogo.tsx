"use client";

import Image, { type ImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteLogo({ alt, ...props }: ImageProps) {
  const pathname = usePathname();
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");
  const campPreview = process.env.CHP_CAMP_PREVIEW === "true" && pathname === "/camp-activities/book";

  if (!campPreview) return <Image {...props} alt={alt} />;

  // Keep the brand visible even if remote storage takes a long time to respond.
  return (
    <span className="relative inline-flex items-center">
      {status !== "ready" && (
        <span className="inline-flex items-center gap-2 text-chp-forest" role="img" aria-label={alt}>
          <span className="font-serif text-[1.7rem] leading-none tracking-tight">CHP</span>
          <span className="border-l border-chp-forest/30 pl-2 text-[9px] leading-[1.3] font-semibold tracking-[0.12em] uppercase">
            Himalayan<br />Paradise
          </span>
        </span>
      )}
      {status !== "missing" && (
        <Image {...props} alt={status === "ready" ? alt : ""}
          className={status === "ready" ? props.className : "absolute inset-0 opacity-0"}
          onLoad={() => setStatus("ready")} onError={() => setStatus("missing")} />
      )}
    </span>
  );
}
