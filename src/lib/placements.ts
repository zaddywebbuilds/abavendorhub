import { galleryItems, itemUrl, posterUrl, type GalleryItem } from "./gallery";

/**
 * Every photograph the site places deliberately, in one list.
 *
 * The rule is that no picture appears twice anywhere on the site. That is
 * easy to state and very easy to break by hand — two of these slots were
 * already showing the same frame — so the list is the single source of
 * truth and the duplicate check below runs at module load. A repeat fails
 * the build rather than reaching the client.
 */
export const PLACEMENTS = {
  /* ---------------------------------------------------------- homepage */
  homeHeroBand: "me-091-2026",
  homeStory: "me-131-2026",
  homeCommunity: ["me-087-2026", "me-098-2026", "me-082-2026"],
  homeGalleryLead: "me-119-2026",
  homeGalleryStack: ["me-077-2026", "me-084-2026"],
  // The flagship band reads as the floor of the fair: its scale, the
  // trade happening on it, and what is actually made and sold there.
  homeFlagship: [
    "me-028-2026",
    "me-152-2026",
    "me-096-2026",
    "me-162-2026",
  ],
  homeLeadership: "e3-001-2025",

  /* --------------------------------------------- interior page heroes */
  pageAbout: "me-093-2026",
  pageEvents: "me-118-2026",
  pageImpact: "me-089-2026",
  pageVendors: "me-094-2026",
  pageGallery: "me-092-2026",
  pagePartnerships: "me-079-2026",
  pageJoin: "me-030-2026",
  pageContact: "me-109-2026",

  /* -------------------------------------------- About page leadership */
  // The leadership block appears on both / and /about, so each gets its
  // own frame rather than showing the same team photograph twice.
  aboutLeadership: "e3-004-2025",
  aboutStory: "me-101-2026",
  eventsStory: "me-021-2026",

  /* ------------------------------------------------ one row per edition */
  // Declared rather than picked at render time: two pages list the same
  // four editions, and per-page ledgers cannot see each other.
  aboutTimeline: [
    "e1-sponsor-cartons",
    "e2-placard",
    "e3-002-2025",
    "me-097-2026",
  ],
  eventsList: ["e1-vehicle", "clip-01-2025", "e3-003-2025", "me-110-2026"],

  /* ------------------------------------- reserved by the milestone row */
  // These are set by content/milestones.json as file paths, so they are
  // listed here only to keep anything else from choosing them.
  milestoneReserved: ["e1-procession", "e2-vendors-venue", "me-100-2026"],
} as const;

/** Edition slug to the frame each page shows for it. */
export const ABOUT_TIMELINE: Record<string, string> = {
  "trade-fair-1-2024": "e1-sponsor-cartons",
  "trade-fair-2-2025": "e2-placard",
  "trade-fair-3-2025": "e3-002-2025",
  "mega-experience-2026": "me-097-2026",
};

export const EVENTS_LIST: Record<string, string> = {
  "trade-fair-1-2024": "e1-vehicle",
  // The second edition has only two photographs; the rest of that day was
  // filmed, so this card shows a still lifted from one of the clips.
  "trade-fair-2-2025": "clip-01-2025",
  "trade-fair-3-2025": "e3-003-2025",
  "mega-experience-2026": "me-110-2026",
};

/** Flattened ids of everything placed by name. */
const EXPLICIT: string[] = Object.values(PLACEMENTS).flatMap((v) =>
  Array.isArray(v) ? [...v] : [v],
);

// Fail loudly at build time rather than shipping a repeat.
const seen = new Set<string>();
for (const id of EXPLICIT) {
  if (seen.has(id)) {
    throw new Error(
      `Duplicate photograph in PLACEMENTS: ${id} is placed in more than one slot.`,
    );
  }
  seen.add(id);
}
const missing = EXPLICIT.filter((id) => !galleryItems.some((g) => g.id === id));
if (missing.length) {
  throw new Error(`PLACEMENTS references unknown gallery ids: ${missing.join(", ")}`);
}
// Ids are not enough. The client sent overlapping zips, so the archive
// holds the same photograph under more than one id — two slots could pass
// the id check and still show readers the identical picture.
const bySha = new Map<string, string>();
for (const id of EXPLICIT) {
  const sha = galleryItems.find((g) => g.id === id)?.sha;
  if (!sha) continue;
  const first = bySha.get(sha);
  if (first) {
    throw new Error(
      `PLACEMENTS shows the same photograph twice: ${first} and ${id} are byte-identical.`,
    );
  }
  bySha.set(sha, id);
}

const held = EXPLICIT.filter((id) =>
  galleryItems.some((g) => g.id === id && g.restricted),
);
if (held.length) {
  throw new Error(
    `PLACEMENTS uses photographs held back for review: ${held.join(", ")}`,
  );
}

/** Look up a placed photograph by slot. */
export function placed(id: string): GalleryItem | undefined {
  return galleryItems.find((g) => g.id === id);
}

/**
 * The still to show for an item: the picture itself, or for a filmed item
 * the poster frame generated from it. Never the video.
 */
export function frameUrl(item: GalleryItem): string | undefined {
  return item.type === "video" ? posterUrl(item) : itemUrl(item);
}
