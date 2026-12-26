import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredGalleryItems, itemUrl, posterUrl } from "@/lib/gallery";

/**
 * An editorial mosaic rather than an even grid: varied spans, so the page
 * does not repeat the same card rhythm it used two sections earlier.
 */
const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "sm:col-span-2",
  "sm:col-span-1",
  "sm:col-span-1",
  "sm:col-span-2",
  "sm:col-span-2",
];

export default function GalleryPreview() {
  const items = featuredGalleryItems.slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section
      className="bg-[var(--color-navy-900)]"
      aria-labelledby="gallery"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Event gallery"
            lead="Moments that"
            accent="move us."
            id="gallery"
            className="max-w-xl"
          />
          <CTALink href="/gallery" variant="secondary">
            Open the full gallery
          </CTALink>
        </div>

        <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid auto-rows-[11rem] grid-cols-2 gap-3 sm:grid-cols-4 sm:auto-rows-[13rem] lg:gap-4">
          {items.map((item, i) => (
            <li
              key={item.id}
              className={`group flex flex-col ${SPANS[i] ?? ""}`}
            >
              <div className="relative flex-1 overflow-hidden rounded-sm">
              {item.type === "video" ? (
                <video
                  src={itemUrl(item)}
                  poster={posterUrl(item)}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={item.alt}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={itemUrl(item)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 48vw, 32vw"
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]"
                />
              )}

              {item.type === "video" && (
                <span
                  aria-hidden
                  className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-orange)]"
                >
                  <svg width="12" height="13" viewBox="0 0 12 13" aria-hidden>
                    <path d="M1 1l10 5.5L1 12z" fill="#071a2b" />
                  </svg>
                </span>
              )}
              </div>
              <span className="mt-2.5 block text-[0.78rem] font-medium text-white/60">
                {item.caption}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
