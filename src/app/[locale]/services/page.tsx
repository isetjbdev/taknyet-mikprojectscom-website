import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy, isLocale, serviceCopy, services, type Locale } from "@/lib/content";
import { pageSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "fr" ? "Services douaniers et logistiques" : "Customs and logistics services",
    description:
      locale === "fr"
        ? "Conseil douanier, litiges, audit logistique, entrepôts, stocks, logiciels et projets clés en main."
        : "Customs advice, disputes, logistics audits, warehouses, inventory, software, and turnkey projects.",
    ...pageSeo(locale, "/services/"),
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = copy(locale);

  return (
    <div className="mx-auto max-w-6xl px-3 py-6 sm:px-5">
      <div className="rounded-[32px] bg-card px-5 py-8 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:px-8">
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{t.servicesKicker}</p>
        <h1 className="font-display mt-3 max-w-3xl text-4xl text-primary sm:text-5xl">{t.servicesTitle}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.servicesText}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service) => {
            const item = serviceCopy(service, locale);
            return (
              <li key={service.slug} className="overflow-hidden rounded-[24px] bg-background">
                <Image
                  src={service.image}
                  alt={service.imageAlt[locale]}
                  width={1200}
                  height={675}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-5">
                  <h2 className="font-display text-2xl text-primary sm:text-3xl">{item.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{item.lead}</p>
                  <Link
                    href={`/${locale}/services/${service.slug}`}
                    className="mt-4 inline-flex rounded-full bg-card px-4 py-2 text-sm text-primary"
                  >
                    {item.nav}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
