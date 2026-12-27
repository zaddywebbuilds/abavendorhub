import type { Metadata } from "next";
import dynamic from "next/dynamic";
import PageHero from "@/components/ui/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { editions, sponsors } from "@/lib/content";
import partnershipsJson from "../../../content/partnerships.json";

const InterlockedRings = dynamic(
  () => import("@/components/golden/InterlockedRings"),
);

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Aba Vendors Hub to empower local entrepreneurs, expand market access and drive inclusive economic growth across Abia State.",
  alternates: { canonical: "/partnerships" },
};

interface Pathway {
  id: string;
  title: string;
  description: string;
  order: number;
  published: boolean;
}

const AUDIENCES = [
  "Government agencies",
  "Corporate organisations",
  "Financial institutions",
  "Development agencies",
  "Business associations",
  "Event sponsors",
  "Commercial partners",
];

export default function PartnershipsPage() {
  const pathways = (partnershipsJson.pathways as Pathway[])
    .filter((p) => p.published)
    .sort((a, b) => a.order - b.order);

  // Sponsors who have actually supported an edition, newest edition first.
  const supporters = editions
    .map((e) => ({
      edition: e,
      names: sponsors
        .filter((s) => s.editions.includes(e.slug))
        .map((s) => (s.knownAs ? `${s.name} (${s.knownAs})` : s.name)),
    }))
    .filter((g) => g.names.length > 0);

  return (
    <>
      <PageHero
        imageId="me-079-2026"
        eyebrow="Partnerships"
        lead="Together, we can"
        accent="advance Abia."
        intro="Aba Vendors Hub brings together more than sixty businesses across Abia State. Partnering with us puts your organisation alongside them."
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <div className="grid items-center gap-[clamp(2rem,1rem+4vw,4rem)] lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2
                className="text-[var(--color-navy)]"
                style={{ fontSize: "var(--text-h2)" }}
              >
                Our partnership <span className="accent">pathways</span>
              </h2>
              <p
                className="mt-6 text-[var(--color-ink)]/75"
                style={{ maxWidth: "var(--measure)" }}
              >
                {partnershipsJson.intro}
              </p>
            </div>
            <div className="h-[14rem] sm:h-[18rem]">
              <InterlockedRings />
            </div>
          </div>

          <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid gap-px overflow-hidden rounded-sm bg-[var(--color-navy)]/12 md:grid-cols-3">
            {pathways.map((p) => (
              <li key={p.id} className="bg-[var(--color-ivory)] p-7 lg:p-8">
                <h3
                  className="text-[var(--color-navy)]"
                  style={{ fontSize: "var(--text-h4)" }}
                >
                  {p.title}
                </h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--color-ink)]/70">
                  {p.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)]">
            <h3 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text,var(--color-orange))]">
              Who we work with
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {AUDIENCES.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-[var(--color-navy)]/20 px-4 py-2 text-[0.85rem] text-[var(--color-navy)]"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Historical support, stated as history and nothing more. */}
      {supporters.length > 0 && (
        <section
          className="bg-[var(--color-navy)]"
          style={{ paddingBlock: "var(--section-y)" }}
        >
          <div className="shell">
            <h2 className="text-white" style={{ fontSize: "var(--text-h2)" }}>
              Those who have <span className="accent">supported us.</span>
            </h2>
            <p className="lead mt-6 text-white/65">
              We are grateful to the businesses and individuals who backed our
              past editions.
            </p>

            <div className="mt-10 space-y-8">
              {supporters.map(({ edition, names }) => (
                <div
                  key={edition.slug}
                  className="border-t border-white/12 pt-6"
                >
                  <h3 className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)]">
                    {edition.shortName} · {edition.displayDate}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2.5">
                    {names.map((n) => (
                      <li
                        key={n}
                        className="font-display text-[1.05rem] text-white/85"
                      >
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-9 max-w-2xl text-[0.82rem] leading-relaxed text-white/45">
              Sponsors listed supported the editions shown. Listing does not
              imply an ongoing relationship or endorsement.
            </p>
          </div>
        </section>
      )}

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell max-w-3xl">
          <EnquiryForm
            kind="partnership"
            title="Start a partnership"
            submitLabel="Send partnership enquiry"
            showOrganisation
            types={[
              { value: "government", label: "Government or public institution" },
              { value: "corporate", label: "Corporate sponsorship" },
              { value: "development", label: "Business or development partner" },
              { value: "media", label: "Media partnership" },
              { value: "other", label: "Something else" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
