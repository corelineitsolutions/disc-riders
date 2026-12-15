import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorDiscTracker } from "@/components/visuals/CursorDiscTracker";
import { AnalyticsConsentBanner } from "@/components/analytics/AnalyticsConsentBanner";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.game.name} — Ultimate Disc Battle Arena | ${siteConfig.company.name}`,
    template: `%s | ${siteConfig.game.name}`,
  },
  description: siteConfig.game.shortDescription,
  keywords: [...siteConfig.seoKeywords],
  authors: [{ name: siteConfig.company.name }],
  creator: siteConfig.company.name,
  publisher: siteConfig.company.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.game.name,
    title: `${siteConfig.game.name} — Enter the Ultimate Disc Battle Arena`,
    description: siteConfig.game.shortDescription,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: `${siteConfig.game.name} — Ultimate Disc Battle Arena`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.game.name} — Aim. Strike. Dodge. Dominate.`,
    description: siteConfig.game.shortDescription,
    images: ["/api/og"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: siteConfig.analytics.googleSiteVerification
    ? { google: siteConfig.analytics.googleSiteVerification }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#080B14] text-white antialiased selection:bg-[#00D4FF]/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#00D4FF] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#080B14]"
        >
          Skip to main content
        </a>
        <CursorDiscTracker />
        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <AnalyticsConsentBanner />
      </body>
    </html>
  );
}
