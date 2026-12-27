import galleryJson from "../../content/gallery.json";
import { asset } from "./content";

export interface GalleryItem {
  id: string;
  edition: string;
  folder: string;
  file: string;
  type: "image" | "video";
  caption: string;
  alt: string;
  featured: boolean;
  order: number;
  /** Generated still, so a video tile never downloads the video to show one. */
  poster?: string;
  /** Intrinsic size of the still, recorded at build time. Lets every frame
      be laid out at the picture's own proportions, so nothing is cropped. */
  width: number;
  height: number;
  /** Held back from automatic placement pending client review. Still
      reachable in the full gallery; never chosen to represent a page. */
  restricted?: boolean;
}

export interface Slideshow {
  id: string;
  edition: string;
  title: string;
  itemIds: string[];
}

export const galleryItems: GalleryItem[] = (
  galleryJson.items as GalleryItem[]
).sort((a, b) => a.order - b.order);

export const featuredGalleryItems: GalleryItem[] = galleryItems.filter(
  (i) => i.featured,
);

export const slideshows: Slideshow[] = galleryJson.slideshows as Slideshow[];

export function itemUrl(item: GalleryItem): string {
  return asset(`/media/editions/${item.folder}/${item.file}`);
}

export function posterUrl(item: GalleryItem): string | undefined {
  return item.poster
    ? asset(`/media/editions/${item.folder}/${item.poster}`)
    : undefined;
}

export function itemsForEdition(slug: string): GalleryItem[] {
  return galleryItems.filter((i) => i.edition === slug);
}

export function getItems(ids: string[]): GalleryItem[] {
  return ids
    .map((id) => galleryItems.find((i) => i.id === id))
    .filter((i): i is GalleryItem => Boolean(i));
}

/**
 * The frame that should stand for an edition where one is picked
 * automatically. Skips anything held back for review, so a political or
 * otherwise unconfirmed image is never promoted into a layout by accident.
 */
export function editionCover(slug: string): GalleryItem | undefined {
  const items = itemsForEdition(slug).filter(
    (i) => i.type === "image" && !i.restricted,
  );
  return items.find((i) => i.featured) ?? items[0];
}
