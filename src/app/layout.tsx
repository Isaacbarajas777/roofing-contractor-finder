import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4, Fraunces } from "next/font/google";
import "./globals.css";
import { HtmlLang } from "@/components/HtmlLang";
import { MetaPixel } from "@/components/MetaPixel";

const body = Source_Sans_3({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Source_Serif_4({ variable: "--font-display-serif", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://roofingcontractorfinder.com"),
  title: "Roofing Contractor Finder | Find a Roofing Contractor Near You",
  description:
    "Search by service and ZIP code to get matched with a local roofing contractor for a free, no-obligation estimate. Nationwide, in English and Spanish.",
  applicationName: "Roofing Contractor Finder",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <html lang="en" className={`${body.variable} ${display.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <HtmlLang />
        {children}
        {pixelId ? <MetaPixel pixelId={pixelId} /> : null}
      </body>
    </html>
  );
}
