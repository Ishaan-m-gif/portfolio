import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://portfolio.ishaan.design";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ishaan Gupta — Packaging Designer",
    template: "%s — Ishaan Gupta",
  },
  description:
    "Ishaan Gupta is a packaging designer based in Bhilai, India, crafting labels, dielines, and product branding that help products stand out on the shelf and in the mind.",
  keywords: [
    "Packaging Designer",
    "Label Design",
    "Dieline",
    "Brand Identity",
    "CorelDRAW",
    "Adobe Illustrator",
    "Photoshop",
    "Ishaan Gupta",
    "India Packaging Designer",
    "Product Branding",
  ],
  authors: [{ name: "Ishaan Gupta" }],
  creator: "Ishaan Gupta",
  publisher: "Ishaan Gupta",
  applicationName: "Ishaan Gupta Portfolio",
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
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Ishaan Gupta — Packaging Designer",
    description:
      "Packaging designer crafting labels, dielines, and product branding that help products stand out. Available for hire and freelance engagements.",
    url: siteUrl,
    siteName: "Ishaan Gupta",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishaan Gupta — Packaging Designer",
    description:
      "Packaging designer crafting labels, dielines, and product branding that help products stand out.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  category: "design",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ishaan Gupta",
  jobTitle: "Packaging Designer",
  description:
    "Packaging designer crafting labels, dielines, and product branding that help products stand out on the shelf.",
  url: siteUrl,
  email: "mailto:ishaanx.64@gmail.com",
  telephone: "+91 9340640703",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhilai",
    addressRegion: "Chhattisgarh",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Packaging Design",
    "Label Design",
    "Dieline Creation",
    "Brand Identity",
    "Print Preparation",
    "Typography",
    "Color Theory",
  ],
  knowsLanguage: ["en", "hi"],
  sameAs: ["https://www.instagram.com/ishaan_graphic"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
