import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MIK Projects",
  robots: { index: false, follow: true },
  alternates: { canonical: "/fr/" },
};

export default function IndexPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/fr/" />
      <main className="mx-auto max-w-xl px-5 py-24">
        <p>
          <Link className="underline-offset-4 hover:underline" href="/fr/">
            MIK Projects
          </Link>
        </p>
      </main>
    </>
  );
}
