import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/lib/legal";

const doc = privacy.en;

export const metadata: Metadata = {
  title: `${doc.title} | Roofing Contractor Finder`,
  alternates: { canonical: "/privacy", languages: { en: "/privacy", es: "/es/privacy" } },
};

export default function Page() {
  return <LegalPage lang="en" doc={doc} />;
}
