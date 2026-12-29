import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import type { ReactNode } from "react";

import { NewsletterFormEnhancer } from "@/components/forms/NewsletterFormEnhancer";
import { SiteChrome } from "@/components/roadside/site";
import { defaultOgImage, siteDescription, siteKeywords, siteName, siteUrl } from "@/lib/metadata";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading-loaded",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "24/7 Roadside Assistance | GripAid",
    template: "%s",
  },
  description: siteDescription,
  keywords: siteKeywords,
  authors: [{ name: siteName }],
  icons: {
    icon: [{ url: "/gripaid-mark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/gripaid-mark.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName,
    title: "24/7 Roadside Assistance | GripAid",
    description: siteDescription,
    url: siteUrl,
    images: [{ url: defaultOgImage, alt: "Roadside technician helping a stranded driver" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Roadside Assistance | GripAid",
    description: siteDescription,
    images: [defaultOgImage],
  },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <head>
        <link rel="stylesheet" href="/vendor/css/fontawesome.min.css" />
      </head>
      <body className={sourceSans.className}>
        <SiteChrome>{children}</SiteChrome>
        <NewsletterFormEnhancer />
      </body>
    </html>
  );
}
