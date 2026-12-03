import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24">
      <p className="text-sm tracking-[0.18em] text-accent uppercase">404</p>
      <h1 className="font-display mt-3 text-4xl text-primary">Page introuvable</h1>
      <p className="mt-3 text-muted-foreground">This page is not on the site.</p>
      <p className="mt-6 flex gap-4 text-sm">
        <Link href="/fr" className="underline-offset-4 hover:underline">
          Accueil
        </Link>
        <Link href="/en" className="underline-offset-4 hover:underline">
          Home
        </Link>
      </p>
    </div>
  );
}
