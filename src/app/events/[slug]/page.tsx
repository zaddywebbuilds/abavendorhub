import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import CTALink from "@/components/ui/CTALink";
import GalleryBrowser from "@/components/gallery/GalleryBrowser";
import {
  editions,
  getEdition,
  organisation,
  sponsorsForEdition,
  vendorCountLabel,
} from "@/lib/content";
import { itemsForEdition } from "@/lib/gallery";

export function generateStaticParams() {
  return editions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) return { title: "Event not found" };
  return {
    title: edition.name,
    description: edition.summary,
    alternates: { canonical: `/events/${edition.slug}` },
  };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const edition = getEdition(slug);
  if (!edition) notFound();

  const media = itemsForEdition(edition.slug);
  const supporters = sponsorsForEdition(edition.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: edition.name,
    startDate: edition.startDate,
    endDate: edition.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: edition.summary,
    ...(edition.venue && {
      location: {
        "@type": "Place",
        name: edition.venue,
        address: {
          "@type": "PostalAddress",
          addressLocality: edition.city,
          addressRegion: edition.state,
          addressCountry: "NG",
        },
      },
    }),
    organizer: { "@type": "Organization", name: organisation.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHero
        eyebrow={`Edition ${edition.number}`}
        lead={edition.name}
        intro={[edition.displayDate, edition.venue, edition.city]
          .filter(Boolean)
          .join(" · ")}
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <div className="grid gap-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:grid-cols-[1.3fr_1fr]">
            <div className="space-y-5 text-[var(--color-ink)]/78">
              {edition.description.split("\n\n").map((p, i) => (
                <p key={i} style={{ maxWidth: "var(--measure)" }}>
                  {p}
                </p>
              ))}
            </div>

            <aside>
              <dl className="divide-y divide-[var(--color-navy)]/12 rounded-sm border border-[var(--color-navy)]/15">
                {[
                  ["Dates", edition.displayDate],
                  ["Venue", edition.venue],
                  ["Location", `${edition.city}, ${edition.state}`],
                  ["Registered vendors", vendorCountLabel(edition)],
                ]
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k as string} className="p-4">
                      <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)]/55">
                        {k}
                      </dt>
                      <dd className="mt-1 text-[0.95rem] text-[var(--color-navy)]">
                        {v}
                      </dd>
                    </div>
                  ))}
              </dl>

              {supporters.length > 0 && (
                <div className="mt-6 rounded-sm border border-[var(--color-navy)]/15 p-5">
                  <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text,var(--color-orange))]">
                    Supported by
                  </h2>
                  <ul className="mt-3 space-y-1.5">
                    {supporters.map((s) => (
                      <li
                        key={s.id}
                        className="text-[0.92rem] text-[var(--color-ink)]/80"
                      >
                        {s.name}
                        {s.knownAs && (
                          <span className="text-[var(--color-ink)]/55">
                            {" "}
                            ({s.knownAs})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          {edition.highlights.length > 0 && (
            <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)]">
              <h2
                className="text-[var(--color-navy)]"
                style={{ fontSize: "var(--text-h3)" }}
              >
                Highlights
              </h2>
              <ul className="mt-5 space-y-2.5">
                {edition.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-3 text-[0.95rem] text-[var(--color-ink)]/80"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-orange)]"
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)]">
            <h2
              className="text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              From this edition
            </h2>
            {media.length > 0 ? (
              <div className="mt-7">
                <GalleryBrowser items={media} editions={[]} />
              </div>
            ) : (
              <p className="mt-5 rounded-sm border border-dashed border-[var(--color-navy)]/25 p-8 text-center text-[var(--color-ink)]/65">
                Photography from this edition will be published here once it has
                been supplied.
              </p>
            )}
          </div>

          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] flex flex-col gap-3 sm:flex-row">
            <CTALink href="/join">Exhibit at the next edition</CTALink>
            <CTALink href="/events" variant="ghost">
              All editions
            </CTALink>
          </div>
        </div>
      </section>
    </>
  );
}
