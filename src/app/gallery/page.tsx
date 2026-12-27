import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import GalleryBrowser from "@/components/gallery/GalleryBrowser";
import Slideshow from "@/components/gallery/Slideshow";
import { editions } from "@/lib/content";
import { galleryItems, getItems, slideshows } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs and video from four editions of the Aba Vendors Hub trade fairs and the Aba Vendors Mega Experience.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const options = editions.map((e) => ({ slug: e.slug, label: e.shortName }));
  const firstEdition = slideshows[0];
  const slides = firstEdition ? getItems(firstEdition.itemIds) : [];

  return (
    <>
      <PageHero
        imageId="me-092-2026"
        eyebrow="Gallery"
        lead="Moments that"
        accent="move us."
        intro="Photographs and video from every edition, as recorded by the team on the day."
      />

      {slides.length > 0 && (
        <section data-tone="light"
          className="bg-[var(--color-ivory)]"
          style={{ paddingBlock: "var(--section-y)" }}
        >
          <div className="shell max-w-4xl">
            <h2
              className="text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              {firstEdition.title}
            </h2>
            <div className="mt-7">
              <Slideshow items={slides} title={firstEdition.title} />
            </div>
          </div>
        </section>
      )}

      <section
        className="bg-white"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <h2
            className="text-[var(--color-navy)]"
            style={{ fontSize: "var(--text-h3)" }}
          >
            Browse everything
          </h2>
          <div className="mt-7">
            <GalleryBrowser items={galleryItems} editions={options} />
          </div>
        </div>
      </section>
    </>
  );
}
