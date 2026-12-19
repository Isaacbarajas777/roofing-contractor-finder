import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/lib/legal";

const doc = terms.en;

export const metadata: Metadata = {
  title: `${doc.title} | Roofing Contractor Finder`,
  alternates: { canonical: "/terms", languages: { en: "/terms", es: "/es/terms" } },
};

export default function Page() {
  return <LegalPage lang="en" doc={doc} />;
}
