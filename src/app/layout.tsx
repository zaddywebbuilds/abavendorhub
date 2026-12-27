import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { organisation } from "@/lib/content";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import "./globals.css";

/* Both families are downloaded at build time and self-hosted in the export.
   No runtime request to Google, which matters on slow Nigerian mobile. */
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Baseline JPEG, not progressive: WhatsApp fetches a progressive one,
// renders the title and description from it, and then silently shows no
// thumbnail. The filename changed with the re-encode so WhatsApp cannot
// serve its cached failure for the old URL.
//
// Absolute, because WhatsApp and the social crawlers fetch the share
// image over the network and will not resolve a relative path. Built from
// siteUrl so it follows the site when the real domain goes live. The
// leading slash is deliberately omitted from the join: siteUrl already
// carries the /abavendorhub base path, and a leading slash would discard
// it and point the crawlers at a 404.
const SHARE_IMAGE = `${organisation.seo.siteUrl}/og-card.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(organisation.seo.siteUrl),
  title: {
    default: organisation.seo.defaultTitle,
    template: `%s — ${organisation.name}`,
  },
  description: organisation.seo.defaultDescription,
  keywords: organisation.seo.keywords,
  openGraph: {
    type: "website",
    url: organisation.seo.siteUrl,
    siteName: organisation.name,
    title: organisation.seo.defaultTitle,
    description: organisation.seo.defaultDescription,
    locale: "en_NG",
    images: [
      {
        url: SHARE_IMAGE,
        secureUrl: SHARE_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${organisation.name} — ${organisation.motto}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: organisation.seo.defaultTitle,
    description: organisation.seo.defaultDescription,
    images: [SHARE_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
