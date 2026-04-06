import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const headingFont = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Challenge Mode",
    template: "%s | Challenge Mode",
  },
  description:
    "Challenge Mode is a modular challenge framework for The Sims 4 with installable challenge packs, shared systems, and creator tooling.",
};

export const viewport: Viewport = {
  themeColor: "#0A1720",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <div className="background-orb background-orb-left" />
        <div className="background-orb background-orb-right" />
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
