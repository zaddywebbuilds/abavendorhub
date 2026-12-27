import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

/**
 * The community row from the approved board: words at the left, three
 * portrait frames of real vendors at their own stalls across the right.
 *
 * No vendor records have been supplied yet, so this deliberately shows the
 * community rather than naming businesses. The moment the directory is
 * populated, /vendors carries the names and this stays a photographic
 * introduction to it.
 */
const PICKS = PLACEMENTS.homeCommunity;

export default function VendorCommunity() {
  const portraits = PICKS.map(placed).filter(
    (i): i is NonNullable<typeof i> => Boolean(i),
  );

  return (
    <section data-tone="light"
      className="bg-[var(--color-ivory)]"
      aria-labelledby="vendor-community"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Our community"
            lead="Meet the businesses moving Abia"
            accent="forward."
            tone="light"
            id="vendor-community"
          />

          <p
            className="mt-6 text-[var(--color-ink)]/78"
            style={{ maxWidth: "var(--measure)" }}
          >
            From fashion and manufacturing to food, crafts and essential
            services, Abia&rsquo;s entrepreneurs are creating value, jobs and
            opportunity across our communities.
          </p>

          <CTALink href="/vendors" variant="ghost" className="mt-8">
            Browse the community
          </CTALink>
        </div>

        {portraits.length > 0 ? (
          <ul className="grid grid-cols-3 gap-2.5 lg:gap-4">
            {portraits.map((p) => (
              <li
                key={p.id}
                className="overflow-hidden rounded-[0.5rem] shadow-[0_26px_54px_-30px_rgba(7,26,43,0.65)]"
              >
                <Image
                  src={itemUrl(p)}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 1024px) 31vw, 19vw"
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
