export type EcosystemItem = {
  title: string;
  image: string;
  href?: string;
  description?: string;
};

const makeItems = (
  items: [title: string, filename: string, href: string, description?: string][],
): EcosystemItem[] =>
  items.map(([title, filename, href, description]) => ({
    title,
    image: filename,
    href,
    ...(description ? { description } : {}),
  }));

export const dreamSpaces = makeItems([
  [
    "CHP Floral Paradise",
    "/images/chp-local/floral-paradise.webp",
    "/personalized-dream-space#floral-paradise",
  ],
  [
    "CHP Fruit Orchard",
    "/images/chp-local/fruit-orchard.webp",
    "/personalized-dream-space#fruit-orchard",
  ],
  [
    "CHP Herbal World",
    "/images/dream-spaces/herbal-world.webp",
    "/organic#what-we-grow",
  ],
  [
    "Himalayan Bonsai World",
    "/images/chp-local/bonsai-world.webp",
    "/personalized-dream-space#bonsai-world",
  ],
  [
    "Himalayan Rare Gems",
    "/images/chp-local/rare-gems.webp",
    "/personalized-dream-space#rare-gems",
  ],
  [
    "Himalayan Paradise Enclave",
    "/images/chp-local/chp-enclave.webp",
    "/chp-enclave",
  ],
  [
    "Himalayan Vine Yard Commune",
    "/images/chp-local/vineyard.webp",
    "/personalized-dream-space#vineyard-commune",
  ],
  [
    "Sky Nest Retreat",
    "/images/chp-local/treehouse.webp",
    "/mystical-himalayan-retreat#sky-nest-retreat",
  ],
  [
    "Mystic Cave Retreat",
    "/images/chp-local/cave-retreat.webp",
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
    "/images/chp-local/cosmic-vp.webp",
    "/mystical-himalayan-retreat#cosmic-viewpoint",
  ],
  [
    "Floral Escape Maze",
    "/images/chp-local/floral-escape-maze.webp",
    "/mystical-himalayan-retreat#mystic-floral-maze",
  ],
  [
    "CHP Food Court",
    "/images/chp-local/food-court.webp",
    "/food-court-himalayan-cliff-edge-restaurant",
  ],
  [
    "Cliff-edge Restaurant",
    "/images/chp-local/cliff-edge-restaurant.webp",
    "/food-court-himalayan-cliff-edge-restaurant",
  ],
  [
    "CHP Holiday Resort",
    "/images/chp-local/holiday-resort.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "STEM Lab",
    "/images/chp-local/stem-lab.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "Yoga Camp",
    "/images/chp-local/yoga-camp.webp",
    "/health-retreat-program",
  ],
  [
    "Creative Mind Studio",
    "/images/chp-local/creative-mind-studio.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "Himalayan Destination Wedding",
    "/images/chp-local/destination-wedding.webp",
    "/himalayan-destination-wedding",
  ],
  [
    "CHP Sports Arena",
    "/images/chp-local/sports.webp",
    "/himalayan-creative-learning-discovery-campus",
  ],
  [
    "CHP Himalayan Adventure Club",
    "/images/chp-local/adventure-club.webp",
    "/chp-himalayan-adventure-club",
  ],
  [
    "CHP River Adventures",
    "/images/chp-local/rivercamp.webp",
    "/chp-river-rafting",
  ],
  [
    "CHP Gravity Slide",
    "/images/chp-local/gravityslide.webp",
    "/chp-himalayan-adventure-world",
  ],
  [
    "Himalayan Film Studio",
    "/images/chp-local/filmstudio.webp",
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
    "/images/chp-local/corp-guest-house.webp",
    "/corporate-guest-house-remote-work",
    "A dedicated mountain retreat for company teams, leadership offsites, employee breaks, and visiting guests.",
  ],
  [
    "Housing Societies & Communities Guest House",
    "/images/chp-local/hoa-aoa-guest-house.webp",
    "/housing-societies-communities",
    "A shared Himalayan getaway for housing societies and residential communities to gather, unwind, and build memories.",
  ],
  [
    "C1 Officers Enclave",
    "/images/chp-local/corp-guest-house.webp",
    "/c1-officers-guest-house",
    "An envisioned private enclave for serving and retired Class 1 officers and their families, built around shared interests and mountain living.",
  ],
  [
    "CHP Friends Enclave",
    "/images/chp-local/friends-enclave.webp",
    "/personalized-dream-space/friends-only-enclave",
    "Create a private Himalayan neighborhood with friends and families you already know, connected through personal invitations.",
  ],
  [
    "NRI Community",
    "/images/exclusive-private-spaces/nri-community.webp",
    "/nri-community",
    "An envisioned Himalayan community for overseas Indian families to reconnect with their roots, enjoy extended visits, and explore professionally supported second-home living.",
  ],
]);

export const ecosystemHero = "/images/chp-local/chp-enclave.webp";
export const remoteWorkHero = "/images/exclusive-private-spaces/himalayan-remote-work.webp";
export const dreamSpacesHero = "/images/chp-local/floral-paradise.webp";
export const bizFacilitiesHero = "/images/chp-local/holiday-resort.webp";
export const exclusivePrivateSpacesHero = dreamSpacesHero;
