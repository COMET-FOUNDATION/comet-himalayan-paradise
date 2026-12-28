import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/* Highlight helpers: bold + contrasting colour for key words/phrases */
const Hl = ({ children }: { children: ReactNode }) => (
  <strong className="font-bold text-green-800">{children}</strong>
);

const HlLight = ({ children }: { children: ReactNode }) => (
  <strong className="font-bold text-amber-300">{children}</strong>
);

type EcosystemItem = {
  title: string;
  image: string;
  href?: string;
};

/* ============================================================
   GOOGLE DRIVE / PROPOSAL LINKS
   ============================================================ */

const proposalLinks = {
  dream:
    "https://drive.google.com/file/d/1UxsLb0v74GSFPDqIAo371n9e1dE_QeP9/view?usp=sharing",

  retreat:
    "https://drive.google.com/file/d/1ikwiTTxzrWMa6rbLrdwMJq8VLtnRkDPv/view?usp=sharing",

  corporate:
    "https://drive.google.com/file/d/1XJ_E724jn1DnkU8RGt-2QZ4GNLQdSXAH/view",

  learning:
    "https://drive.google.com/file/d/1vt_WFP9PEUEbnJGZAm6CdkWQ5tIroag0/view?usp=sharing",

  food:
    "https://drive.google.com/file/d/1iAp_dnuWWLkIbmrC7X3Ia6iRxuYjBUM5/view?usp=sharing",

  adventure:
    "https://drive.google.com/file/d/1dep38BkukmkLK93iM51wFNjDXoKWb_wF/view",

  wedding:
    "https://drive.google.com/file/d/1ESMLcz61HhJVOVCZK6PruBh21LwXFZ6I/view?usp=sharing",

  film:
    "https://drive.google.com/file/d/1v0bIv7VYlBnYpZSa5-AqflviMeChnlrT/view?usp=sharing",
};

/* ============================================================
   DREAM SPACES
   ============================================================ */

const dreamSpaces: EcosystemItem[] = [
  [
    "Himalayan Paradise Enclave",
    "/images/chp-local/chp-enclave.webp",
  ],
  [
    "Himalayan Mind-space",
    "/images/chp-local/mind-space.webp",
  ],
  [
    "Corporate Guest House",
    "/images/chp-local/corp-guest-house.webp",
  ],
  [
    "C1 Officers Enclave",
    "/images/chp-local/corp-guest-house.webp",
  ],
  [
    "Housing Societies & Communities Guest House",
    "/images/chp-local/hoa-aoa-guest-house.webp",
  ],
  [
    "Cosmic Viewpoint",
    "/images/chp-local/cosmic-vp.webp",
  ],
  [
    "Pyramid Living Space",
    "/images/chp-local/pyramid.webp",
  ],
  [
    "Himalayan Vine Yard Commune",
    "/images/chp-local/vineyard.webp",
  ],
  [
    "Himalayan Bonsai World",
    "/images/chp-local/bonsai-world.webp",
  ],
  [
    "Himalayan Rare Gems",
    "/images/chp-local/rare-gems.webp",
  ],
  [
    "CHP Floral Paradise",
    "/images/chp-local/floral-paradise.webp",
  ],
  [
    "CHP Fruit Orchard",
    "/images/chp-local/fruit-orchard.webp",
  ],
  [
    "Floral Escape Maze",
    "/images/chp-local/floral-escape-maze.webp",
  ],
  [
    "CHP Friends Enclave",
    "/images/chp-local/friends-enclave.webp",
  ],
  [
    "Mystic Cave Retreat",
    "/images/chp-local/cave-retreat.webp",
  ],
  [
    "Sky Nest Retreat",
    "/images/chp-local/treehouse.webp",
  ],
  [
    "Uttarakhand Heritage Retreat",
    "/images/chp-local/ukheritage.webp",
  ],
].map(([title, filename]) => {
  let href = proposalLinks.dream;

  /*
   * Himalayan Paradise Enclave
   * stays as the internal CHP page.
   */
  if (title === "Himalayan Paradise Enclave") {
    href = "/chp-enclave";
  }

  if (
    [
      "Himalayan Vine Yard Commune",
      "Himalayan Bonsai World",
      "Himalayan Rare Gems",
      "CHP Floral Paradise",
      "CHP Fruit Orchard",
      "CHP Friends Enclave",
      "Uttarakhand Heritage Retreat",
    ].includes(title)
  ) {
    href = "/personalized-dream-space";
  }

  /*
   * CORPORATE / SOCIETIES
   */
  if (
    [
      "Himalayan Mind-space",
      "Corporate Guest House",
      "C1 Officers Enclave",
      "Housing Societies & Communities Guest House",
    ].includes(title)
  ) {
      href = title === "Housing Societies & Communities Guest House"
        ? "/housing-societies-communities"
        : title === "C1 Officers Enclave"
          ? "/c1-officers-guest-house"
          : "/corporate-guest-house-remote-work";
  }

  /*
   * RETREAT PDF
   */
  if (
    [
      "Cosmic Viewpoint",
      "Pyramid Living Space",
      "Floral Escape Maze",
      "Sky Nest Retreat",
    ].includes(title)
  ) {
    href = proposalLinks.retreat;
  }

  if (
    [
      "Cosmic Viewpoint",
      "Pyramid Living Space",
      "Floral Escape Maze",
      "Sky Nest Retreat",
    ].includes(title)
  ) {
    href = "/mystical-himalayan-retreat";
  }

  /*
   * DREAM SPACE PDF
   *
   * This includes:
   * - Himalayan Friends Only Enclave
   * - Himalayan Floral Paradise
   * - Himalayan Fruit Orchard
   * - Himalayan Vineyard Commune
   * - Himalayan Bonsai World
   * - Himalayan Rare Gems
   * - Uttarakhand Heritage Retreat
   */
  return {
    title,
    image: title === "C1 Officers Enclave"
      ? "/images/chp-local/corp-guest-house.webp"
      : title === "CHP Floral Paradise"
        ? "/images/chp-local/floral-paradise.webp"
        : title === "Floral Escape Maze"
          ? "/images/chp-local/floral-escape-maze.webp"
          : title === "CHP Friends Enclave"
            ? "/images/chp-local/friends-enclave.webp"
            : title === "Mystic Cave Retreat"
              ? "/images/chp-local/cave-retreat.webp"
              : filename,
    href,
  };
});

