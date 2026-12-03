import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { copy, isLocale, serviceCopy, services, type Locale } from "@/lib/content";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = copy(locale);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <p className="text-sm tracking-[0.18em] text-accent uppercase">{t.eyebrow}</p>
          <h1 className="font-display mt-4 text-4xl leading-tight text-primary sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t.heroText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/contact`} className={cn(buttonVariants(), "h-11 px-5")}>
              {t.heroPrimary}
            </Link>
            <Link
              href={`/${locale}/services`}
              className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}
            >
              {t.heroSecondary}
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{t.heroNote}</p>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-border shadow-sm">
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
            className="h-full w-full object-cover"
          />
        </figure>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="text-sm tracking-[0.18em] text-accent uppercase">{t.servicesKicker}</p>
          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display max-w-2xl text-3xl text-primary sm:text-4xl">{t.servicesTitle}</h2>
            <Link href={`/${locale}/services`} className="text-sm underline-offset-4 hover:underline">
              {t.allServices}
            </Link>
          </div>
          <p className="mt-4 max-w-2xl text-muted-foreground">{t.servicesText}</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const item = serviceCopy(service, locale);
              return (
                <li key={service.slug}>
                  <Link
                    href={`/${locale}/services/${service.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-border bg-background"
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt[locale]}
                      width={1200}
                      height={675}
                      className="aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="p-5">
                      <h3 className="font-display text-2xl text-primary">{item.nav}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="approche" className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm tracking-[0.18em] text-accent uppercase">{t.approachKicker}</p>
        <h2 className="font-display mt-3 max-w-3xl text-3xl text-primary sm:text-4xl">{t.approachTitle}</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{t.approachBody}</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {t.points.map((point) => (
            <li key={point.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-display text-2xl text-primary">{point.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{point.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
