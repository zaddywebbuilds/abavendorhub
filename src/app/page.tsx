import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import OurStory from "@/components/home/OurStory";
import Milestones from "@/components/home/Milestones";
import MissionVision from "@/components/home/MissionVision";
import MegaExperience from "@/components/home/MegaExperience";
import Impact from "@/components/home/Impact";
import VendorCommunity from "@/components/home/VendorCommunity";
import GalleryPreview from "@/components/home/GalleryPreview";
import Partnerships from "@/components/home/Partnerships";
import Leadership from "@/components/home/Leadership";
import FinalCTA from "@/components/home/FinalCTA";
import { editions, organisation } from "@/lib/content";

export const metadata: Metadata = {
  title: organisation.seo.defaultTitle,
  description: organisation.seo.defaultDescription,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  // Organisation structured data. Only fields we can actually verify.
  const organisationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organisation.name,
    slogan: organisation.motto,
    description: organisation.shortDescription,
    url: organisation.seo.siteUrl,
    ...(organisation.contact.phone && {
      telephone: organisation.contact.phone,
    }),
    ...(organisation.contact.email && { email: organisation.contact.email }),
    address: {
      "@type": "PostalAddress",
      ...(organisation.contact.address && {
        streetAddress: organisation.contact.address,
      }),
      addressLocality: organisation.contact.city,
      addressRegion: organisation.contact.state,
      addressCountry: "NG",
    },
    founder: {
      "@type": "Person",
      name: organisation.founder.name,
    },
  };

  // Past events only; nothing is advertised as upcoming without a date.
  const eventsSchema = editions.map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    startDate: e.startDate,
    endDate: e.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: e.summary,
    ...(e.venue && {
      location: {
        "@type": "Place",
        name: e.venue,
        address: {
          "@type": "PostalAddress",
          addressLocality: e.city,
          addressRegion: e.state,
          addressCountry: "NG",
        },
      },
    }),
    organizer: { "@type": "Organization", name: organisation.name },
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organisationSchema, ...eventsSchema]),
        }}
      />

      <Hero />
      <OurStory />
      <Milestones />
      <MissionVision />
      <MegaExperience />
      <Impact />
      <VendorCommunity />
      <GalleryPreview />
      <Partnerships />
      <Leadership />
      <FinalCTA />
    </>
  );
}