/* ============================================================
   FACILITIES
   ============================================================ */

const facilities: EcosystemItem[] = [
  [
    "CHP Food Court",
    "/images/chp-local/food-court.webp",
  ],
  [
    "Cliff-edge Restaurant",
    "/images/chp-local/cliff-edge-restaurant.webp",
  ],
  [
    "CHP Holiday Resort",
    "/images/chp-local/holiday-resort.webp",
  ],
  [
    "STEM Lab",
    "/images/chp-local/stem-lab.webp",
  ],
  [
    "Yoga Camp",
    "/images/chp-local/yoga-camp.webp",
  ],
  [
    "Creative Mind Studio",
    "/images/chp-local/creative-mind-studio.webp",
  ],
  [
    "Himalayan Destination Wedding",
    "/images/chp-local/destination-wedding.webp",
  ],
  [
    "CHP Sports Arena",
    "/images/chp-local/sports.webp",
  ],
  [
    "CHP Himalayan Adventure Club",
    "/images/chp-local/adventure-club.webp",
  ],
  [
    "CHP River Adventures",
    "/images/chp-local/rivercamp.webp",
  ],
  [
    "CHP Gravity slide",
    "/images/chp-local/gravityslide.webp",
  ],
  [
    "Himalayan Film Studio",
    "/images/chp-local/filmstudio.webp",
  ],
].map(([title, filename]) => {
  let href = proposalLinks.adventure;

  /*
   * FOOD
   *
   * User requested:
   * - CHP Food Court
   * - Himalayan Cliff Edge Restaurant
   */
  if (
    [
      "CHP Food Court",
      "Cliff-edge Restaurant",
    ].includes(title)
  ) {
    href = "/food-court-himalayan-cliff-edge-restaurant";
  }

  /*
   * LEARNING / WELLNESS
   *
   * User requested:
   * - Himalayan Holiday Camp – Summer Camp Setup
   * - Himalayan Wellness Camp
   * - CHP Stem Lab
   * - CHP Creative Mind Studio
   * - CHP Sport 360 Arena
   *
   * Existing card names mapped:
   * - CHP Holiday Resort
   * - Yoga Camp
   * - STEM Lab
   * - Creative Mind Studio
   * - CHP Sports Arena
   */
  if (
    [
      "CHP Holiday Resort",
      "Yoga Camp",
      "STEM Lab",
      "Creative Mind Studio",
      "CHP Sports Arena",
    ].includes(title)
  ) {
    href = "/himalayan-creative-learning-discovery-campus";
  }

  /*
   * WEDDING
   */
  if (title === "Himalayan Destination Wedding") {
    href = proposalLinks.wedding;
  }

  /*
   * FILM
   */
  if (title === "Himalayan Film Studio") {
    href = proposalLinks.film;
  }

  /*
   * ADVENTURE
   *
   * User requested:
   * - Himalayan Adventure Sports Club
   * - Himalayan River Camp
   *
   * Existing card names mapped:
   * - CHP Himalayan Adventure Club
   * - CHP River Adventures
   */
  if (title === "CHP Himalayan Adventure Club") {
    href = "/chp-himalayan-adventure-club";
  }

  if (title === "CHP River Adventures") {
    href = "/chp-river-rafting";
  }

  return {
    title,
    image: filename,
    href,
  };
});

/* ============================================================
   ECOSYSTEM CARD
   ============================================================ */

