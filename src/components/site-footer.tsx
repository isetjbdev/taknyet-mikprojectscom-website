import { company, copy, type Locale } from "@/lib/content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy(locale);
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl">{company.name}</p>
          <p className="mt-2 max-w-xs text-sm text-primary-foreground/80">{t.footerLine}</p>
        </div>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-primary-foreground/60">{t.countryLabel}</dt>
            <dd>{company.country[locale]}</dd>
          </div>
          <div>
            <dt className="text-primary-foreground/60">{t.emailLabel}</dt>
            <dd>
              <a className="underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-primary-foreground/60">{t.siteLabel}</dt>
            <dd>{company.domain}</dd>
          </div>
        </dl>
        <p className="text-sm text-primary-foreground/75 sm:text-right">
          © {new Date().getFullYear()} {company.name}
        </p>
      </div>
    </footer>
  );
}
