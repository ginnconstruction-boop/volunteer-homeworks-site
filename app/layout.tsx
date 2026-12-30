import type { Metadata } from "next";
import { Fira_Sans, Libre_Franklin } from "next/font/google";
import { MobileBar } from "@/components/mobile-bar";
import { Footer, Header } from "@/components/ui";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fira_Sans({ subsets: ["latin"], weight: ["700"], variable: "--display" });
const body = Libre_Franklin({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: site.name, template: "%s | Volunteer Homeworks" }, twitter: { card: "summary_large_image" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
