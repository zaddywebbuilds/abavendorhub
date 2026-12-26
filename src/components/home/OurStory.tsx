import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { asset, organisation } from "@/lib/content";

export default function OurStory() {
  const { story } = organisation;

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--color-navy-900)]"
      aria-labelledby="our-story"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 78% 18%, rgba(21,90,131,0.4) 0%, transparent 60%)",
        }}
      />

      <div className="shell grid items-center gap-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:grid-cols-[1.05fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Our story"
            lead="A stronger economy begins with"
            accent="connection."
            id="our-story"
          />

          <div className="mt-8 space-y-5 text-white/70">
            <p style={{ maxWidth: "var(--measure)" }}>{story.origin}</p>
            <p style={{ maxWidth: "var(--measure)" }}>{story.building}</p>
            <p style={{ maxWidth: "var(--measure)" }}>{story.outcome}</p>
          </div>

          <figure className="mt-9 border-l-2 border-[var(--color-gold)] pl-6">
            <blockquote className="font-display text-[var(--text-h4)] italic leading-snug text-white/90">
              “My major happiness is that the aim of forming this organisation
              is fulfilled. Vendors are happy.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-white/50">
              {organisation.founder.name}, {organisation.founder.role}
            </figcaption>
          </figure>

          <CTALink href="/about" variant="secondary" className="mt-9">
            Read the full story
          </CTALink>
        </div>

        {/* Layered photography, offset for depth rather than a flat card. */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[5/6]">
            <Image
              src={asset(
                "/media/editions/2025-12-trade-fair-3/team-01.jpg",
              )}
              alt="The Aba Vendors Hub team in branded orange shirts and caps, gathered outdoors before the third edition of the trade fair."
              fill
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-7 -left-5 hidden w-44 overflow-hidden rounded-sm border-4 border-[var(--color-navy-900)] sm:block lg:-left-10 lg:w-52">
            <div className="relative aspect-[3/4]">
              <Image
                src={asset(
                  "/media/editions/2025-04-tradefair-2/street-promo-placard.jpg",
                )}
                alt="Vendors in Abia wrappers and headties on an Aba street, holding a hand-written placard announcing Aba Vendors Hub Tradefair 2.0 at Osisioma Garden, 4th to 6th April 2025."
                fill
                sizes="208px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
