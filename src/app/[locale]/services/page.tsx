import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy, isLocale, serviceCopy, services, type Locale } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: locale === "fr" ? "Services" : "Services",
    description:
      locale === "fr"
        ? "Conseil douanier, litiges, audit logistique, entrepôts, stocks, logiciels et projets clés en main."
        : "Customs advice, disputes, logistics audits, warehouses, inventory, software, and turnkey projects.",
  };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = copy(locale);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-sm tracking-[0.18em] text-accent uppercase">{t.servicesKicker}</p>
      <h1 className="font-display mt-3 max-w-3xl text-4xl text-primary sm:text-5xl">{t.servicesTitle}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.servicesText}</p>
      <ul className="mt-12 space-y-8">
        {services.map((service) => {
          const item = serviceCopy(service, locale);
          return (
            <li key={service.slug} className="grid items-center gap-6 border-t border-border pt-8 md:grid-cols-[280px_1fr]">
              <Image
                src={service.image}
                alt={service.imageAlt[locale]}
                width={1200}
                height={675}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
              <div>
                <h2 className="font-display text-3xl text-primary">{item.title}</h2>
                <p className="mt-3 text-muted-foreground">{item.lead}</p>
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="mt-4 inline-block text-sm underline-offset-4 hover:underline"
                >
                  {item.nav} →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
