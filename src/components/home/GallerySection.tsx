import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { albums } from "@/data/gallery";

export function GallerySection() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="CHP Gallery" subtitle="From the hills around CHP to the peaks of Munsyari and the streets of Pithoragarh." />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {albums.map(({ title, slug, photos }) => (
            <Link key={slug} href={`/gallery#${slug}`}
              className="group relative isolate flex aspect-[5/3] items-end justify-between overflow-hidden rounded-2xl bg-chp-forest p-6 text-white md:aspect-[4/5]">
              <Image fill src={photos[0].src} alt="" className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <span>
                <span className="block text-xs tracking-widest uppercase">{photos.length} photos</span>
                <span className="mt-1 block text-2xl font-semibold">{title}</span>
              </span>
              <ArrowUpRight aria-hidden className="mb-1" />
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/gallery" className="inline-flex rounded-full bg-green-900 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800">
            View complete gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
