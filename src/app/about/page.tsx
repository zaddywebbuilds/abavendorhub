import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import { itemUrl } from "@/lib/gallery";
import { ABOUT_TIMELINE, PLACEMENTS, frameUrl, placed } from "@/lib/placements";
import CTALink from "@/components/ui/CTALink";
import Leadership from "@/components/home/Leadership";
import { editions, organisation, vendorCountLabel } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "How Aba Vendors Hub began, who leads it, and what it exists to do for entrepreneurs across Abia State.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { story, founder, registration } = organisation;

  return (
    <>
      <PageHero
        imageId="me-093-2026"
        eyebrow="About us"
        lead="A stronger economy begins with"
        accent="connection."
        intro={organisation.shortDescription}
      />

      {/* Origin */}
      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell grid gap-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2
              className="text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h2)" }}
            >
              How it <span className="accent">began.</span>
            </h2>
            <div className="mt-7 space-y-5 text-[var(--color-ink)]/78">
              <p style={{ maxWidth: "var(--measure)" }}>{story.origin}</p>
              <p style={{ maxWidth: "var(--measure)" }}>{story.building}</p>
              <p style={{ maxWidth: "var(--measure)" }}>{story.outcome}</p>
            </div>

            <figure className="mt-9 border-l-2 border-[var(--color-orange)] pl-6">
              <blockquote className="font-display text-[var(--text-h4)] italic leading-snug text-[var(--color-navy)]">
                “My major happiness is that the aim of forming this organisation
                is fulfilled. Vendors are happy.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-[var(--color-ink)]/60">
                {founder.name}, {founder.role}
              </figcaption>
            </figure>
          </div>

          {(() => {
            // Was repeating the frame the homepage milestone row already
            // uses, and was cropped to 4:5. Its own picture, shown whole.
            const story = placed(PLACEMENTS.aboutStory);
            if (!story) return null;
            return (
              <figure className="mx-auto w-fit overflow-hidden rounded-[0.6rem] shadow-[0_30px_64px_-34px_rgba(7,26,43,0.5)]">
                <Image
                  src={itemUrl(story)}
                  alt={story.alt}
                  width={story.width}
                  height={story.height}
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="h-auto max-h-[21rem] w-auto max-w-full sm:max-h-[28rem]"
                />
              </figure>
            );
          })()}
        </div>
      </section>

      {/* Mission and vision */}
      <section
        className="bg-[var(--color-navy)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell grid gap-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[var(--color-gold)]">Our mission</p>
            <p className="lead mt-6 text-white/80">{organisation.mission}</p>
          </div>
          <div className="lg:border-l lg:border-white/12 lg:pl-[clamp(2rem,1rem+3vw,4rem)]">
            <p className="eyebrow text-[var(--color-gold)]">Our vision</p>
            <p className="lead mt-6 text-white/80">{organisation.vision}</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <h2
            className="text-[var(--color-navy)]"
            style={{ fontSize: "var(--text-h2)" }}
          >
            Four editions, <span className="accent">so far.</span>
          </h2>

          <ol className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] border-t border-[var(--color-navy)]/15">
            {[...editions].reverse().map((e) => (
              <li
                key={e.slug}
                className="grid items-start gap-2 border-b border-[var(--color-navy)]/15 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8 lg:grid-cols-[11rem_1fr_13rem] lg:gap-10"
              >
                <p className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text,var(--color-orange))]">
                  {e.displayDate}
                </p>
                <div>
                  <h3 className="font-display text-[1.2rem] text-[var(--color-navy)]">
                    {e.name}
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-[var(--color-ink)]/70">
                    {[e.venue, vendorCountLabel(e)].filter(Boolean).join(" · ")}
                  </p>
                  <p
                    className="mt-3 text-[0.95rem] text-[var(--color-ink)]/75"
                    style={{ maxWidth: "var(--measure)" }}
                  >
                    {e.summary}
                  </p>
                </div>

                {/* A frame from that edition, so the row is a record of the
                    day rather than a line of text with an empty margin. */}
                {(() => {
                  const shot = placed(ABOUT_TIMELINE[e.slug]);
                  const url = shot && frameUrl(shot);
                  if (!shot || !url) return null;
                  return (
                    <figure className="hidden overflow-hidden rounded-[0.5rem] shadow-[0_22px_48px_-28px_rgba(7,26,43,0.6)] lg:block">
                      <Image
                        src={url}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="13rem"
                        className="h-auto w-full"
                      />
                    </figure>
                  );
                })()}
              </li>
            ))}
          </ol>

          {/* Registration is shown only when the client supplies it. */}
          {registration.cacNumber && (
            <p className="mt-8 text-sm text-[var(--color-ink)]/60">
              Registered with the Corporate Affairs Commission:{" "}
              {registration.cacNumber}
            </p>
          )}

          <CTALink href="/events" variant="ghost" className="mt-10">
            Explore the editions
          </CTALink>
        </div>
      </section>

      <Leadership imageId={PLACEMENTS.aboutLeadership} />
    </>
  );
}
