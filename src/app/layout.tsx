import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPANY } from "@/data/site";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  DEFAULT_OG_IMAGE,
} from "@/lib/seo";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default:
      "HABAYA | Shuttle & Parcel Logistics between Meru and Garissa Town",
    template: "%s | HABAYA Shuttle & Logistics",
  },
  description:
    "HABAYA (Habaya Coach) provides passenger shuttle services and parcel logistics between Meru and Garissa Town, with branches at Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town. Call 0720203435.",
  keywords: [
    "HABAYA",
    "Habaya Coach",
    "Habaya Shuttle",
    "Habaya Logistics",
    "Meru to Garissa shuttle",
    "Garissa to Meru shuttle",
    "Meru Garissa parcel delivery",
    "Maua to Garissa shuttle",
    "Laare to Garissa shuttle",
    "Garissa Town Uchumi Rd shuttle",
    "Laare Opp Equity shuttle",
    "Maua Town parcel service",
    "Kenya shuttle transport",
    "Kenyan parcel logistics",
    "Probox shuttle Meru",
    "Canter parcel transport Kenya",
  ],
  applicationName: "HABAYA",
  category: "Transportation and Logistics",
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
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: "HABAYA | Shuttle & Parcel Logistics (Meru & Garissa Town)",
    description:
      "Passenger shuttle travel and parcel delivery between Meru and Garissa Town. Branches in Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town.",
    url: COMPANY.siteUrl,
    siteName: "HABAYA",
    type: "website",
    locale: "en_KE",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "HABAYA | Shuttle & Parcel Logistics",
    description:
      "Passenger shuttle transportation and parcel logistics connecting Meru, Maua, Laare and Garissa Town.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="Habaya" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#0A0A0A] antialiased">
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#011B4C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 bg-white">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
