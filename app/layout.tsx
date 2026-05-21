import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BackToTop } from "@/components/ui/back-to-top";
import { getSiteUrl } from "@/lib/constants";
import { siteIdentity, siteMeta } from "@/lib/site-content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteIdentity.name} · ${siteIdentity.title.split(" | ")[0]}`,
    template: `%s · ${siteIdentity.name}`,
  },
  description: siteMeta.description,
  openGraph: {
    type: "website",
    locale: siteMeta.locale,
    url: siteUrl,
    title: `${siteIdentity.name} · Portfolio`,
    description: siteMeta.description,
    siteName: siteIdentity.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteIdentity.name} · Portfolio`,
    description: siteMeta.description,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} flex min-h-full flex-col bg-background font-sans antialiased text-foreground`}
      >
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
