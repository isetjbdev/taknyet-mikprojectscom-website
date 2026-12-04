import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-3 py-16 sm:px-5">
      <div className="rounded-[32px] bg-card px-6 py-10 text-center shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)]">
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">404</p>
        <h1 className="font-display mt-3 text-4xl text-primary">Page introuvable</h1>
        <p className="mt-3 text-muted-foreground">This page is not on the site.</p>
        <p className="mt-6 flex justify-center gap-3 text-sm">
          <Link href="/fr" className="rounded-full bg-primary px-4 py-2 text-primary-foreground">
            Accueil
          </Link>
          <Link href="/en" className="rounded-full bg-secondary px-4 py-2 text-primary">
            Home
          </Link>
        </p>
      </div>
    </div>
  );
}
