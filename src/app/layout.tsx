import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { CallBubble } from "@/components/call-bubble";
import { LocalBusinessSchema } from "@/components/local-business-schema";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business, siteUrl } from "@/config/business";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Critical Facilities Cleaning in Ohio & Los Angeles | URSA",
    template: "%s | URSA Critical Facilities Cleaning",
  },
  description:
    "Data center, cleanroom, medical, industrial, and commercial janitorial cleaning. Licensed, bonded, and insured. 24/7 service in New Albany, Columbus, Central Ohio, and Los Angeles.",
  applicationName: business.businessName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: business.businessName,
    title: "Critical Facilities Cleaning | URSA",
    description:
      "Specialized cleaning for data centers, medical facilities, and controlled environments in Central Ohio and Los Angeles.",
    images: [
      {
        url: "/images/projects/ursa-server-room.jpg",
        width: 1024,
        height: 661,
        alt: "Server room after critical facilities cleaning by URSA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "URSA Critical Facilities Cleaning",
    description:
      "Data center, medical, cleanroom, and commercial janitorial cleaning in Ohio and Los Angeles.",
    images: ["/images/projects/ursa-server-room.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-US"
      className={`${manrope.variable} ${barlowCondensed.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <LocalBusinessSchema />
        <SiteHeader />
        {children}
        <SiteFooter />
        <CallBubble />
      </body>
    </html>
  );
}
