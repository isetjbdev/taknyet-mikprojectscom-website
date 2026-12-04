import Link from "next/link";
import { LogoLockup } from "@/components/logo";
import { company, copy, serviceCopy, services, type Locale } from "@/lib/content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy(locale);
  return (
    <footer className="px-3 pb-6 sm:px-5">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[28px] bg-card px-6 py-8 shadow-[0_16px_40px_-32px_rgba(42,47,110,0.65)] sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <LogoLockup />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{t.footerLine}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-primary">{locale === "fr" ? "Pages" : "Pages"}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link className="hover:text-primary" href={`/${locale}`}>
                {locale === "fr" ? "Accueil" : "Home"}
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary" href={`/${locale}/services`}>
                {t.navServices}
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary" href={`/${locale}#approche`}>
                {t.navApproach}
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary" href={`/${locale}/contact`}>
                {t.navContact}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-primary">{t.navServices}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link className="hover:text-primary" href={`/${locale}/services/${service.slug}`}>
                  {serviceCopy(service, locale).nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-primary">{t.navContact}</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>{company.country[locale]}</li>
            <li>
              <a className="hover:text-primary" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </li>
            <li>{company.domain}</li>
          </ul>
        </div>
        <p className="text-xs text-muted-foreground md:col-span-4">
          © {new Date().getFullYear()} {company.name}
        </p>
      </div>
    </footer>
  );
}
