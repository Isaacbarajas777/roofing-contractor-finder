import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header lang="en" showCta={false} />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start px-4 py-20 sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-ink">Page not found</h1>
        <p className="mt-2 text-muted">Sorry, we couldn&apos;t find that page. · Lo sentimos, no encontramos esa página.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/" className="rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-hover">Home</Link>
          <Link href="/es" className="rounded-xl border border-line-strong bg-surface px-5 py-3 font-semibold text-ink">Inicio</Link>
        </div>
      </main>
      <Footer lang="en" />
    </>
  );
}
