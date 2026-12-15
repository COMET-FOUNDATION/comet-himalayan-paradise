"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, Pause, Play, MapPin } from "lucide-react";
import { albums } from "@/data/gallery";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

export default function GalleryPage() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const album = albums.find(item => item.slug === hash) ?? albums[0];

  const cover = album.slug === "pithoragarh"
    ? { photo: album.photos[4], label: "Pithoragarh", position: "50% 50%" }
    : album.slug === "munsyari"
      ? { photo: album.photos[11], label: "Panchachuli from Munsiyari", position: "50% 60%" }
      : { photo: album.photos[0], label: "Barabisi", position: "50% 55%" };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-8 lg:pt-36">
      <header className="text-center">
        <div className="relative isolate flex h-48 items-end justify-between overflow-hidden rounded-3xl bg-chp-forest p-5 text-left text-white sm:h-64 sm:p-9 lg:h-72">
          <Image key={cover.photo.src} src={cover.photo.src} alt="" fill loading="eager"
            style={{ objectPosition: cover.position }} className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-[#031912]/90 via-[#031912]/25 to-transparent" />
          <div className="relative">
            <p className="mb-2 text-[10px] font-semibold tracking-[0.24em] uppercase sm:text-xs">Kumaon · Uttarakhand</p>
            <h1 className="font-serif text-4xl tracking-tight sm:text-6xl lg:text-7xl">CHP Gallery</h1>
          </div>
          <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-2 text-xs backdrop-blur-sm sm:relative sm:top-auto sm:right-auto sm:text-sm">
            <MapPin size={14} aria-hidden />{cover.label}
          </span>
        </div>
        <nav aria-label="Photo collections" className="mx-auto mt-5 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl bg-chp-sage p-1.5">
          {albums.map(item => (
            <a key={item.slug} href={`#${item.slug}`}
              aria-current={item === album ? "location" : undefined}
              className={`rounded-full px-2 py-3 text-xs font-semibold transition-colors max-md:grow max-md:[&:nth-child(2)]:order-last max-md:[&:nth-child(2)]:basis-full md:px-5 md:text-sm ${item === album ? "bg-chp-forest text-white" : "text-chp-forest hover:bg-white"}`}>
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
  const { title, slug } = album;
  const places = ["All", "Munsiyari", "Adi Kailash", "Milam Glacier"];
  const [filter, setFilter] = useState("All");
  const [playing, setPlaying] = useState(false);
  const destination = (src: string) => src.includes("/adi-") ? "Adi Kailash" :
    src.includes("/milam-") ? "Milam Glacier" : "Munsiyari";
  const photos = album.photos.filter(p => filter === "All" || destination(p.src) === filter);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const photo = photos[index];
  const credit = photo.credit;
  const open = (i: number, play = false) => {
    setIndex(i);
    setPlaying(play);
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % photos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, photos.length]);
  const move = (step: number) => { setPlaying(false); setIndex(i => (i + step + photos.length) % photos.length); };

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
    <section aria-label={title} className="mt-3">
      {slug === "munsyari" && (
        <div role="group" aria-label="Filter by destination" className="flex flex-wrap justify-center gap-0 sm:gap-1">
          {places.map(place => (
            <button key={place} aria-pressed={filter === place}
              className="cursor-pointer rounded-full px-1.5 py-3 text-xs text-chp-forest hover:bg-chp-sage aria-pressed:bg-chp-sage aria-pressed:font-bold sm:px-4 sm:text-sm"
              onClick={() => { setFilter(place); setIndex(0); }}>{place}</button>
          ))}
        </div>
      )}
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-chp-forest/15 py-3 text-chp-forest">
        <p aria-live="polite" className="text-xs font-medium sm:text-sm">
          {slug === "barabisi" ? "Barabisi" : slug === "munsyari" ? filter === "All" ? "Kumaon" : filter : title} · {photos.length} photos
        </p>
        <button onClick={() => open(0, true)} className="flex cursor-pointer items-center gap-2 rounded-full bg-chp-forest px-4 py-3 text-xs font-medium text-white hover:bg-[#275944] sm:text-sm">
          <Play size={14} fill="currentColor" /> Play slideshow
        </button>
      </div>
      <div key={filter} className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-5">
        {photos.map(({ src, alt, credit }, i) => (
          <button key={src} aria-label={`Open photo ${i + 1}: ${alt}`}
            onClick={() => open(i)}
            className="group relative isolate aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-chp-sage shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chp-forest sm:rounded-2xl">
            <Image fill src={src} alt={alt} loading={i < 2 ? "eager" : "lazy"}
              style={{ objectPosition: credit?.position }}
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
            <span className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-3 pt-9 pb-3 text-left text-xs font-medium text-white motion-safe:transition-opacity sm:px-5 sm:pb-4 sm:text-sm ${slug === "munsyari" ? "" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}>
              {slug === "munsyari" ? destination(src) : alt}
            </span>
            <Maximize2 aria-hidden className="absolute top-3 right-3 rounded-full bg-black/45 p-2 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" size={36} />
          </button>
        ))}
      </div>
      <dialog onClose={() => setPlaying(false)} ref={dialog} aria-label={title} className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none bg-[#08110e] text-white backdrop:bg-black"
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
          <div className="flex min-h-16 items-center justify-between gap-2 text-sm">
            <span className="mr-auto">{slug === "munsyari" ? destination(photo.src) : title} · {index + 1} / {photos.length}</span>
            <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="cursor-pointer p-3" onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</button>
            <button aria-label="Close viewer" className="cursor-pointer p-3" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image src={photo.src} alt={photo.alt} fill style={{ maxWidth: credit?.source ? 960 : undefined, margin: "auto" }} className="object-contain" />
          </div>
          <div className="flex max-h-[40dvh] shrink-0 items-center overflow-auto justify-between gap-3 py-4">
            <button aria-label="Previous photo" className="cursor-pointer rounded-full bg-white/10 p-3" onClick={() => move(-1)}><ChevronLeft /></button>
            <div aria-live={playing ? "off" : "polite"} className="my-auto text-center text-xs sm:text-sm">
              <p>{photo.alt}</p>
              {credit && (
                <p className="mt-1 text-xs text-white/80">
                  <a className="underline" target="_blank" rel="noopener noreferrer"
                    href={credit.source ?? `https://commons.wikimedia.org/wiki/File:${credit.file.replaceAll(" ", "_")}`}>
                    {credit.file.replace(/\.(jpg|png)$/i, "")} · {credit.author}
                  </a>{" · "}
                  {credit.source ? "2011 · Glacier Photograph Collection, National Snow and Ice Data Center, Boulder, CO" : (
                    <a className="underline" target="_blank" rel="noopener noreferrer"
                      href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                  )}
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
