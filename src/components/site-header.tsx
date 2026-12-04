"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { LogoLockup } from "@/components/logo";
import { copy, type Locale } from "@/lib/content";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const t = copy(locale);
  const rest = pathname.replace(/^\/(fr|en)/, "") || "";
  const otherHref = `/${t.otherLocale}${rest}`;
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: locale === "fr" ? "Accueil" : "Home" },
    { href: `/${locale}/services`, label: t.navServices },
    { href: `/${locale}#approche`, label: t.navApproach },
    { href: `/${locale}/contact`, label: t.navContact },
  ];

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-6xl rounded-full bg-card px-3 py-2 shadow-[0_16px_40px_-28px_rgba(42,47,110,0.7)] sm:px-4">
        <div className="flex items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr]">
          <nav className="hidden items-center gap-5 text-sm text-foreground/80 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href={`/${locale}`} className="justify-self-center" onClick={() => setOpen(false)}>
            <LogoLockup compact />
          </Link>
          <div className="flex items-center justify-end gap-2">
            <Link
              href={otherHref}
              hrefLang={t.otherLocale}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-primary hover:bg-secondary"
            >
              {t.otherLocaleLabel}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 sm:inline-flex"
            >
              {t.heroPrimary}
            </Link>
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full bg-secondary text-primary md:hidden"
              aria-expanded={open}
              aria-label={locale === "fr" ? "Ouvrir le menu" : "Open the menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="flex w-4 flex-col gap-1">
                <span className="h-0.5 bg-current" />
                <span className="h-0.5 bg-current" />
                <span className="h-0.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <nav className="mx-auto mt-2 max-w-6xl rounded-3xl bg-card p-3 shadow-[0_16px_40px_-28px_rgba(42,47,110,0.7)] md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-2xl px-4 py-3 text-sm hover:bg-secondary"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
