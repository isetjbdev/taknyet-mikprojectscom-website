import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { copy, isLocale, serviceCopy, services, type Locale } from "@/lib/content";
import { pageSeo } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageSeo(locale, "/");
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = copy(locale);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-3 py-6 sm:px-5">
      <section className="grid items-center gap-8 rounded-[32px] bg-card px-5 py-8 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.55)] sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
        <div>
          <p className="inline-flex rounded-full bg-lilac px-3 py-1 text-xs font-medium text-primary">
            {t.eyebrow}
          </p>
          <h1 className="font-display mt-5 text-4xl leading-[1.08] text-primary italic sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{t.heroText}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/contact`} className={cn(buttonVariants(), "h-11 rounded-full px-5")}>
              {t.heroPrimary}
            </Link>
            <Link
              href={`/${locale}/services`}
              className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-full bg-card px-5")}
            >
              {t.heroSecondary}
            </Link>
          </div>
        </div>
        <div className="relative">
          <figure className="overflow-hidden rounded-[28px] bg-secondary p-2">
            <Image
              src="/images/hero-port.jpg"
              alt={
                locale === "fr"
                  ? "Port et conteneurs au soleil de fin d’après-midi, près de Tunis"
                  : "Port and containers in late-afternoon light near Tunis"
              }
              width={1600}
              height={900}
              priority
              className="aspect-[4/3] w-full rounded-[22px] object-cover"
            />
          </figure>
          <p className="mt-3 rounded-3xl bg-background px-4 py-3 text-sm text-primary shadow-sm lg:absolute lg:-bottom-4 lg:left-4 lg:mt-0 lg:max-w-xs">
            {t.heroNote}
          </p>
        </div>
      </section>

      <section className="rounded-[32px] bg-card px-5 py-8 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:px-8 sm:py-10">
        <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{t.servicesKicker}</p>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display max-w-2xl text-3xl text-primary sm:text-4xl">{t.servicesTitle}</h2>
          <Link href={`/${locale}/services`} className="text-sm text-primary underline-offset-4 hover:underline">
            {t.allServices}
          </Link>
        </div>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t.servicesText}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const item = serviceCopy(service, locale);
            return (
              <li key={service.slug}>
                <Link
                  href={`/${locale}/services/${service.slug}`}
                  className="group block h-full overflow-hidden rounded-[24px] bg-background"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt[locale]}
                    width={1200}
                    height={675}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display text-2xl text-primary">{item.nav}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="approche" className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <ul className="grid gap-3">
          {t.points.map((point) => (
            <li key={point.title} className="rounded-[24px] bg-card p-5 shadow-[0_18px_40px_-32px_rgba(42,47,110,0.5)]">
              <span className="inline-flex size-9 items-center justify-center rounded-2xl bg-lilac text-sm font-semibold text-primary">
                {point.title.slice(0, 1)}
              </span>
              <h3 className="font-display mt-3 text-2xl text-primary">{point.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{point.text}</p>
            </li>
          ))}
        </ul>
        <div className="rounded-[32px] bg-card p-6 shadow-[0_18px_50px_-32px_rgba(42,47,110,0.45)] sm:p-8">
          <p className="text-xs font-medium tracking-[0.16em] text-accent uppercase">{t.approachKicker}</p>
          <h2 className="font-display mt-3 text-3xl text-primary sm:text-4xl">{t.approachTitle}</h2>
          <p className="mt-4 text-muted-foreground">{t.approachBody}</p>
          <Link href={`/${locale}/contact`} className={cn(buttonVariants(), "mt-8 h-11 rounded-full px-5")}>
            {t.discuss}
          </Link>
        </div>
      </section>

      <section className="overflow-hidden rounded-[32px] bg-primary px-6 py-10 text-primary-foreground sm:px-10">
        <h2 className="font-display max-w-2xl text-3xl sm:text-4xl">{t.contactTitle}</h2>
        <p className="mt-3 max-w-xl text-primary-foreground/80">{t.contactText}</p>
        <Link
          href={`/${locale}/contact`}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-card px-5 text-sm font-medium text-primary"
        >
          {t.heroPrimary}
        </Link>
      </section>
    </div>
  );
}
