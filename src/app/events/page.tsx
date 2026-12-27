import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTALink from "@/components/ui/CTALink";
import {
  editions,
  flagshipEdition,
  vendorCountLabel,
} from "@/lib/content";
import { EVENTS_LIST, frameUrl, placed } from "@/lib/placements";

export const metadata: Metadata = {
  title: "Aba Vendors Mega Experience",
  description:
    "The Aba Vendors Mega Experience and the trade fairs that led to it. Four editions of vendor exhibitions in Aba, Abia State.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  const flagship = flagshipEdition;

  return (
    <>
      <PageHero
        imageId="me-118-2026"
        eyebrow="Mega Experience"
        lead="Where Abia meets"
        accent="opportunity."
        intro={
          flagship
            ? `${flagship.displayDate}${flagship.venue ? ` · ${flagship.venue}, ${flagship.city}` : ""}`
            : undefined
        }
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          {flagship && (
            <div className="max-w-3xl">
              <h2
                className="text-[var(--color-navy)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                From a trade fair to a{" "}
                <span className="accent">Mega Experience.</span>
              </h2>
              <div className="mt-7 space-y-5 text-[var(--color-ink)]/78">
                {flagship.description
                  .split("\n\n")
                  .slice(1)
                  .map((p, i) => (
                    <p key={i} style={{ maxWidth: "var(--measure)" }}>
                      {p}
                    </p>
                  ))}
              </div>
            </div>
          )}

          {/* No countdown: there is no confirmed future date. */}
          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] rounded-sm border border-[var(--color-navy)]/15 p-6 lg:p-8">
            <h3 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text,var(--color-orange))]">
              Next edition
            </h3>
            <p
              className="mt-4 text-[var(--color-ink)]/75"
              style={{ maxWidth: "var(--measure)" }}
            >
              Dates for the next Aba Vendors Mega Experience have not been
              announced. Register your interest and we will contact you as soon
              as they are confirmed.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CTALink href="/join">Exhibit with us</CTALink>
              <CTALink href="/partnerships" variant="ghost">
                Sponsorship enquiries
              </CTALink>
            </div>
          </div>

          <h2
            className="mt-[clamp(3.5rem,2rem+4vw,6rem)] text-[var(--color-navy)]"
            style={{ fontSize: "var(--text-h2)" }}
          >
            Every <span className="accent">edition.</span>
          </h2>

          <ul className="mt-9 grid gap-7 md:grid-cols-2">
            {editions.map((e) => {
              const media = placed(EVENTS_LIST[e.slug]);
              const mediaUrl = media && frameUrl(media);
              return (
                <li key={e.slug}>
                  <Link
                    href={`/events/${e.slug}`}
                    className="group block overflow-hidden rounded-sm border border-[var(--color-navy)]/12 bg-white transition-shadow hover:shadow-[0_22px_48px_-28px_rgba(11,38,61,0.45)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-ivory-200)]">
                      {media && mediaUrl ? (
                        <Image
                          src={mediaUrl}
                          alt={media.alt}
                          fill
                          sizes="(max-width: 768px) 92vw, 46vw"
                          className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.04]"
                        />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[var(--color-navy)]/35">
                          Photography to follow
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--accent-text,var(--color-orange))]">
                        {e.displayDate}
                      </p>
                      <h3 className="mt-2.5 font-display text-[1.25rem] text-[var(--color-navy)]">
                        {e.name}
                      </h3>
                      <p className="mt-2 text-[0.88rem] text-[var(--color-ink)]/60">
                        {[e.venue, vendorCountLabel(e)]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      <p className="mt-3 text-[0.93rem] text-[var(--color-ink)]/75">
                        {e.summary}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
