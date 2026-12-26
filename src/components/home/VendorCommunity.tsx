import Image from "next/image";
import Link from "next/link";
import CTALink from "@/components/ui/CTALink";
import SectionHeading from "@/components/ui/SectionHeading";
import { asset } from "@/lib/content";
import { featuredVendors, vendorCategories } from "@/lib/vendors";

export default function VendorCommunity() {
  const hasVendors = featuredVendors.length > 0;

  return (
    <section
      className="bg-[var(--color-ivory)]"
      aria-labelledby="vendor-community"
      style={{ paddingBlock: "var(--section-y)" }}
    >
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Vendor community"
            lead="Meet the businesses moving Abia"
            accent="forward."
            tone="light"
            id="vendor-community"
            className="max-w-2xl"
          />
          <CTALink href="/vendors" variant="ghost">
            Browse all vendors
          </CTALink>
        </div>

        {hasVendors ? (
          <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)] grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredVendors.slice(0, 4).map((v) => (
              <li key={v.slug}>
                <Link
                  href={`/vendors/${v.slug}`}
                  className="group block overflow-hidden rounded-sm border border-[var(--color-navy)]/10 bg-white transition-shadow hover:shadow-[0_20px_44px_-26px_rgba(11,38,61,0.4)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-ivory-200)]">
                    {v.photos[0] && (
                      <Image
                        src={asset(v.photos[0])}
                        alt={v.businessName}
                        fill
                        sizes="(max-width: 640px) 92vw, 23vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-[1.05rem] text-[var(--color-navy)]">
                      {v.businessName}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.85rem] text-[var(--color-ink)]/65">
                      {v.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          /* No vendor records supplied yet. We show the real categories and
             say plainly that profiles are being added, rather than filling
             the grid with businesses that do not exist. */
          <div className="mt-[clamp(2.5rem,1.5rem+3vw,4rem)]">
            <ul className="grid gap-px overflow-hidden rounded-sm bg-[var(--color-navy)]/10 sm:grid-cols-2 lg:grid-cols-3">
              {vendorCategories.map((c) => (
                <li key={c.id} className="bg-[var(--color-ivory)] p-6 lg:p-7">
                  <h3 className="font-display text-[1.15rem] text-[var(--color-navy)]">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--color-ink)]/65">
                    {c.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-4 rounded-sm border border-dashed border-[var(--color-navy)]/25 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-7">
              <p className="text-[0.95rem] text-[var(--color-ink)]/75">
                Vendor profiles are being added. Over sixty businesses are part
                of the community.
              </p>
              <CTALink href="/join">List your business</CTALink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