function EcosystemCard({
  item,
}: {
  item: EcosystemItem;
}) {
  /*
   * IMAGE CONTAINER
   *
   * IMPORTANT:
   * - overflow-hidden keeps the image strictly inside
   *   the rounded image/card boundary.
   * - No scale transform is applied on hover.
   * - object-cover preserves the existing image behaviour.
   * - object-top preserves the existing image positioning.
   *
   * The previous group-hover:scale-[1.02] was causing the
   * artwork to enlarge beyond its intended visible area and
   * visually crop the edges of the artwork.
   */
  const image = (
    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-stone-100">
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 419px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 25vw"
        className="object-cover object-top"
      />
    </div>
  );

  const title = (
    <h3 className="flex min-h-12 items-center justify-center px-4 py-2 text-center text-xs font-bold leading-snug text-stone-900 transition-colors group-hover:text-green-800 sm:text-sm">
      {item.title}
    </h3>
  );

  const content = (
    <>
      {image}
      {title}
    </>
  );

  const className =
    "group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-green-50 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-800";

  /*
   * INTERNAL CHP LINK
   */
  if (item.href?.startsWith("/")) {
    return (
      <Link
        href={item.href}
        className={className}
        aria-label={`Open ${item.title}`}
      >
        {content}
      </Link>
    );
  }

  /*
   * EXTERNAL GOOGLE DRIVE LINK
   *
   * Entire card is clickable.
   */
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`Open ${item.title} proposal`}
    >
      {content}
    </a>
  );
}

/* ============================================================
   ECOSYSTEM SECTION
   ============================================================ */

function EcosystemSection({
  id,
  title,
  intro,
  items,
}: {
  id: string;
  title: string;
  intro: ReactNode;
  items: EcosystemItem[];
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      className="scroll-mt-24"
      aria-labelledby={headingId}
    >
      <div className="mb-4 rounded-r-xl border-l-4 border-green-800 bg-green-50 py-3 pl-4 pr-4 sm:mb-5">
        <h2
          id={headingId}
          className="text-2xl font-bold text-stone-900 sm:text-3xl"
        >
          {title}
        </h2>

        <p className="mt-2 text-justify text-sm leading-relaxed text-stone-600 sm:text-base">
          {intro}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <EcosystemCard
            key={item.title}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   FACILITIES PAGE
   ============================================================ */

export function FacilitiesPage() {
  return (
    <main className="min-h-screen bg-stone-50">

      {/* ======================================================
          CHP ECOSYSTEM HERO
          ====================================================== */}

      <section className="relative w-full aspect-[3/1] min-h-[260px] overflow-hidden">

        {/* Text-free background image */}
        <Image
          src="/images/chp-local/chp-enclave.webp"
          alt="CHP Ecosystem"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* ==================================================
            WEBSITE TEXT
            ================================================== */}

        <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
          <div className="max-w-5xl">

            {/* Menu name pill */}
            <p className="mb-3 inline-block rounded-full bg-green-900 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs">
              Remote Work
            </p>

            {/* Main heading */}
            <h1 className="text-sm font-semibold uppercase tracking-[0.28em] text-white drop-shadow-[0_3px_7px_rgba(0,0,0,0.95)] sm:text-base md:text-lg">
              CHP Dream Spaces and Facilities
            </h1>

            {/* Description */}
            <p className="mx-auto mt-3 max-w-4xl text-justify text-[10px] font-medium tracking-wide text-white drop-shadow-[0_3px_7px_rgba(0,0,0,0.95)] sm:text-xs md:text-sm lg:text-base">
              CHP brings together thoughtfully designed{" "}
              <HlLight>
                spaces for living, community, retreat, and nature
              </HlLight>{" "}
              with{" "}
              <HlLight>
                facilities for hospitality, wellness, recreation, food,
                events, adventure, and creativity
              </HlLight>
              —forming one connected{" "}
              <HlLight>Himalayan ecosystem</HlLight>.
            </p>

          </div>
        </div>
      </section>

      {/* ======================================================
          PAGE CONTENT
          ====================================================== */}

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

        <div className="space-y-8">

          {/* ==================================================
              DREAM SPACES
              ================================================== */}

          <EcosystemSection
            id="dream-spaces"
            title="CHP Dream Spaces"
            intro={
              <>
                Spaces shaped for <Hl>belonging</Hl>, <Hl>reflection</Hl>,{" "}
                <Hl>community</Hl>, and an enduring connection with the{" "}
                <Hl>Himalayas</Hl>.
              </>
            }
            items={dreamSpaces}
          />

          {/* ==================================================
              FACILITIES
              ================================================== */}

          <EcosystemSection
            id="biz-facilities"
            title="CHP Facilities"
            intro={
              <>
                Supporting <Hl>hospitality</Hl>, <Hl>wellness</Hl>,{" "}
                <Hl>recreation</Hl>, <Hl>food</Hl>, <Hl>events</Hl>,{" "}
                <Hl>adventure</Hl>, <Hl>creativity</Hl>, and memorable
                experiences throughout the CHP ecosystem.
              </>
            }
            items={facilities}
          />

        </div>

        {/* Go back */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-green-900 bg-white px-5 py-2.5 text-sm font-semibold text-green-900 shadow-sm transition-all duration-200 hover:bg-green-900 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}
