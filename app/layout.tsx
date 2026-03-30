import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const siteUrl = "https://volunteerhomeworks.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Volunteer Homeworks | Reliable Handyman Services in Middle Tennessee",
  description:
    "Volunteer Homeworks provides dependable handyman and home repair services across Middle Tennessee, from punch-list fixes to everyday home maintenance.",
  keywords: [
    "Volunteer Homeworks",
    "handyman Middle Tennessee",
    "property repair Nashville",
    "home repair Tennessee",
  ],
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "Volunteer Homeworks",
    description:
      "Reliable handyman services in Middle Tennessee for repairs, maintenance, and small improvement projects.",
    url: siteUrl,
    siteName: "Volunteer Homeworks",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1536,
        height: 1024,
        alt: "Volunteer Homeworks branded cover image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Volunteer Homeworks",
    description:
      "Reliable handyman services in Middle Tennessee for repairs, maintenance, and small improvement projects.",
    images: ["/banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="site-frame">
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
