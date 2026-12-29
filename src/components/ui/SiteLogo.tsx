"use client";

import Image, { type ImageProps } from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteLogo({ alt, ...props }: ImageProps) {
  const pathname = usePathname();
  const [missing, setMissing] = useState(false);
  const campPreview = process.env.CHP_CAMP_PREVIEW === "true" && pathname === "/camp-activities/book";

  if (campPreview && missing) {
    return (
      <span className="inline-flex items-center gap-2 text-chp-forest" role="img" aria-label={alt}>
        <span className="font-serif text-[1.7rem] leading-none tracking-tight">CHP</span>
        <span className="border-l border-chp-forest/30 pl-2 text-[9px] leading-[1.3] font-semibold tracking-[0.12em] uppercase">
          Himalayan<br />Paradise
        </span>
      </span>
    );
  }
  return <Image {...props} alt={alt} onError={campPreview ? () => setMissing(true) : undefined} />;
}
