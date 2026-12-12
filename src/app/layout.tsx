import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { AppPageTransition } from "@/components/layout/AppPageTransition";
import { Footer } from "@/components/layout/Footer";
import { MobileAppNav } from "@/components/layout/MobileAppNav";
import { Navbar } from "@/components/layout/Navbar";
import { BRAND_INFO, SEO_METADATA } from "@/data/site-content";
import { buildStructuredDataGraph, getSiteUrl } from "@/lib/seo";
import "./globals.css";

const glacialIndifference = localFont({
  src: [
    {
      path: "./fonts/GlacialIndifference-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/GlacialIndifference-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-glacial",
  display: "swap",
});

const poppinsLogo = localFont({
  src: [
    {
      path: "./fonts/Poppins-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/Poppins-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-poppins-logo",
  display: "swap",
});

const siteUrl = getSiteUrl();
const structuredDataGraph = buildStructuredDataGraph();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAFAFA",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: BRAND_INFO.name,
  title: {
    default: SEO_METADATA.title,
    template: SEO_METADATA.titleTemplate,
  },
  description: SEO_METADATA.description,
  keywords: SEO_METADATA.keywords,
  authors: [{ name: BRAND_INFO.name, url: siteUrl }],
  creator: BRAND_INFO.name,
  publisher: BRAND_INFO.name,
  category: "marketing",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: SEO_METADATA.openGraph.type,
    url: "/",
    locale: SEO_METADATA.openGraph.locale,
    alternateLocale: SEO_METADATA.openGraph.alternateLocales,
    siteName: SEO_METADATA.openGraph.siteName,
    title: SEO_METADATA.openGraph.title,
    description: SEO_METADATA.openGraph.description,
    images: [
      {
        url: SEO_METADATA.openGraph.imageUrl,
        width: SEO_METADATA.openGraph.imageWidth,
        height: SEO_METADATA.openGraph.imageHeight,
        alt: SEO_METADATA.openGraph.imageAlt,
      },
    ],
  },
  twitter: {
    card: SEO_METADATA.twitter.card,
    title: SEO_METADATA.twitter.title,
    description: SEO_METADATA.twitter.description,
    creator: SEO_METADATA.twitter.creator,
    images: [SEO_METADATA.twitter.imageUrl],
  },
  other: {
    "content-language": "fr, en, ar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${glacialIndifference.variable} ${poppinsLogo.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <AppPageTransition />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileAppNav />
        </div>
      </body>
    </html>
  );
}
