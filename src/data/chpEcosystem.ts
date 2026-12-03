const imageBase = "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/website-images/";

export type EcosystemItem = {
  title: string;
  image: string;
  href?: string;
  description?: string;
};

const asset = (filename: string) =>
  filename.startsWith("http") || filename.startsWith("/")
    ? filename
    : `${imageBase}${filename}`;

const makeItems = (
  items: [title: string, filename: string, href: string, description?: string][],
): EcosystemItem[] =>
  items.map(([title, filename, href, description]) => ({
    title,
    image: asset(filename),
    href,
    ...(description ? { description } : {}),
  }));

export const dreamSpaces = makeItems([
  [
    "CHP Floral Paradise",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/holiday-camps/f7a1bf14-b1a5-4255-859d-5a4ab4bb4d3d-chp-floral-paradise-distinct-cottages-under-500kb.jpg",
    "/personalized-dream-space#floral-paradise",
  ],
  [
    "CHP Fruit Orchard",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/comet-gaushala/44561b5a-8c80-467e-9fbe-de81ac7f9b81-himalayan-fruit-orchard-evening-under-500kb.webp",
    "/personalized-dream-space#fruit-orchard",
  ],
  [
    "CHP Herbal World",
    "/images/dream-spaces/herbal-world.webp",
    "/organic#what-we-grow",
  ],
  [
    "Himalayan Bonsai World",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/comet-gaushala/eaacbbfa-0fdc-4576-996e-f2e52b9e3b69-himalayan-bonsai-world-evening-under-500kb.webp",
    "/personalized-dream-space#bonsai-world",
  ],
  [
    "Himalayan Rare Gems",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/comet-gaushala/83cba7fe-2152-44c1-9c1a-7d6741bd2eb1-himalayan-rare-gems-under-500kb.webp",
    "/personalized-dream-space#rare-gems",
  ],
  [
    "Himalayan Paradise Enclave",
    "f38297cb-a584-4da2-9303-6693dbf268b3-scaled-chp-enclave.webp",
    "/chp-enclave",
  ],
  [
    "Himalayan Vine Yard Commune",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/comet-education-services/0a7613e0-a0b1-486b-b236-b62b9c66491f-himalayan-vineyard-commune-under-500kb.webp",
    "/personalized-dream-space#vineyard-commune",
  ],
  [
    "Sky Nest Retreat",
    "7d91fd8b-e861-496d-9ac4-7c994437e112-scaled-tree-house.webp",
    "/mystical-himalayan-retreat#sky-nest-retreat",
  ],
  [
    "Mystic Cave Retreat",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/holiday-camps/57f9273b-4179-49dd-a527-f7b015e2183e-chatgpt-image-nov-14-2026-10-55-04-am.jpg",
    "https://drive.google.com/file/d/1UxsLb0v74GSFPDqIAo371n9e1dE_QeP9/view?usp=sharing",
  ],
  [
    "Himalayan Personalised Dream Space",
    "/images/dream-spaces/himalayan-personalised-dream-space.webp",
    "/personalized-dream-space",
  ],
]);

