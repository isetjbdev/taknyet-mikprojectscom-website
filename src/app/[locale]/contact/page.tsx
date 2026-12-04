import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { company, copy, isLocale, type Locale } from "@/lib/content";
import { pageSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "fr" ? "Contact" : "Contact",
    description:
      locale === "fr"
        ? "Écrire à MIK Projects à propos d’un dossier douanier ou d’un projet logistique."
        : "Write to MIK Projects about a customs file or a logistics project.",
    ...pageSeo(locale, "/contact/"),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = copy(locale);

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-3 py-6 sm:px-5 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-[32px] bg-card p-6 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:p-8">
        <p className="inline-flex rounded-full bg-lilac px-3 py-1 text-xs font-medium text-primary">{t.contactKicker}</p>
        <h1 className="font-display mt-4 text-4xl text-primary sm:text-5xl">{t.contactTitle}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t.contactText}</p>
        <p className="mt-6 text-sm text-muted-foreground">{t.contactAside}</p>
        <p className="mt-4 text-sm">
          <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </p>
      </div>
      <ContactForm locale={locale} />
    </div>
  );
}
