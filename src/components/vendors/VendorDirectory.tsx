"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { asset } from "@/lib/content";
import {
  vendorCategories,
  vendorLocations,
  vendors,
  categoryName,
  locationName,
} from "@/lib/vendors";

export default function VendorDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vendors.filter((v) => {
      if (category && v.categoryId !== category) return false;
      if (location && v.locationId !== location) return false;
      if (featuredOnly && !v.featured) return false;
      if (!q) return true;
      return (
        v.businessName.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        categoryName(v.categoryId).toLowerCase().includes(q)
      );
    });
  }, [query, category, location, featuredOnly]);

  const directoryIsEmpty = vendors.length === 0;

  return (
    <div>
      {/* Filters */}
      <div className="rounded-sm border border-[var(--color-navy)]/15 bg-white p-4 lg:p-5">
        <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr_1fr]">
          <p>
            <label
              htmlFor="vendor-search"
              className="sr-only"
            >
              Search vendors, products or services
            </label>
            <input
              id="vendor-search"
              type="search"
              value={query}
              disabled={directoryIsEmpty}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search vendors, products or services…"
              className="min-h-[48px] w-full rounded-sm border border-[var(--color-navy)]/20 bg-white px-4 text-[0.95rem] outline-none transition-colors placeholder:text-[var(--color-ink)]/35 focus:border-[var(--color-orange)] disabled:bg-[var(--color-ivory-200)] disabled:opacity-60"
            />
          </p>
          <p>
            <label htmlFor="vendor-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="vendor-category"
              value={category}
              disabled={directoryIsEmpty}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[48px] w-full rounded-sm border border-[var(--color-navy)]/20 bg-white px-4 text-[0.95rem] outline-none focus:border-[var(--color-orange)] disabled:bg-[var(--color-ivory-200)] disabled:opacity-60"
            >
              <option value="">All categories</option>
              {vendorCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </p>
          <p>
            <label htmlFor="vendor-location" className="sr-only">
              Filter by location
            </label>
            <select
              id="vendor-location"
              value={location}
              disabled={directoryIsEmpty}
              onChange={(e) => setLocation(e.target.value)}
              className="min-h-[48px] w-full rounded-sm border border-[var(--color-navy)]/20 bg-white px-4 text-[0.95rem] outline-none focus:border-[var(--color-orange)] disabled:bg-[var(--color-ivory-200)] disabled:opacity-60"
            >
              <option value="">All locations</option>
              {vendorLocations.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </p>
        </div>

        {!directoryIsEmpty && (
          <div className="mt-3 flex items-center gap-2.5">
            <input
              id="vendor-featured"
              type="checkbox"
              checked={featuredOnly}
              onChange={(e) => setFeaturedOnly(e.target.checked)}
              className="h-4.5 w-4.5 accent-[var(--color-orange)]"
            />
            <label
              htmlFor="vendor-featured"
              className="text-[0.88rem] text-[var(--color-ink)]/75"
            >
              Featured businesses only
            </label>
          </div>
        )}
      </div>

      {directoryIsEmpty ? (
        <div className="mt-8">
          <div className="rounded-sm border border-dashed border-[var(--color-navy)]/25 p-8 text-center">
            <h2 className="font-display text-[var(--text-h3)] text-[var(--color-navy)]">
              Vendor profiles are on their way
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[var(--color-ink)]/70">
              Over sixty businesses are part of the Aba Vendors Hub community.
              We are building their profiles now, and the directory will open
              as soon as they are ready.
            </p>
            <Link
              href="/join"
              className="mt-7 inline-flex min-h-[48px] items-center rounded-full bg-[var(--color-orange)] px-7 font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold)]"
            >
              List your business
            </Link>
          </div>

          <h2 className="mt-12 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-text,var(--color-orange))]">
            Categories in the directory
          </h2>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-sm bg-[var(--color-navy)]/12 sm:grid-cols-2 lg:grid-cols-3">
            {vendorCategories.map((c) => (
              <li key={c.id} className="bg-[var(--color-ivory)] p-6">
                <h3 className="font-display text-[1.1rem] text-[var(--color-navy)]">
                  {c.name}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--color-ink)]/65">
                  {c.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <p
            aria-live="polite"
            className="mt-6 text-[0.88rem] text-[var(--color-ink)]/65"
          >
            {results.length} {results.length === 1 ? "business" : "businesses"}
          </p>

          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((v) => (
              <li key={v.slug}>
                <Link
                  href={`/vendors/${v.slug}`}
                  className="group block overflow-hidden rounded-sm border border-[var(--color-navy)]/12 bg-white transition-shadow hover:shadow-[0_20px_44px_-26px_rgba(11,38,61,0.4)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-ivory-200)]">
                    {v.photos[0] && (
                      <Image
                        src={asset(v.photos[0])}
                        alt={v.businessName}
                        fill
                        sizes="(max-width: 640px) 92vw, 31vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-text,var(--color-orange))]">
                      {categoryName(v.categoryId)}
                    </p>
                    <h3 className="mt-2 font-display text-[1.1rem] text-[var(--color-navy)]">
                      {v.businessName}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.88rem] text-[var(--color-ink)]/68">
                      {v.description}
                    </p>
                    <p className="mt-3 text-[0.8rem] text-[var(--color-ink)]/50">
                      {locationName(v.locationId)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {results.length === 0 && (
            <p className="mt-8 rounded-sm border border-dashed border-[var(--color-navy)]/25 p-8 text-center text-[var(--color-ink)]/70">
              No businesses match those filters. Try widening your search.
            </p>
          )}
        </>
      )}
    </div>
  );
}
