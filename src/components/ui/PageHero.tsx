import type { ReactNode } from "react";
import Image from "next/image";
import GoldenConnection from "@/components/golden/GoldenConnection";
import { galleryItems, itemUrl } from "@/lib/gallery";

/**
 * The shared masthead for interior pages: navy band, eyebrow with gold dash,
 * serif headline whose closing clause turns orange, and the Golden Connection
 * running along the foot of the band so the motif carries across the site.
 *
 * The headline and the standfirst share one row rather than stacking down the
 * left edge, so the band is filled by the words instead of being padded out
 * with empty navy. Top padding clears the overlaying header and stops.
 */
export default function PageHero({
  eyebrow,
  lead,
  accent,
  intro,
  imageId,
  children,
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  intro?: string;
  /** A gallery item id. Renders a real photograph beside the headline. */
  imageId?: string;
  children?: ReactNode;
}) {
  const photo = imageId
    ? galleryItems.find((i) => i.id === imageId)
    : undefined;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-navy)]">
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(110% 80% at 10% 0%, #16456b 0%, transparent 58%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
        }}
      />

      <div className="shell relative z-10 pt-[clamp(5.75rem,5rem+1.4vw,6.75rem)] pb-[clamp(2.75rem,2rem+2.2vw,4.25rem)]">
        <p className="eyebrow text-[var(--color-gold)]">{eyebrow}</p>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="flex-1">
          <h1
            className="max-w-[16ch] text-white"
            style={{ fontSize: "var(--text-display)" }}
          >
            {lead}
            {accent && (
              <>
                {" "}
                <span className="accent">{accent}</span>
              </>
            )}
          </h1>

          {intro && (
            <p className="mt-5 max-w-xl text-[0.97rem] leading-relaxed text-white/65">
              {intro}
            </p>
          )}
          </div>

          {photo && (
            <figure className="shrink-0 overflow-hidden rounded-[0.6rem] shadow-[0_30px_70px_-34px_rgba(0,0,0,0.9)] ring-1 ring-[var(--color-gold)]/25">
              <Image
                src={itemUrl(photo)}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                // Above the fold on every interior page, so it must not
                // wait for the lazy observer before it starts loading.
                priority
                sizes="(max-width: 1024px) 92vw, 20rem"
                className="h-auto max-h-[15rem] w-auto max-w-full lg:max-h-[17rem]"
              />
            </figure>
          )}
        </div>

        {children}
      </div>

      <GoldenConnection
        shape="arc"
        drive="scroll"
        className="pointer-events-none absolute inset-x-0 bottom-[-4rem] -z-[5] h-[10rem] opacity-80 lg:h-[13rem]"
      />
    </section>
  );
}
