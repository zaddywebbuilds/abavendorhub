import type { MetadataRoute } from "next";
import { editions, organisation } from "@/lib/content";

/**
 * Generated at build time into out/sitemap.xml.
 *
 * `seo.siteUrl` in content/organisation.json is the base. Update it when the
 * real domain is bought, or the URLs here will point at the placeholder.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = organisation.seo.siteUrl.replace(/\/$/, "");

  const pages = [
    { path: "/", priority: 1.0 },
    { path: "/about", priority: 0.8 },
    { path: "/events", priority: 0.9 },
    { path: "/vendors", priority: 0.9 },
    { path: "/gallery", priority: 0.7 },
    { path: "/impact", priority: 0.8 },
    { path: "/partnerships", priority: 0.8 },
    { path: "/join", priority: 0.9 },
    { path: "/contact", priority: 0.7 },
  ];

  return [
    ...pages.map((p) => ({
      url: `${base}${p.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...editions.map((e) => ({
      url: `${base}/events/${e.slug}`,
      lastModified: new Date(e.endDate),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
