"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_IMAGE_URL =
  "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/dc7ca774-6fbf-41b9-88b1-a339db14e822-gemini-generated-image-re7mtvre7mtvre7m.png";

export function CHPEnclaveHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 0.75], ["0%", "-18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[65vh] min-h-[480px] overflow-hidden bg-black"
    >
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE_URL}
          alt="CHP Enclave"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/55" />
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-6 text-center sm:px-8 sm:pb-10"
      >
        <p className="mb-4 rounded-full border border-white/30 bg-black/25 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:mb-5 sm:px-4 sm:text-xs">
          A New Way to Belong
        </p>
        <h1 className="max-w-full font-serif text-[clamp(2.25rem,6vw,5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white drop-shadow-md">
          CHP Enclave
        </h1>
        <p className="mt-4 max-w-xl text-white drop-shadow-md sm:mt-5">
          <span className="block text-base font-medium leading-snug sm:text-xl">
            Second Home above Clouds.
          </span>
          <span className="mt-2 block text-sm font-normal leading-relaxed text-white/90 sm:text-base">
            Built for Professionals. Blessed by Himalayas
          </span>
        </p>
      </motion.div>
    </section>
  );
}
