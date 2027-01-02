/**
 * Content layer.
 *
 * Every published fact on this site is read from /content/*.json so that no
 * figure, date or claim is hardcoded inside a visual component. When the admin
 * dashboard is built, it writes to these same files and nothing else changes.
 */

import organisationJson from "../../content/organisation.json";
import editionsJson from "../../content/editions.json";
import impactJson from "../../content/impact.json";
import sponsorsJson from "../../content/sponsors.json";

/* ---------------------------------------------------------------- types -- */

export interface Organisation {
  name: string;
  motto: string;
  shortDescription: string;
  mission: string;
  vision: string;
  story: { origin: string; building: string; outcome: string };
  founder: {
    name: string;
    role: string;
    photo: string | null;
    biography: string | null;
    published: boolean;
  };
  contact: {
    phone: string | null;
    email: string | null;
    address: string | null;
    city: string;
    state: string;
    country: string;
  };
  registration: { cacNumber: string | null; registeredName: string | null };
  social: Record<string, string | null>;
  seo: {
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
  };
}

export interface Edition {
  slug: string;
  number: number;
  name: string;
  shortName: string;
  isFlagship: boolean;
  startDate: string;
  endDate: string;
  displayDate: string;
  venue: string | null;
  city: string;
  state: string;
  registeredVendors: number | null;
  vendorsQualifier?: string;
  status: "past" | "upcoming";
  published: boolean;
  summary: string;
  description: string;
  highlights: string[];
  sponsors: string[];
  mediaFolder: string;
  coverImage: string | null;
}

export interface Statistic {
  id: string;
  label: string;
  value: number;
  prefix: string;
  suffix: string;
  explanation: string;
  order: number;
  published: boolean;
  source: string;
}

export interface Sponsor {
  id: string;
  name: string;
  knownAs: string | null;
  type: "business" | "individual";
  logo: string | null;
  website: string | null;
  editions: string[];
  published: boolean;
}

/* -------------------------------------------------------------- accessors */

const organisationContent = organisationJson as unknown as Organisation;

/**
 * The site is served from more than one origin: a GitHub Pages project site
 * today, and whatever host the real domain ends up on. Canonical URLs, the
 * sitemap, robots.txt and the share card all have to name the origin they are
 * actually served from, so NEXT_PUBLIC_SITE_URL overrides the value in
 * content/organisation.json at build time. Unset, the file's value stands.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || organisationContent.seo.siteUrl
).replace(/\/$/, "");

export const organisation: Organisation = {
  ...organisationContent,
  seo: { ...organisationContent.seo, siteUrl },
};

/** Published editions, newest first. */
export const editions: Edition[] = (
  editionsJson.editions as unknown as Edition[]
)
  .filter((e) => e.published)
  .sort((a, b) => b.number - a.number);

export const flagshipEdition: Edition | undefined = editions.find(
  (e) => e.isFlagship,
);

export function getEdition(slug: string): Edition | undefined {
  return editions.find((e) => e.slug === slug);
}

/** Published statistics in display order. */
export const statistics: Statistic[] = (
  impactJson.statistics as unknown as Statistic[]
)
  .filter((s) => s.published)
  .sort((a, b) => a.order - b.order);

/** The three the client wants on the homepage, in the configured order. */
export const homepageStatistics: Statistic[] = (
  impactJson.homepageIds as string[]
)
  .map((id) => statistics.find((s) => s.id === id))
  .filter((s): s is Statistic => Boolean(s));

export const sponsors: Sponsor[] = (
  sponsorsJson.sponsors as unknown as Sponsor[]
).filter((s) => s.published);

export function sponsorsForEdition(slug: string): Sponsor[] {
  return sponsors.filter((s) => s.editions.includes(slug));
}

/* ----------------------------------------------------------------- utils */

/** Prefix a public asset with the configured basePath (GitHub Pages subpaths). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Media URL for a file inside an edition's folder. */
export function editionMedia(edition: Edition, file: string): string {
  return asset(`/media/editions/${edition.mediaFolder}/${file}`);
}

/** "over 50 vendors" / "50 vendors", never "null vendors". */
export function vendorCountLabel(edition: Edition): string | null {
  if (edition.registeredVendors == null) return null;
  const qualifier = edition.vendorsQualifier
    ? `${edition.vendorsQualifier} `
    : "";
  return `${qualifier}${edition.registeredVendors} vendors`;
}

/* ------------------------------------------------------------ milestones */

import milestonesJson from "../../content/milestones.json";

export interface Milestone {
  id: string;
  title: string;
  period: string;
  blurb: string;
  editionSlug: string;
  image: string | null;
  /** Intrinsic size of `image`, recorded at build time so the panel can be
      laid out at the photograph's own proportions rather than cropping it. */
  imageWidth?: number;
  imageHeight?: number;
  mediaFolder: string;
  order: number;
  published: boolean;
}

export const milestones: Milestone[] = (
  milestonesJson.milestones as unknown as Milestone[]
)
  .filter((m) => m.published)
  .sort((a, b) => a.order - b.order);

export function milestoneImage(m: Milestone): string | null {
  return m.image ? asset(`/media/editions/${m.mediaFolder}/${m.image}`) : null;
}
