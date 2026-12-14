"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { albums } from "@/data/gallery";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

export default function GalleryPage() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const album = albums.find(item => item.slug === hash) ?? albums[0];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-8 lg:pt-36">
      <header className="text-center">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#995127] uppercase">Kumaon · Uttarakhand</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-chp-forest sm:text-6xl">CHP Gallery</h1>
        <nav aria-label="Photo collections" className="mx-auto mt-7 flex w-fit rounded-full border border-black/10 bg-white p-1">
          {albums.map(item => (
            <a key={item.slug} href={`#${item.slug}`}
              aria-current={item === album ? "location" : undefined}
              className={`rounded-full px-2.5 py-3 text-[11px] font-semibold sm:px-6 sm:text-sm ${item === album ? "bg-chp-forest text-white" : "text-chp-forest hover:bg-chp-sage"}`}>
              {item.title}
            </a>
          ))}
        </nav>
      </header>
      <Collection key={album.slug} album={album} />
    </div>
  );
}

function Collection({ album }: { album: typeof albums[number] }) {
  const { photos, title, slug } = album;
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const photo = photos[index];
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  useEffect(() => {
    const node = dialog.current;
    const previous = document.body.style.overflow;
    function restore() { document.body.style.overflow = previous; }
    node?.addEventListener("close", restore);
    return () => {
      node?.removeEventListener("close", restore);
      restore();
    };
  }, []);

  return (
    <section aria-label={title} className="mt-8">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
        {photos.map(({ src, alt, credit }, i) => (
          <button key={src} aria-label={`Open photo ${i + 1}: ${alt}`}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
              document.body.style.overflow = "hidden";
            }}
            className={`group relative isolate cursor-zoom-in overflow-hidden rounded-xl bg-chp-sage sm:rounded-2xl ${i === 0 ? "col-span-2 aspect-[3/2] sm:aspect-auto" : i === 1 ? "col-span-2 aspect-[2/1] sm:col-span-1 sm:aspect-[4/5]" : "aspect-[5/4]"} ${i === 11 ? "sm:col-span-3 sm:aspect-[3/1]" : ""}`}>
            <Image fill src={src} alt={alt} loading={i < 2 ? "eager" : "lazy"}
              style={{ objectPosition: credit?.position }}
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
            {i === 0 && (
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-5 pt-16 pb-5 text-left text-white sm:p-9 sm:pt-28">
                <span className="block text-xs tracking-widest uppercase">{slug === "barabisi" ? "Barabisi · " : ""}{photos.length} photos</span>
                <span className="mt-1 block text-2xl font-semibold sm:text-4xl">{title}</span>
              </span>
            )}
            <Maximize2 aria-hidden className="absolute top-3 right-3 rounded-full bg-black/45 p-2 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" size={36} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={title} className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none bg-[#08110e] text-white backdrop:bg-black"
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onTouchStart={event => { start.current = event.touches[0].clientX; }}
        onTouchEnd={event => {
          const delta = event.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 60) move(delta < 0 ? 1 : -1);
        }}>
        <div className="flex h-full flex-col px-4 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            <span>{title} · {index + 1} / {photos.length}</span>
            <button aria-label="Close viewer" className="cursor-pointer p-3" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="relative flex-1">
            <Image src={photo.src} alt={photo.alt} fill className="object-contain" />
          </div>
          <div className="flex min-h-24 items-center justify-between gap-3 py-4">
            <button aria-label="Previous photo" className="cursor-pointer rounded-full bg-white/10 p-3" onClick={() => move(-1)}><ChevronLeft /></button>
            <div aria-live="polite" className="text-center text-sm">
              <p>{photo.alt}</p>
              {photo.credit && (
                <p className="mt-1 text-xs text-white/80">
                  <a className="underline" target="_blank" rel="noopener noreferrer"
                    href={`https://commons.wikimedia.org/wiki/File:${photo.credit.file.replaceAll(" ", "_")}`}>
                    {photo.credit.file.replace(/\.jpg$/i, "")} · {photo.credit.author}
                  </a>{" · "}
                  <a className="underline" target="_blank" rel="noopener noreferrer"
                    href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                  {" · WebP, cropped in grid"}
                </p>
              )}
            </div>
            <button aria-label="Next photo" className="cursor-pointer rounded-full bg-white/10 p-3" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
