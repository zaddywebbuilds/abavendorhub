import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { organisation } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aba Vendors Hub about membership, partnerships, events or vendor support.",
  alternates: { canonical: "/contact" },
};

const ROUTES = [
  {
    title: "General enquiries",
    body: "Questions about the Hub, events and updates.",
  },
  {
    title: "Partnership enquiries",
    body: "Explore collaboration and sponsorship opportunities.",
  },
  {
    title: "Vendor support",
    body: "Help with your vendor account, listing or application.",
  },
  {
    title: "Event enquiries",
    body: "Exhibiting, attending or anything about the Mega Experience.",
  },
];

export default function ContactPage() {
  const { contact } = organisation;

  return (
    <>
      <PageHero
        imageId="me-109-2026"
        eyebrow="Contact"
        lead="Let's start a"
        accent="conversation."
        intro="Have a question, a partnership idea or need support? Get in touch with the right team below, or send us a message."
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell grid gap-[clamp(2.5rem,1.5rem+4vw,4.5rem)] lg:grid-cols-[1fr_1.15fr]">
          <div>
            <ul className="space-y-px overflow-hidden rounded-sm bg-[var(--color-navy)]/12">
              {ROUTES.map((r) => (
                <li key={r.title} className="bg-[var(--color-ivory)] p-5">
                  <h2 className="font-display text-[1.08rem] text-[var(--color-navy)]">
                    {r.title}
                  </h2>
                  <p className="mt-1.5 text-[0.88rem] text-[var(--color-ink)]/68">
                    {r.body}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-sm border border-[var(--color-navy)]/15 p-6">
              <h2 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text,var(--color-orange))]">
                Reach us directly
              </h2>
              <address className="mt-4 space-y-2 not-italic text-[var(--color-ink)]/80">
                {contact.phone && (
                  <p>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="font-semibold text-[var(--color-navy)] underline decoration-[var(--color-orange)] underline-offset-4"
                    >
                      {contact.phone}
                    </a>
                  </p>
                )}
                {contact.email && (
                  <p>
                    <a href={`mailto:${contact.email}`} className="underline">
                      {contact.email}
                    </a>
                  </p>
                )}
                {contact.address && <p>{contact.address}</p>}
                <p>
                  {[contact.city, contact.state, contact.country]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </address>
              {!contact.email && (
                <p className="mt-4 text-[0.82rem] text-[var(--color-ink)]/55">
                  An email address will be published here once confirmed.
                </p>
              )}
            </div>
          </div>

          <EnquiryForm
            kind="contact"
            title="Send us an enquiry"
            submitLabel="Send enquiry"
            types={[
              { value: "general", label: "General enquiry" },
              { value: "partnership", label: "Partnership enquiry" },
              { value: "vendor-support", label: "Vendor support" },
              { value: "event", label: "Event enquiry" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
