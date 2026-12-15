import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HowToPlaySection } from "@/components/home/HowToPlaySection";
import { TrailerSection } from "@/components/home/TrailerSection";
import { GallerySection } from "@/components/home/GallerySection";
import { DownloadSection } from "@/components/home/DownloadSection";
import { FaqSection } from "@/components/home/FaqSection";
import { StickyMobileCta } from "@/components/home/StickyMobileCta";

export const metadata: Metadata = {
  title: `${siteConfig.game.name} — Enter the Ultimate Disc Battle Arena`,
  description: siteConfig.game.shortDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const sameAs = siteConfig.socials
    .map((s) => s.url)
    .filter((url): url is string => Boolean(url));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: siteConfig.game.name,
    description: siteConfig.game.shortDescription,
    genre: siteConfig.game.genre,
    operatingSystem: [
      ...(siteConfig.stores.googlePlay.isConfirmed ? ["Android"] : []),
      ...(siteConfig.stores.appStore.isConfirmed ? ["iOS"] : []),
    ],
    applicationCategory: "GameApplication",
    publisher: {
      "@type": "Organization",
      name: siteConfig.company.name,
      url: siteConfig.siteUrl,
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    url: siteConfig.siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <HowToPlaySection />
      <TrailerSection />
      <GallerySection />
      <DownloadSection />
      <FaqSection />
      <StickyMobileCta />
    </>
  );
}
