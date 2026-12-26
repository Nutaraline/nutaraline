import type { Metadata, Viewport } from "next";
import { SITE, SITE_URL } from "@/lib/site";
import "./tokens.css";
import "./globals.css";
import "./mk.css";
import "./sections.css";

const title = SITE.title;
const description = SITE.description;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${SITE.name}`,
  },
  description,
  applicationName: SITE.name,
  generator: "Next.js",
  keywords: [
    "konsultan IT Indonesia",
    "jasa pembuatan software",
    "jasa pembuatan website",
    "pengembangan web app",
    "aplikasi mobile",
    "integrasi sistem",
    "audit keamanan aplikasi",
    "konsultasi arsitektur software",
    "software house Yogyakarta",
    "Nutaraline",
  ],
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  classification: "Software Development & IT Consulting",
  alternates: {
    canonical: "/",
    languages: { "id-ID": "/", "x-default": "/" },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: "/",
    siteName: SITE.name,
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Nutaraline — konsultan IT dan studio perangkat lunak Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    shortcut: ["/icon-192.png"],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE.shortTitle,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false, address: false, email: false },
  other: {
    "geo.region": "ID-YO",
    "geo.placename": SITE.city,
    "ai-content-declaration": "human-reviewed",
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fdfcff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" dir="ltr">
      <body>
        <a className="skip" href="#main-content">
          Lewati ke konten
        </a>
        {/* JS mati: lepas state entrance dan animasi reveal, supaya konten tidak
            tertinggal tak terlihat (juga menolong ekspor PDF / print). */}
        <noscript>
          <style>{`.entrance-prep .plat img{opacity:1}.entrance-prep .title b,.entrance-prep .plat svg{clip-path:none}.rv,.rv-stagger > * > *{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
