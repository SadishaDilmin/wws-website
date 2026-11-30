import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/motion";
import ComingSoon from "@/components/ComingSoon";
import { site } from "@/lib/site";
import { comingSoon } from "@/lib/flags";
import { businessJsonLd } from "@/lib/seo";

// Self-hosted brand fonts (the latin files from @fontsource), preloaded with size-matched Arial fallbacks
// so text doesn't jump when the font arrives. Tailwind's font-display / font-sans read these variables.
const syne = localFont({
  src: [
    { path: "../node_modules/@fontsource/syne/files/syne-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/syne/files/syne-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-syne",
  display: "swap",
  adjustFontFallback: "Arial",
});
const montserrat = localFont({
  src: [
    { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-montserrat",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: comingSoon ? "WWS Group of Companies | New website coming soon" : "WWS Group of Companies | Roofing, Construction & Electricals",
    template: "%s | WWS Group",
  },
  description:
    "The WWS Group of Companies: WWS Roofing Products, WWS Construction & Electricals and the upcoming WWS Hotel. Building Sri Lanka since 2006.",
  openGraph: { type: "website", siteName: site.name, locale: "en_LK" },
  // Large preview card on X/Twitter; the image itself comes from app/opengraph-image.tsx.
  twitter: { card: "summary_large_image" },
  // Google Search Console "HTML tag" verification for WWS's Search Console account. The code is public by design
  // (it sits in every page's HTML). GOOGLE_SITE_VERIFICATION in Netlify overrides it if Google issues a new one.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || "8zjmZipEyt2kPP2tsE9sSXz6uaHj4g5lyMN4-GTfKu8" },
  // Keep the GitHub Pages client preview out of search results (it still has placeholder details).
  ...(process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? { robots: { index: false, follow: false } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Browser extensions (e.g. LocatorJS, Grammarly) add attributes to <html>/<body> before React loads.
    // suppressHydrationWarning ignores attribute differences on these two elements only, not their children.
    <html lang="en" className={`${syne.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Without JavaScript, show content that would otherwise wait for its entrance animation. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        {/* Business details for Google (lib/seo.ts). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }} />
      </head>
      <body suppressHydrationWarning>
        <MotionProvider>
          {/* COMING_SOON switch (lib/flags.ts): on -> every URL shows the coming-soon page; off -> the full site. */}
          {comingSoon ? (
            <ComingSoon />
          ) : (
            <>
              <Header />
              <main>{children}</main>
              <Footer />
              <WhatsAppButton />
            </>
          )}
        </MotionProvider>
      </body>
    </html>
  );
}
