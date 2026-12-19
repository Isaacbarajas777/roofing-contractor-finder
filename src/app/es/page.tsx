import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { es } from "@/lib/i18n";

export const metadata: Metadata = {
  title: es.meta.title,
  description: es.meta.description,
  alternates: { canonical: "/es", languages: { en: "/", es: "/es" } },
  openGraph: { title: es.meta.title, description: es.meta.description, locale: "es_US", type: "website" },
};

export default function HomeEs() {
  return <LandingPage lang="es" />;
}
