// Scope the archived copies to the homepage. New uploads keep their own URL.
const originals = new Map([
  [
    "4f6a2f86-a8fc-441a-a79d-657e92ca7a5e-scaled-village-heritage-tour.webp",
    "/images/home/scaled-village-heritage-tour.webp",
  ],
  [
    "2c4f9283-5476-4a35-80cf-d3ddda2787ba-scaled-bird-watching-1.webp",
    "/images/home/scaled-bird-watching-1.webp",
  ],
  [
    "ccaff259-4530-4541-87b0-bad911d54579-scaled-herbal-medicinal-trail.webp",
    "/images/home/scaled-herbal-medicinal-trail.webp",
  ],
  [
    "0ee3f3bc-9fd1-478b-92d4-f94a431a91ea-scaled-cosmic-vp.webp",
    "/images/home/scaled-cosmic-vp.webp",
  ],
  [
    "19f81fcf-5d1a-4734-9438-5e7057fc8f73-scaled-food-court.webp",
    "/images/home/scaled-food-court.webp",
  ],
]);

export function homeImage(src: string): string {
  return originals.get(src.slice(src.lastIndexOf("/") + 1)) ?? src;
}
