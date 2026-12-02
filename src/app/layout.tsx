import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import "./dracula.css";
import { siteConfig } from "@/config/site";
import Container from "@/components/Container";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.locale}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <Container>{children}</Container>
        <Footer />
        <SpeedInsights />
        <Analytics />
      </body>
      {GA_TRACKING_ID && <GoogleAnalytics gaId={GA_TRACKING_ID} />}
    </html>
  );
}
