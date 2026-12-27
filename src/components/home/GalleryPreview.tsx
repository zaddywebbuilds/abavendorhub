import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

/**
 * The gallery row from the approved board: words at the left, then one tall
 * frame beside two stacked ones. A composition rather than an even grid, so
 * the page does not repeat the rhythm the community row just used.
 */
const LEAD = PLACEMENTS.homeGalleryLead;
const STACK = PLACEMENTS.homeGalleryStack;

export default function GalleryPreview() {
  const lead = placed(LEAD);
  const stack = STACK.map(placed).filter(
    (i): i is NonNullable<typeof i> => Boolean(i),
  );

  if (!lead && stack.length === 0) return null;

  return (
    <section data-tone="light"
      className="bg-[var(--color-ivory)]"
      aria-labelledby="gallery"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Our gallery"
            lead="Moments that"
            accent="move us."
            tone="light"
            id="gallery"
          />

          <p
            className="mt-6 text-[var(--color-ink)]/78"
            style={{ maxWidth: "var(--measure)" }}
          >
            A look at the energy, the people and the possibilities from the
            Aba Vendors Mega Experience.
          </p>

          <CTALink href="/gallery" variant="ghost" className="mt-8">
            View event gallery
          </CTALink>
        </div>

        <div className="grid grid-cols-[1.85fr_1fr] items-start gap-3 lg:gap-4">
          {lead ? (
            <figure className="self-start overflow-hidden rounded-[0.5rem] shadow-[0_28px_60px_-32px_rgba(7,26,43,0.7)]">
              <Image
                src={itemUrl(lead)}
                alt={lead.alt}
                width={lead.width}
                height={lead.height}
                sizes="(max-width: 1024px) 46vw, 29vw"
                className="h-auto w-full"
              />
            </figure>
          ) : null}

          <div className="grid gap-3 lg:gap-4">
            {stack.map((item) => (
              <figure
                key={item.id}
                className="overflow-hidden rounded-[0.5rem] shadow-[0_28px_60px_-32px_rgba(7,26,43,0.7)]"
              >
                <Image
                  src={itemUrl(item)}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 1024px) 46vw, 29vw"
                  className="h-auto w-full"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
