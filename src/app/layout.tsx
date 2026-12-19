import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { HtmlLang } from "@/components/HtmlLang";
import { MetaPixel } from "@/components/MetaPixel";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://roofingcontractorfinder.com"),
  title: "Roofing Contractor Finder | Free Roofing Estimates Nationwide",
  description:
    "Answer 4 quick questions and get matched with a local roofing contractor for a free, no-obligation roofing estimate. Available nationwide, in English and Spanish.",
  applicationName: "Roofing Contractor Finder",
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <HtmlLang />
        {children}
        {pixelId ? <MetaPixel pixelId={pixelId} /> : null}
      </body>
    </html>
  );
}
