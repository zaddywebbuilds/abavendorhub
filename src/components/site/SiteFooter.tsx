import Link from "next/link";
import Image from "next/image";
import { asset, organisation } from "@/lib/content";

const COLUMNS = [
  {
    heading: "Community",
    links: [
      { href: "/vendors", label: "Vendor directory" },
      { href: "/join", label: "Join the Hub" },
      { href: "/about", label: "Our story" },
    ],
  },
  {
    heading: "Events & media",
    links: [
      { href: "/events", label: "Mega Experience" },
      { href: "/gallery", label: "Gallery" },
      { href: "/impact", label: "Our impact" },
    ],
  },
  {
    heading: "Partner",
    links: [
      { href: "/partnerships", label: "Partnership pathways" },
      { href: "/contact", label: "Contact us" },
    ],
  },
];

const SOCIAL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export default function SiteFooter() {
  const { contact, social } = organisation;

  // Only render handles that actually exist. No dead icons.
  const socialLinks = Object.entries(social)
    .filter(([key, url]) => Boolean(url) && key in SOCIAL_LABELS)
    .map(([key, url]) => ({ key, url: url as string, label: SOCIAL_LABELS[key] }));

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-ink)] text-white/70">
      <div className="shell py-[clamp(3.5rem,2rem+4vw,5.5rem)]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={asset("/brand/logo.webp")}
                alt=""
                width={52}
                height={52}
                className="h-13 w-13 rounded-full"
              />
              <span className="font-sans text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-white">
                Aba Vendors Hub
              </span>
            </Link>

            <p className="mt-5 font-display text-xl italic text-[var(--color-gold)]">
              {organisation.motto}
            </p>

            <address className="mt-6 space-y-1.5 text-sm not-italic">
              {contact.phone && (
                <div>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="transition hover:text-white"
                  >
                    {contact.phone}
                  </a>
                </div>
              )}
              {contact.email && (
                <div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition hover:text-white"
                  >
                    {contact.email}
                  </a>
                </div>
              )}
              {contact.address && <div>{contact.address}</div>}
              <div>
                {[contact.city, contact.state, contact.country]
                  .filter(Boolean)
                  .join(", ")}
              </div>
            </address>

            {socialLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-4 text-sm">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="transition hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white">
                {col.heading}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {organisation.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="transition hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition hover:text-white">
                Terms of use
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
