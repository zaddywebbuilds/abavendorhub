import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import { editions, flagshipEdition, vendorCountLabel } from "@/lib/content";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

/**
 * The flagship band.
 *
 * This is the section that has to carry the organisation's commercial
 * weight, so it shows the floor of the fair rather than one portrait: its
 * scale, the trade happening on it, and what is actually made and sold
 * there. Four frames run as a strip, each at its own proportions, none
 * cropped and none repeated elsewhere on the site.
 *
 * The archive holds only three distinct wide-angle frames of the day and
 * all three feature a guest wearing institutional emblems, which would
 * imply an endorsement the organisation has not evidenced. They are held
 * back, so the sense of scale is built from several true frames instead of
 * one borrowed one.
 *
 * No photograph sits behind the words anywhere here: the client's
 * instruction is that nothing is used as a backdrop.
 */

/** What each frame is here to show, in the order the strip reads. */
const SHOWS = [
  "The floor",
  "Customers at the stalls",
  "Trade in progress",
  "Made and sold in Abia",
];

export default function MegaExperience() {
  const flagship = flagshipEdition;
  if (!flagship) return null;

  const strip = PLACEMENTS.homeFlagship
    .map(placed)
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  // Newest last, so the row reads as growth rather than a repeat of the
  // three figures the hero band already showed.
  const progression = [...editions]
    .sort((a, b) => a.number - b.number)
    .map((e) => ({
      slug: e.slug,
      year: e.displayDate.split(" ").slice(-1)[0],
      label: vendorCountLabel(e),
      name: e.shortName,
    }))
    .filter((e) => e.label);

  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-[var(--color-navy)]"
        aria-labelledby="mega-experience"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(80% 60% at 18% 18%, rgba(21,90,131,0.45) 0%, transparent 62%), linear-gradient(180deg, #0b263d 0%, #081d31 100%)",
          }}
        />

        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="eyebrow text-[var(--color-gold)]">
                Aba Vendors Mega Experience
              </p>
              <h2
                id="mega-experience"
                className="mt-5 max-w-[14ch] text-white"
                style={{ fontSize: "clamp(2.2rem, 1.5rem + 2.6vw, 3.6rem)" }}
              >
                Where Abia meets <span className="accent">opportunity.</span>
              </h2>
            </div>

            <div className="lg:pb-2 lg:text-right">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70 lg:justify-end">
                <span className="font-semibold text-[var(--color-gold)]">
                  {flagship.displayDate}
                </span>
                {flagship.venue && (
                  <>
                    <span aria-hidden className="h-1 w-1 rounded-full bg-white/35" />
                    <span>
                      {flagship.venue}, {flagship.city}
                    </span>
                  </>
                )}
              </p>
              <CTALink href={`/events/${flagship.slug}`} className="mt-5">
                Explore the experience
              </CTALink>
            </div>
          </div>

          {/* ---- the floor of the fair, in four true frames ---- */}
          {strip.length > 0 && (
            <ul className="mt-[clamp(1.75rem,1.3rem+2vw,3rem)] grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {strip.map((item, i) => (
                <li key={item.id}>
                  <figure className="group">
                    <div className="overflow-hidden rounded-[0.5rem] ring-1 ring-white/10 shadow-[0_28px_62px_-34px_rgba(0,0,0,0.9)]">
                      <Image
                        src={itemUrl(item)}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes="(max-width: 1024px) 46vw, 23vw"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                      {SHOWS[i] ?? ""}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* -------------------------------------------- growth across editions -- */}
      {progression.length > 0 && (
        <section
          className="relative z-10 bg-[var(--color-ink)]"
          aria-labelledby="impact"
        >
          <div className="shell">
            <div className="flex flex-col gap-4 py-7 md:flex-row md:items-center md:gap-10 md:py-8">
              <h2
                id="impact"
                className="shrink-0 text-white"
                style={{ fontSize: "clamp(1.5rem, 1.1rem + 1.3vw, 2.1rem)" }}
              >
                Vendors, edition by <span className="accent">edition.</span>
              </h2>

              {/* The hero band already carries the headline totals. Repeating
                  them here adds nothing, so this shows the progression. */}
              <ol className="grid flex-1 grid-cols-1 gap-y-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--color-gold)]/35">
                {progression.map((e) => (
                  <li
                    key={e.slug}
                    className="flex items-baseline justify-start gap-3 sm:justify-center"
                  >
                    <span
                      className="font-display font-bold leading-none text-white"
                      style={{ fontSize: "clamp(1.4rem, 1.1rem + 1.1vw, 1.95rem)" }}
                    >
                      {e.label?.replace(/ vendors$/, "")}
                    </span>
                    <span className="text-[0.82rem] leading-tight text-white/65">
                      vendors
                      <span className="block text-white/45">{e.year}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
