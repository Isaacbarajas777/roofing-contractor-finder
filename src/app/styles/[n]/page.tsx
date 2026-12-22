import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleBar } from "@/components/styles/StyleBar";
import { Style1 } from "@/components/styles/Style1";
import { Style2 } from "@/components/styles/Style2";
import { Style3 } from "@/components/styles/Style3";
import { Style4 } from "@/components/styles/Style4";
import { Style5 } from "@/components/styles/Style5";
import { STYLES } from "@/components/styles/styles-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return STYLES.map((s) => ({ n: String(s.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const s = STYLES.find((x) => String(x.n) === n);
  return { title: s ? "Style " + s.n + ": " + s.name + " | Roofing Contractor Finder" : "Style options", robots: { index: false, follow: false } };
}

const PAGES: Record<string, () => React.ReactElement> = { "1": Style1, "2": Style2, "3": Style3, "4": Style4, "5": Style5 };

export default async function StylePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const Page = PAGES[n];
  if (!Page) notFound();
  return (
    <>
      <Page />
      <StyleBar current={Number(n)} />
    </>
  );
}
