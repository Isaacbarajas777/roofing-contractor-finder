import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { en } from "@/lib/i18n";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  alternates: { canonical: "/", languages: { en: "/", es: "/es" } },
  openGraph: { title: en.meta.title, description: en.meta.description, locale: "en_US", type: "website" },
};

export default function Home() {
  return <LandingPage lang="en" />;
}
