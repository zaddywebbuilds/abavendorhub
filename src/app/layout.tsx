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
    siteName: organisation.name,
    title: organisation.seo.defaultTitle,
    description: organisation.seo.defaultDescription,
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: organisation.seo.defaultTitle,
    description: organisation.seo.defaultDescription,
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
