import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/lib/legal";

const doc = terms.es;

export const metadata: Metadata = {
  title: `${doc.title} | Roofing Contractor Finder`,
  alternates: { canonical: "/es/terms", languages: { es: "/es/terms", en: "/terms" } },
};

export default function Page() {
  return <LegalPage lang="es" doc={doc} />;
}
