import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", axes: ["opsz", "SOFT"] });

export const metadata: Metadata = {
  title: "Style options | Roofing Contractor Finder",
  robots: { index: false, follow: false },
};

export default function StylesLayout({ children }: { children: React.ReactNode }) {
  return <div className={manrope.variable + " " + fraunces.variable}>{children}</div>;
}
