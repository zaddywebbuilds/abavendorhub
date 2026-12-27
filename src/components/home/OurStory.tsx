import Image from "next/image";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { organisation } from "@/lib/content";
import { itemUrl } from "@/lib/gallery";
import { PLACEMENTS, placed } from "@/lib/placements";

/**
 * The ivory editorial section from the approved board: words on the left,
 * one large photograph on the right, nothing else competing.
 */
export default function OurStory() {
  const { story } = organisation;
  const portrait = placed(PLACEMENTS.homeStory);

  return (
    <section data-tone="light"
      className="relative isolate overflow-hidden bg-[var(--color-ivory)]"
      aria-labelledby="our-story"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell grid items-center gap-[clamp(1.75rem,1.2rem+2.2vw,2.75rem)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Our story"
            lead="A stronger economy begins with"
            accent="connection."
            tone="light"
            id="our-story"
          />

          <div className="mt-7 space-y-5 text-[var(--color-ink)]/78">
            <p style={{ maxWidth: "var(--measure)" }}>{story.origin}</p>
            <p style={{ maxWidth: "var(--measure)" }}>{story.outcome}</p>
          </div>

          <figure className="mt-8 border-l-2 border-[var(--color-gold)] pl-6">
            <blockquote className="font-display italic leading-snug text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h4)" }}>
              “My major happiness is that the aim of forming this organisation
              is fulfilled. Vendors are happy.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-[var(--color-ink)]/70">
              {organisation.founder.name}, {organisation.founder.role}
            </figcaption>
          </figure>

          <CTALink href="/about" variant="ghost" className="mt-8">
            Read the full story
          </CTALink>
        </div>

        {portrait ? (
          <figure className="relative mx-auto w-fit">
            <div className="overflow-hidden rounded-[0.75rem] shadow-[0_40px_80px_-40px_rgba(7,26,43,0.55)]">
              <Image
                src={itemUrl(portrait)}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                sizes="(max-width: 1024px) 92vw, 52vw"
                className="h-auto max-h-[21rem] w-auto max-w-full sm:max-h-[30rem]"
              />
            </div>
            {/* A thin gold rule tucked under the corner, echoing the board. */}
            <span
              aria-hidden
              className="absolute -bottom-3 -right-3 -z-10 hidden h-24 w-24 rounded-br-[0.75rem] border-b-2 border-r-2 border-[var(--color-gold)] lg:block"
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
