import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/lib/legal";

const doc = privacy.es;

export const metadata: Metadata = {
  title: `${doc.title} | Roofing Contractor Finder`,
  alternates: { canonical: "/es/privacy", languages: { es: "/es/privacy", en: "/privacy" } },
};

export default function Page() {
  return <LegalPage lang="es" doc={doc} />;
}
