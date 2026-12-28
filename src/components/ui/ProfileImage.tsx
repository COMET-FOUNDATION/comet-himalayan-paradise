"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function ProfileImage({ alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    const initials = alt.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("");
    return <span aria-hidden="true" className="grid h-full w-full place-items-center bg-emerald-50 font-semibold text-emerald-900">{initials}</span>;
  }
  return <Image {...props} alt={alt} onError={() => setFailed(true)} />;
}
