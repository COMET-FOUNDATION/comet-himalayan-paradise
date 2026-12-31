import Image from "next/image";
import { connection } from "next/server";
import type { ComponentProps } from "react";
import { CollectionTabs } from "./CollectionTabs";

export async function CollectionPage({
  title, tabs,
}: ComponentProps<typeof CollectionTabs>) {
  // Resolve the selected tab on the server too, including old bookmarked URLs.
  await connection();

  return (
    <div className="bg-stone-50 pt-16">
      <div className="relative isolate flex min-h-44 items-center justify-center overflow-hidden bg-emerald-950 px-5 py-10 text-center sm:min-h-56 lg:min-h-64">
        <Image
          src="/images/home/hp.jpg" alt="" fill priority sizes="100vw"
          className="-z-20 object-cover object-[center_46%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-[#102d25]/85 via-[#102d25]/60 to-[#102d25]/35" />
        <h1 className="max-w-5xl font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.08] text-white drop-shadow-md">
          {title}
        </h1>
      </div>
      <CollectionTabs title={title} tabs={tabs} />
    </div>
  );
}
