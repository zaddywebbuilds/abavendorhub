import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import JoinForm from "@/components/forms/JoinForm";

export const metadata: Metadata = {
  title: "Join the Hub",
  description:
    "Apply to join Aba Vendors Hub and showcase your business to customers and partners across Abia State.",
  alternates: { canonical: "/join" },
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        imageId="me-123-2026"
        eyebrow="Join the Hub"
        lead="Be part of Abia's growing"
        accent="vendor community."
        intro="Showcase your business, connect with new customers, and grow alongside other Abia entrepreneurs."
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell grid gap-[clamp(2.5rem,1.5rem+4vw,4.5rem)] lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h2
              className="text-[var(--color-navy)]"
              style={{ fontSize: "var(--text-h3)" }}
            >
              What happens next
            </h2>
            <ol className="mt-7 space-y-6">
              {[
                {
                  t: "You apply",
                  d: "Tell us about your business, what you sell, and how to reach you.",
                },
                {
                  t: "We review",
                  d: "Every application is read by the team. Nobody is approved automatically.",
                },
                {
                  t: "We get in touch",
                  d: "We may come back with questions before confirming your place.",
                },
                {
                  t: "You join the community",
                  d: "Approved businesses appear in the vendor directory and are invited to take part in the next edition.",
                },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-orange)] text-[0.8rem] font-semibold text-[var(--accent-text,var(--color-orange))]">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block font-display text-[1.05rem] text-[var(--color-navy)]">
                      {s.t}
                    </strong>
                    <span className="mt-1 block text-[0.92rem] leading-relaxed text-[var(--color-ink)]/70">
                      {s.d}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <JoinForm />
        </div>
      </section>
    </>
  );
}
