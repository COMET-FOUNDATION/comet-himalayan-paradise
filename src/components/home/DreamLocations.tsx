import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// The numbered thumbnails and video links follow page 14 of the CHP Playbook.
const locations = [
  { number: 1, video: "https://youtu.be/n10vbIdwvq4" },
  { number: 2, video: "https://youtu.be/r6ny_GpDKfc" },
  { number: 3, video: "https://youtu.be/Kxh--TeZWCE" },
  { number: 4, video: "https://youtu.be/GaAtV7Qv7QI" },
  { number: 5, video: "https://youtu.be/PORQJ7VmOVM" },
  { number: 6, video: "https://youtu.be/XnA23huYlzo" },
  { number: 7, video: "https://youtu.be/ZJd5U504ro4" },
  { number: 8, video: "https://youtu.be/nVcs_q2i68o" },
  { number: 9, video: "https://youtu.be/-E0AH-djzq4" },
  { number: 10, video: "https://youtu.be/qPkA1lS1GBQ" },
  { number: 11, video: "https://youtu.be/01r1s0JT4vc" },
  { number: 12, video: "https://youtu.be/SAMEJpLQI-U" },
];

export function DreamLocations() {
  return (
    <section id="dream-locations" aria-labelledby="dream-locations-title" className="scroll-mt-16 bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 text-center sm:mb-9">
          <h2 id="dream-locations-title" className="text-2xl font-bold leading-tight text-[#173f32] sm:text-3xl xl:text-4xl">
            CHP – 12 Dream Locations
            <span className="hidden px-3 font-normal text-[#bd6834] lg:inline">|</span>{" "}
            <span className="mt-1 block text-xl font-medium sm:text-2xl lg:mt-0 lg:inline lg:text-[1em]">
              360° Aerial Drone Experience
            </span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-lg">Choose Your Dream Location. Build Your Dream Home.</p>
        </div>
        <ol className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {locations.map(({ number, video }) => (
            <li key={number}>
              <a
                href={video}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Location ${number} – Watch the 360° drone video on YouTube (opens in a new tab)`}
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-900"
              >
                <Image
                  src={`/images/dream-locations/location-${String(number).padStart(2, "0")}.webp`}
                  alt=""
                  width={356}
                  height={200}
                  sizes="(min-width: 1280px) 286px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 47vw"
                  className="aspect-video w-full rounded-xl bg-stone-100 object-contain shadow-sm transition-shadow group-hover:shadow-md"
                />
                <span className="mt-2 flex items-center justify-between gap-1 px-1 text-sm font-semibold text-[#173f32] group-hover:underline group-hover:underline-offset-4 sm:text-base">
                  Location {number}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
