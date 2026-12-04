import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocaleLang } from "@/components/locale-lang";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { company, copy, isLocale, locales, type Locale } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en") {
    return {
      title: {
        default: "MIK Projects — Customs and logistics consultancy",
        template: "%s · MIK Projects",
      },
      description:
        "Tunisian consultancy for complex customs matters, logistics optimisation, warehousing, and turnkey projects.",
    };
  }
  return {
    title: {
      default: "MIK Projects — Conseil douanier et logistique",
      template: "%s · MIK Projects",
    },
    description:
      "Cabinet tunisien de conseil en douane, optimisation logistique, entrepôts et projets clés en main.",
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = copy(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.name,
    url: `https://mikprojects.com/${locale}/`,
    email: company.email,
    image: "https://mikprojects.com/images/hero-port.jpg",
    description: t.footerLine,
    areaServed: { "@type": "Country", name: company.country[locale] },
    address: { "@type": "PostalAddress", addressCountry: "TN" },
    inLanguage: locale,
  };

  return (
    <div className="flex min-h-full flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocaleLang locale={locale} />
      <SiteHeader locale={locale as Locale} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale as Locale} />
    </div>
  );
}
