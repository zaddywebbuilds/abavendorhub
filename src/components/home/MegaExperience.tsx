import Image from "next/image";
import Link from "next/link";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  asset,
  editions,
  flagshipEdition,
  vendorCountLabel,
} from "@/lib/content";

export default function MegaExperience() {
  const flagship = flagshipEdition;
  if (!flagship) return null;

  // The opening two paragraphs of the client's own account.
  const intro = flagship.description.split("\n\n").slice(1, 3);
  const previous = editions.filter((e) => !e.isFlagship);

  return (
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
            "radial-gradient(85% 65% at 20% 85%, rgba(255,145,77,0.16) 0%, transparent 62%)",
        }}
      />

      <div className="shell">
        <div className="grid gap-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The flagship event"
              lead="Where Abia meets"
              accent="opportunity."
              id="mega-experience"
            />

            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/55">
              <span className="font-semibold text-[var(--color-gold)]">
                {flagship.displayDate}
              </span>
              {flagship.venue && (
                <>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-white/30" />
                  <span>
                    {flagship.venue}, {flagship.city}
                  </span>
                </>
              )}
            </p>

            <div className="mt-7 space-y-5 text-white/70">
              {intro.map((p, i) => (
                <p key={i} style={{ maxWidth: "var(--measure)" }}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <CTALink href={`/events/${flagship.slug}`}>
                Explore the Mega Experience
              </CTALink>
              <CTALink href="/partnerships" variant="secondary">
                Sponsor the next edition
              </CTALink>
            </div>
          </div>

          {/* Previous editions, as a ledger rather than another card grid. */}
          <div className="border-t border-white/12">
            <h3 className="sr-only">Previous editions</h3>
            <ul>
              {previous.map((e) => (
                <li key={e.slug} className="border-b border-white/12">
                  <Link
                    href={`/events/${e.slug}`}
                    className="group flex items-baseline gap-5 py-6 transition-colors hover:bg-white/[0.03]"
                  >
                    <span
                      className="font-display font-bold leading-none text-white/15 transition-colors duration-500 group-hover:text-[var(--color-gold)]"
                      style={{ fontSize: "var(--text-h3)" }}
                    >
                      0{e.number}
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-[1.05rem] text-white">
                        {e.shortName}
                      </span>
                      <span className="mt-1 block text-[0.82rem] text-white/50">
                        {e.displayDate}
                        {vendorCountLabel(e) && ` · ${vendorCountLabel(e)}`}
                      </span>
                    </span>
                    <svg
                      width="16" height="16" viewBox="0 0 16 16" aria-hidden
                      className="shrink-0 text-[var(--color-orange)] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    >
                      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor"
                        strokeWidth="1.8" strokeLinecap="round"
                        strokeLinejoin="round" fill="none" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* A strip of real footage from the editions we have material for. */}
        <div className="mt-[clamp(3rem,2rem+3vw,4.5rem)] grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          {[
            {
              src: "/media/editions/2025-12-trade-fair-3/team-02.jpg",
              alt: "Members of the Aba Vendors Hub team in branded orange shirts at the third edition.",
            },
            {
              src: "/media/editions/2025-04-tradefair-2/vendors-gathered-venue.jpg",
              alt: "Vendors seated together under a tree at Osisioma Garden during the second edition.",
            },
            {
              src: "/media/editions/2024-first-trade-fair/roadshow-team-procession.jpg",
              alt: "The Aba Vendors Hub team walking an Aba road with a banner during the first edition's awareness walk.",
            },
            {
              src: "/media/editions/2025-12-trade-fair-3/team-03.jpg",
              alt: "The third-edition team gathered outdoors in Aba.",
            },
          ].map((img) => (
            <div
              key={img.src}
              className="relative aspect-[4/5] overflow-hidden rounded-sm"
            >
              <Image
                src={asset(img.src)}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 46vw, 23vw"
                className="object-cover transition-transform duration-[900ms] hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