export const bizFacilities = makeItems([
  [
    "Cosmic Viewpoint",
    "0ee3f3bc-9fd1-478b-92d4-f94a431a91ea-scaled-cosmic-vp.webp",
    "/mystical-himalayan-retreat#cosmic-viewpoint",
  ],
  [
    "Floral Escape Maze",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/holiday-camps/b3aaf6f8-8971-47f4-97a0-782c4b90ace7-chatgpt-image-nov-14-2026-10-46-33-am.jpg",
    "/mystical-himalayan-retreat#mystic-floral-maze",
  ],
  [
    "CHP Food Court",
    "19f81fcf-5d1a-4734-9438-5e7057fc8f73-scaled-food-court.webp",
    "/food-court-himalayan-cliff-edge-restaurant",
  ],
  [
    "Cliff-edge Restaurant",
    "a11524bd-14ef-490f-807e-52db725e50e9-scaled-him-cliff-edge-restaurant.webp",
    "/food-court-himalayan-cliff-edge-restaurant",
  ],
  [
    "CHP Holiday Resort",
    "07565577-ae72-41ad-9905-0dc30374ef9a-scaled-holiday-resort.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "STEM Lab",
    "05257850-858e-411a-9051-5e72eb6cafd3-scaled-stem-lab.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "Yoga Camp",
    "ca2dac62-9a2b-4663-972a-066e6f6b3cfe-scaled-yoga-camp.webp",
    "/health-retreat-program",
  ],
  [
    "Creative Mind Studio",
    "c6a8cf0b-e403-4d29-8cc3-6f49bfd61ff0-scaled-creative-mind-studio.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "Himalayan Destination Wedding",
    "64b7df55-9de7-4417-b92e-d2ca5ea1b2f3-scaled-destination-wedding.webp",
    "/himalayan-destination-wedding",
  ],
  [
    "CHP Sports Arena",
    "e1c32090-2d3f-497c-9943-3eed33d0af52-scaled-sports.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "CHP Himalayan Adventure Club",
    "6b4639aa-6587-42b1-b090-25528b23f341-scaled-adventure-club.webp",
    "/chp-himalayan-adventure-club",
  ],
  [
    "CHP River Adventures",
    "29038f8a-40b2-4d3d-9808-a5b9aa443cf6-scaled-river-camping.webp",
    "/chp-river-rafting",
  ],
  [
    "CHP Gravity Slide",
    "a5795aba-9388-4c8b-a65e-f821987db23c-scaled-gravityslide.webp",
    "/chp-himalayan-adventure-world",
  ],
  [
    "Himalayan Film Studio",
    "f1663470-7fd2-4ffc-94f2-cfc26d6f4a7a-scaled-filmstudio.webp",
    "/chp-himalayan-film-studio",
  ],
]);

export const exclusivePrivateSpaces = makeItems([
  [
    "Himalayan Remote-Work",
    "/images/exclusive-private-spaces/himalayan-remote-work.webp",
    "/facilities",
    "A peaceful Himalayan base for focused work, longer workations, and time in nature for individuals and small teams.",
  ],
  [
    "Corporate Guest House",
    "a3af37eb-ebca-4a9e-ac59-7396a612b0aa-scaled-corp-guest-house.webp",
    "/corporate-guest-house-remote-work",
    "A dedicated mountain retreat for company teams, leadership offsites, employee breaks, and visiting guests.",
  ],
  [
    "Housing Societies & Communities Guest House",
    "62e1636b-fd9e-4f7c-8ebb-ed605d3a6174-scaled-hoa-aoa-guest-hosue-1.webp",
    "/housing-societies-communities",
    "A shared Himalayan getaway for housing societies and residential communities to gather, unwind, and build memories.",
  ],
  [
    "C1 Officers Enclave",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/holiday-camps/e13b10e3-aea8-43a4-81de-3939c37880f5-c1-officers-enclave-table-under-500kb.jpg",
    "/c1-officers-guest-house",
    "An envisioned private enclave for serving and retired Class 1 officers and their families, built around shared interests and mountain living.",
  ],
  [
    "CHP Friends Enclave",
    "https://gmnnifngyjjksorcziow.supabase.co/storage/v1/object/public/images/holiday-camps/4fa2661e-771b-4cc7-b4f7-324c9029a009-chatgpt-image-nov-14-2026-10-50-16-am.jpg",
    "/personalized-dream-space#friends-only-enclave",
    "Create a private Himalayan neighborhood with friends and families you already know, connected through personal invitations.",
  ],
  [
    "NRI Community",
    "/images/exclusive-private-spaces/nri-community.webp",
    "/nri-community",
    "An envisioned Himalayan community for overseas Indian families to reconnect with their roots, enjoy extended visits, and explore professionally supported second-home living.",
  ],
]);

export const ecosystemHero = asset("d7bba640-d857-4f11-b5e0-3a1aa1b47fc4-chp-ecosystem-header-under-500kb.webp");
export const remoteWorkHero = asset("baa1b671-abe3-4bc1-b818-6cc9500327e8-chp-remote-work-himalayas-header.webp");
export const dreamSpacesHero = asset("b709fc8a-e2aa-45c7-a6ed-cc93c1ff2e35-chp-16-dream-spaces-header.webp");
export const bizFacilitiesHero = asset("a7444835-a5d5-4799-9962-c0b009e4835c-chp-12-biz-facilities-header.webp");
export const exclusivePrivateSpacesHero = dreamSpacesHero;
