"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, copy, type Locale } from "@/lib/content";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const t = copy(locale);
  const rest = pathname.replace(/^\/(fr|en)/, "") || "";
  const otherHref = `/${t.otherLocale}${rest}`;

  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href={`/${locale}`} className="leading-tight">
          <span className="font-display text-xl tracking-tight text-primary">{company.name}</span>
          <span className="mt-0.5 block text-xs tracking-wide text-muted-foreground">
            mikprojects.com
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-6">
          <Link href={`/${locale}/services`} className="hover:text-primary">
            {t.navServices}
          </Link>
          <Link href={`/${locale}#approche`} className="hidden hover:text-primary sm:inline">
            {t.navApproach}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:text-primary">
            {t.navContact}
          </Link>
          <Link
            href={otherHref}
            hrefLang={t.otherLocale}
            className="rounded-full border border-border px-3 py-1 text-xs tracking-wide uppercase hover:bg-secondary"
          >
            {t.otherLocaleLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
