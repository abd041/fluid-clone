import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins, Roboto, Roboto_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonLd";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const defaultDescription =
  "We integrate AI, automated tools, and pentesters to continuously help your development team build secure software without delays.";
const homeTitleShort = "AI and experts for AppSec";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${homeTitleShort} | Fluid Attacks`,
    template: "%s | Fluid Attacks",
  },
  description: defaultDescription,
  applicationName: "Fluid Attacks",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Fluid Attacks",
    title: `${homeTitleShort} | Fluid Attacks`,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${homeTitleShort} | Fluid Attacks`,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const graph = JSON.stringify([
    organizationJsonLd(),
    websiteJsonLd(),
  ]);

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${roboto.variable} ${robotoMono.variable}`}
    >
      <body>
        <a className="skip-to-content" href="#main-content">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: graph }}
        />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
