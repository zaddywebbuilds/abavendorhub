import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import VendorDirectory from "@/components/vendors/VendorDirectory";

export const metadata: Metadata = {
  title: "Vendor directory",
  description:
    "Discover businesses and vendors across Abia State. Find products, services and partners for collaboration and trade.",
  alternates: { canonical: "/vendors" },
};

export default function VendorsPage() {
  return (
    <>
      <PageHero
        imageId="me-094-2026"
        eyebrow="Vendor directory"
        lead="Discover Abia's"
        accent="entrepreneurs."
        intro="Explore a growing directory of local businesses and vendors across Abia. Find products, services and partners for collaboration and trade."
      />

      <section data-tone="light"
        className="bg-[var(--color-ivory)]"
        style={{ paddingBlock: "var(--section-y)" }}
      >
        <div className="shell">
          <VendorDirectory />
        </div>
      </section>
    </>
  );
}
